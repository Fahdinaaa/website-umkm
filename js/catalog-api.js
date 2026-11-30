const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";
let isLoaded = false;

console.log("Target P13:", {
  catalogStatus,
  produkGrid,
  produkRingkasan,
  produkUnggulan,
  jumlahTombolFilter: tombolFilter.length,
});

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

function statusStok(stock) {
  if (stock <= 0) {
    return { label: "Habis", className: "empty" };
  }

  if (stock <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

function labelKategori(category) {
  switch (category) {
    case "Tradisional":
      return "Kopi seduh klasik";
    case "Menyegarkan":
      return "Minuman dingin";
    case "Karismatik":
      return "Seduh manual";
    case "Creamy":
      return "Kopi susu";
    case "Aksesori":
      return "Aksesori & merchandise";
    default:
      return "Produk UMKM";
  }
}

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";

  if (state) {
    catalogStatus.classList.add(state);
  }

  catalogStatus.textContent = message;
}

function createEmptyState(message) {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = message;
  return empty;
}

function createProductCard(product) {
  const status = statusStok(product.stock);

  const card = document.createElement("article");
  card.classList.add("js-product-card");

  if (product.featured) {
    const badge = document.createElement("span");
    badge.classList.add("featured-badge");
    badge.textContent = "Produk unggulan";
    card.append(badge);
  }

  if (product.image) {
    const image = document.createElement("img");
    image.classList.add("product-img");
    image.src = product.image;
    image.alt = `Foto ${product.name}`;
    image.width = 800;
    image.height = 800;
    image.loading = "lazy";
    card.append(image);
  }

  const title = document.createElement("h3");
  title.textContent = product.name;

  const kategori = document.createElement("p");
  kategori.classList.add("category-note");
  kategori.textContent = labelKategori(product.category);

  const deskripsi = document.createElement("p");
  deskripsi.textContent = product.description;

  const harga = document.createElement("p");
  harga.classList.add("price");
  harga.textContent = formatRupiah(product.price);

  const stok = document.createElement("span");
  stok.classList.add("stock-badge");
  if (status.className) {
    stok.classList.add(status.className);
  }
  stok.textContent = status.label;

  const aksi = document.createElement("p");
  aksi.textContent = product.stock > 0 ? "Siap dipesan" : "Hubungi admin";

  const tombolSembunyi = document.createElement("button");
  tombolSembunyi.type = "button";
  tombolSembunyi.classList.add("ghost-button");
  tombolSembunyi.textContent = "Sembunyikan";
  tombolSembunyi.addEventListener("click", () => {
    card.remove();
    produkRingkasan.textContent = `${product.name} disembunyikan dari tampilan sementara. Data JSON belum berubah.`;
  });

  card.append(title, kategori, deskripsi, harga, stok, aksi, tombolSembunyi);
  return card;
}

function renderFeatured(items) {
  const unggulan = items.filter((product) => product.featured === true);

  produkUnggulan.textContent = unggulan.length > 0
    ? `Produk unggulan: ${unggulan.map((product) => product.name).join(", ")}`
    : "Belum ada produk unggulan.";
}

function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    const pesan = products.length === 0
      ? "Belum ada produk pada data JSON."
      : `Belum ada produk pada kategori ${activeCategory}.`;

    produkGrid.append(createEmptyState(pesan));
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus("empty", "Request berhasil, tetapi tidak ada produk untuk ditampilkan.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan dari ${products.length} produk.`;
  setStatus("success", `${products.length} produk berhasil dimuat.`);
}

function applyFilter(category) {
  activeCategory = category;

  const filtered = category === "Semua"
    ? products
    : products.filter((product) => product.category === category);

  renderProducts(filtered);
}

async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);
    console.log("Response ok:", response.ok, "| status:", response.status);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Format JSON harus berupa array");
    }

    products = data;
    isLoaded = true;
    console.table(products);

    renderFeatured(products);
    applyFilter(activeCategory);
  } catch (error) {
    isLoaded = false;
    products = [];
    produkGrid.replaceChildren();
    produkRingkasan.textContent = "Produk tidak dapat ditampilkan.";
    produkUnggulan.textContent = "Produk unggulan tidak tersedia.";
    setStatus("error", `Gagal memuat produk: ${error.message}`);
    console.warn("loadProducts gagal:", error);
  }
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    if (!isLoaded) {
      return;
    }

    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });

    const aktif = event.currentTarget;
    aktif.classList.add("is-active");
    aktif.setAttribute("aria-pressed", "true");

    applyFilter(aktif.dataset.filter ?? "Semua");
  });
});

loadProducts();