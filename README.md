# Kopi Tan — Website Profil & Katalog UMKM

Website profil usaha, katalog produk dinamis, galeri dokumentasi, dan layanan kontak interaktif untuk mendukung transformasi digital UMKM **Kopi Tan**.

**Live Demo:** [https://fahdinaaa.github.io/website-umkm/](https://fahdinaaa.github.io/website-umkm/)

---
---

## Target Pengguna & Kebutuhan
- **Target Pengguna:** Pelanggan kopi lokal, penikmat seduhan manual (*manual brew*), serta calon pembeli biji kopi kemasan yang mencari informasi menu, ketersediaan stok, dan lokasi/kontak kedai secara cepat melalui perangkat *mobile* maupun *desktop*.
- **Kebutuhan yang Dibantu:** Menyediakan katalog menu yang mudah difilter berdasarkan kategori, informasi transparansi stok dan harga, serta simulasi pengiriman pesan atau langganan informasi promo kedai.

## Riwayat Pengembangan & Batasan Sistem
- **Fondasi P01–P08:** Proyek ini melanjutkan fondasi struktur HTML5 semantik, *design tokens* CSS, tata letak responsif, dan halaman dasar yang dibangun pada pertemuan P01–P08 dalam satu repositori (`Fahdinaaa/website-umkm`) dengan mempertahankan riwayat *commit* bertahap hingga tahap akhir (P15–P16).
- **Batasan & Simulasi:** Seluruh data produk (`data/products.json`), harga, dan stok merupakan data *dummy* untuk keperluan pembelajaran. Fitur formulir kontak dan *newsletter* bekerja secara simulasi di sisi klien (*client-side* dengan `localStorage`) dan tidak mengirimkan data ke *server* atau email sungguhan.

## Daftar Halaman & Fitur Utama
Website ini terdiri dari 5 halaman saling terhubung dengan fokus pada aksesibilitas (*semantic HTML*, *skip-link*, atribut ARIA, dan navigasi *keyboard*):

1. **Beranda (`index.html`)** — *Hero section* berlapis, produk unggulan, ringkasan nilai merek, audio latar suasana kedai, dan ajakan bertindak (*CTA*).
2. **Tentang Kami (`tentang.html`)** — Profil dan sejarah singkat Kopi Tan, proses penyeduhan, nilai utama, serta tim pengelola.
3. **Produk (`produk.html`)** — Katalog produk statis, tabel perbandingan harga, katalog dinamis berbasis `products.json` dengan filter kategori dan status stok, serta **FAQ interaktif (*accordion*)**.
4. **Galeri (`galeri.html`)** — Dokumentasi visual proses sangrai, penyajian, dan suasana kedai.
5. **Kontak (`kontak.html`)** — Formulir pesan pelanggan dengan validasi *real-time*, pratinjau data terkirim, penyimpanan preferensi via `localStorage`, serta formulir langganan *newsletter*.

---

## Teknologi yang Digunakan
- **HTML5 Semantik** — Struktur dokumen terstandar dengan dukungan aksesibilitas (`aria-live`, `aria-current`, `aria-invalid`, `aria-expanded`, dan *skip-to-content*).
- **CSS3 (`css/style.css`)** — Menggunakan *CSS Custom Properties* (*design tokens* untuk palet warna bumi, tipografi *Instrument Serif*, *DM Sans*, dan *DM Mono*), *CSS Grid*, serta *Flexbox*.
- **JavaScript ES6+ (`js/`)** — Manipulasi DOM modular untuk tombol promo (`script.js`), pemuatan data JSON asinkron (`catalog-api.js`), validasi formulir & pratinjau (`form.js`), serta langganan *newsletter* (`newsletter.js`).
- **Bootstrap 5.3.8 (CDN)** — Diintegrasikan secara selektif pada tahap **P14** untuk komponen interaktif FAQ tanpa menimpa identitas visual *custom CSS*.

---

## Sumber & Atribusi Aset Media
Seluruh aset visual dan audio pada proyek ini menggunakan aset bebas royalti (*royalty-free*) dan generatif yang dikurasi sesuai identitas merek **Kopi Tan**:

- **Foto Produk & Suasana Umum:** Diperoleh dari [Pixabay](https://pixabay.com/) (lisensi bebas royalti untuk penggunaan komersial maupun edukasi).
- **Visual Suasana Toko:** Dihasilkan menggunakan bantuan **AI Image Generator** (*generative AI*) untuk menyesuaikan atmosfer dan estetika kedai Kopi Tan.
- **Audio Latar (`index.html`):** Diperoleh dari pustaka musik/efek suara bebas royalti [Pixabay](https://pixabay.com/).

---

## Integrasi Antarmuka & Bootstrap 5.3.8 (Tahap P14)
Bootstrap 5.3.8 dimuat melalui CDN secara selektif **hanya pada halaman `produk.html`**, sementara keseluruhan identitas visual, *layout*, navigasi, dan formulir tetap dikendalikan penuh oleh *custom CSS* (`css/style.css`):

- **Urutan Pemanggilan CSS:** `bootstrap.min.css` ditempatkan di dalam `<head>` **sebelum** `css/style.css` agar aturan gaya kustom Kopi Tan tetap menjadi prioritas utama jika terjadi tumpang tindih aturan.
- **Komponen yang Diterapkan:** *Accordion* **Pertanyaan Umum (`#faq`)** menggunakan kelas `.accordion`, `.accordion-item`, `.accordion-header`, `.accordion-button`, dan `.accordion-collapse` dengan atribut `data-bs-toggle="collapse"`.
- **Interaksi JavaScript:** Menggunakan `bootstrap.bundle.min.js` sebelum tag penutup `</body>` untuk menangani perilaku buka-tutup panel FAQ dan dukungan aksesibilitas *keyboard*.
- **Penyesuaian Gaya (`style.css`):** Menambahkan variabel kustom `--bs-accordion-*` pada `.faq .accordion` agar warna latar, garis tepi, fokus, dan bentuk tombol *accordion* menyatu dengan palet warna bumi Kopi Tan.

---

## Struktur Direktori
```text
website-umkm/
├── index.html          # Halaman utama
├── tentang.html        # Halaman profil & cerita merek
├── produk.html         # Halaman katalog produk & FAQ (Bootstrap 5.3.8)
├── galeri.html         # Halaman dokumentasi galeri foto
├── kontak.html         # Halaman informasi kontak & formulir interaktif
├── css/
│   └── style.css       # Stylesheet utama, design tokens, & override accordion
├── js/
│   ├── catalog-api.js  # Fetch data JSON, filter kategori, & render kartu
│   ├── form.js         # Validasi formulir kontak, pratinjau, & localStorage
│   ├── newsletter.js   # Validasi & umpan balik form newsletter
│   ├── script.js       # Skrip interaksi tombol promo beranda
│   └── app.js          # Berkas katalog versi awal (legacy / tidak aktif)
├── data/
│   └── products.json   # Sumber data katalog produk
└── README.md           # Dokumentasi proyek
