const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";
let isLoaded = false;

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
    case "Bundling":
      return "Paket bundling";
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

  if (product.image) {
    const image = document.createElement("img");
    image.classList.add("product-img");
    image.src = product.image;
    image.alt = product.alt ?? `Foto ${product.name}`;
    image.width = 800;
    image.height = 800;
    image.loading = "lazy";
    card.append(image);
  }

  if (product.featured) {
    const badge = document.createElement("span");
    badge.classList.add("featured-badge");
    badge.textContent = "Unggulan";
    card.append(badge);
  }

  const stok = document.createElement("span");
  stok.classList.add("stock-badge");
  if (status.className) {
    stok.classList.add(status.className);
  }
  stok.textContent = status.label;
  card.append(stok);

  const kategori = document.createElement("p");
  kategori.classList.add("category-note");
  kategori.textContent = labelKategori(product.category);

  const title = document.createElement("h3");
  title.textContent = product.name;

  const deskripsi = document.createElement("p");
  deskripsi.textContent = product.description;

  const harga = document.createElement("p");
  harga.classList.add("price");
  harga.textContent = formatRupiah(product.price);

  const aksi = document.createElement("div");
  aksi.classList.add("card-actions");

  const tombol = document.createElement("a");
  tombol.classList.add("button", "button--outline");
  tombol.href = "kontak.html";
  tombol.textContent = product.stock > 0 ? "Tanya produk" : "Tanya ketersediaan";
  aksi.append(tombol);

  card.append(kategori, title, deskripsi, harga, aksi);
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

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Format JSON harus berupa array");
    }

    products = data;
    isLoaded = true;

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