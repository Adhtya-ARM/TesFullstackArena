# Sistem Informasi Pusat Pelatihan — PT Fresh Galang Mandiri

Website sistem informasi katalog pelatihan dan sertifikasi profesional untuk **PT Fresh Galang Mandiri**. Proyek ini berfokus pada tampilan Interface yang responsif, interaktif, dan aman di sisi klien tanpa database.

---

## Teknologi & Bahasa Pemrograman

Proyek ini dibangun menggunakan teknologi web statis murni:
- **HTML5** — Struktur halaman (`index.html`, `pelatihan.html`, dan `pendaftaran.html`).
- **CSS3** — Tata letak responsif, tema warna, dan animasi Interface (`assets/css/style.css`).
- **JavaScript (ES6+)** — Pengelolaan data katalog, filter & pencarian dinamis, formulir pendaftaran 3 tahap, validasi input, serta animasi transisi (`assets/js/`).

---

## Dependency & Referensi Styling (CSS & JavaScript)

### 1. CSS (Referensi CSS Modern / Tailwind CSS & Google Fonts)
Komponen tata letak dan styling pada `assets/css/style.css` disusun dengan menyalin dari referensi **CSS Modern / Tailwind CSS**, meliputi:
- **CSS Variables (`:root`)** untuk konsistensi palet warna dan radius komponen.
- **Flexbox & CSS Grid** untuk tata letak kartu program 3 kolom yang responsif di desktop, tablet, dan mobile.
- **Media Queries (`@media`)** untuk penyesuaian breakpoint layar (`1024px`, `900px`, `640px`).
- **Google Fonts (`Plus Jakarta Sans`)** yang dimuat langsung melalui `<link>` pada setiap halaman HTML:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  ```

### 2. JavaScript (Referensi SweetAlert2)
Untuk tampilan pop-up notifikasi saat pengiriman formulir pendaftaran, desain interaksi dan konsep modalnya menyalin dari **SweetAlert2** (ikon centang animatif, backdrop blur, dan animasi *pop-in*).

Jika suatu saat ingin menggunakan library **SweetAlert2** secara penuh via CDN, cukup tambahkan baris berikut sebelum tag `</body>`:
```html
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
```


## 🚀 Cara Menjalankan Proyek

1. **Clone repository dari GitHub:**
   ```bash
   git clone <url-repository-anda>
   cd Project
   ```
2. **Jalankan di Browser:**
   - Buka langsung file `index.html` di browser, **atau**
   - Gunakan ekstensi **Live Server** di VS Code agar navigasi dan animasi berjalan optimal.

---

## 📁 Struktur File & Alur Halaman

```text
Project/
├── index.html                 # Halaman beranda (Hero, Pencarian, Katalog Sertifikasi & Non Sertifikasi)
├── pelatihan.html             # Halaman detail informasi pelatihan, modul, persyaratan & jadwal
├── pendaftaran.html           # Halaman terakhir: formulir pendaftaran bertahap (3 langkah)
├── README.md                  # Dokumentasi proyek
└── assets/
    ├── css/
    │   └── style.css          # Styling responsif, header fixed, animasi mengambang & pop-up
    ├── images/
    │   ├── hero-training.svg  # Banner utama beranda
    │   ├── thumb-team.svg     # Ilustrasi 2 orang profesional K3
    │   ├── thumb-cowok.svg    # Ilustrasi instruktur pria K3
    │   └── thumb-cewek.svg    # Ilustrasi instruktur wanita K3
    └── js/
        ├── programs-data.js   # Data program, acak gambar, keamanan DOM & pop-up notifikasi
        ├── main.js            # Logika pencarian, filter & render katalog di index.html
        ├── pelatihan.js       # Logika detail pelatihan & accordion di pelatihan.html
        └── pendaftaran.js     # Logika validasi & wizard 3 langkah di pendaftaran.html
```

### Alur User:
1. **Beranda (`index.html`)**: User mencari program *Sertifikasi* / *Non Sertifikasi*, lalu mengklik salah satu kartu pelatihan.
2. **Detail Pelatihan (`pelatihan.html`)**: Menampilkan judul program sesuai kartu yang dipilih beserta informasi modul, persyaratan, fasilitas, dan jadwal. User mengklik **"Daftar Pelatihan Sekarang"**.
3. **Pendaftaran (`pendaftaran.html`)**: User mengisi formulir secara bertahap (3 tahap). Setelah lengkap dan dikirim, muncul **pop-up notifikasi konfirmasi** bahwa data berhasil dikirim (hanya notifikasi)

---

## 🤖 Peran & Useran AI dalam Pengembangan

Dalam pengerjaan proyek ini, AI dimanfaatkan sebagai asisten pengembangan untuk:
1. **Membersihkan & Merapikan Kode Referensi (Copas):** Menyederhanakan potongan CSS modern/Tailwind dan pola ala SweetAlert2 biar konsisten diarsitektur rapi dan bersih.
2. **Merapikan Struktur Kode Halaman:** Merpikan struktur HTML dan agar mudah dipelajari pada `index.html`, `pelatihan.html`, dan `pendaftaran.html`.
3. **Menyusun Logika JavaScript & Keamanan Dasar:** Mengimplementasikan logika pengacakan gambar, pencarian dan filter katalog, transisi fade-in antarhalaman, validasi formulir 3 tahap, inputan(`textContent`), serta animasi pop-up.
4. **Meng-genarate gambar file .svg** Inginnya cari tapi daripada kelamaan saya lanjutkan keAI Agentnya saja
