# Website Profil UMKM - Kopi Tan

Website profil usaha, katalog produk dinamis berbasis JSON, galeri dokumentasi, dan layanan kontak interaktif untuk membantu pelanggan mengenal produk, mengecek ketersediaan stok, serta menghubungi UMKM **Kopi Tan** secara mudah.

## Fitur

- Beranda profil UMKM dengan produk unggulan, tombol promo interaktif, dan audio suasana kedai.
- Halaman profil usaha (`tentang.html`) yang memuat cerita merek, proses penyeduhan, nilai utama, dan tim.
- Halaman produk (`produk.html`) dengan tabel harga, katalog dinamis JSON (`products.json`), filter kategori, status stok, serta accordion FAQ berbasis Bootstrap 5.3.8.
- Galeri media (`galeri.html`) yang menampilkan dokumentasi sangrai, penyajian, dan suasana kedai.
- Form kontak (`kontak.html`) dan langganan *newsletter* dengan validasi *real-time*, pratinjau simulasi, serta penyimpanan preferensi di `localStorage`.
- Tampilan responsif (*mobile-first* dengan CSS Grid/Flexbox) dan integrasi Bootstrap 5.3.8 secara selektif.

## Struktur Folder

- `index.html`
- `tentang.html`
- `produk.html`
- `galeri.html`
- `kontak.html`
- `css/` (`style.css`)
- `js/` (`catalog-api.js`, `form.js`, `newsletter.js`, `script.js`, dan berkas awal `app.js`)
- `data/` (`products.json`)
- `assets/` (gambar produk dari Pixabay, visual kedai dari AI Image Generator, dan audio latar dari Pixabay)

## Cara Menjalankan

Jalankan menggunakan ekstensi **Live Server** di Visual Studio Code atau server statis lokal lainnya (agar pemuatan `data/products.json` lewat `fetch()` tidak terkena pembatasan CORS), lalu buka `index.html`.

## Live URL

https://fahdinaaa.github.io/website-umkm/

## Riwayat Pengembangan & Batasan

- **Fondasi P01–P08:** Melanjutkan struktur HTML5 semantik, *design tokens* CSS, dan tata letak responsif 5 halaman pada repositori yang sama (`Fahdinaaa/website-umkm`), lalu dikembangkan bertahap pada P09–P15.
- **Batasan Sistem:** Seluruh data produk (`products.json`) merupakan data *dummy* pembelajaran, dan pengiriman formulir bersifat simulasi di sisi klien (*client-side* dengan `localStorage`) tanpa pengiriman ke *server* sungguhan.

## Catatan Quality Assurance

- **Console:** Bebas dari galat (*error* merah) dan peringatan kritis pada seluruh 5 halaman saat navigasi, filter kategori, accordion FAQ, maupun pengiriman form dijalankan.
- **Network:** Seluruh berkas HTML, CSS, JavaScript, `data/products.json`, aset media, dan CDN Bootstrap 5.3.8 termuat normal dengan status `200 OK` tanpa status `404`.
- **Responsive:** Diuji pada ukuran layar *mobile* (`375 px`), *tablet* (`768 px`), dan *desktop* (`1280 px`); seluruh tata letak rapi tanpa *horizontal scroll*.
- **Lighthouse:** Diaudit menggunakan Chrome DevTools Lighthouse dengan skor baik pada aspek *Accessibility*, *Best Practices*, dan *SEO* berkat penggunaan HTML semantik, label form, *skip-link*, dan atribut `alt` pada gambar.
