# QR-Attend: Panduan Sistem & Desain (AGENT.MD)

Dokumen ini adalah panduan komprehensif bagi AI Agent dalam mengembangkan proyek **QR-Attend (Sistem Presensi Berbasis QR Code)**. Panduan ini menyelaraskan fitur fungsional dari proposal resmi dengan arahan desain visual yang modern dan mutakhir.

## 1. Visi Proyek
QR-Attend bertujuan mendigitalisasi kehadiran mahasiswa secara efisien dan meminimalisir kecurangan (seperti titip absen). Aplikasi ini menggunakan validasi berbasis waktu (maksimal 15 menit per sesi) dengan antarmuka yang sangat premium.

## 2. Arahan Desain (Awwwards, Framer, Editorial & Glassmorphism)
Desain UI harus menembus standar konvensional aplikasi akademik, menghadirkan nuansa *Site of the Day* ala Awwwards.

- **Konsep Utama**: *Modern, Sleek, Professional* dengan nuansa *Editorial Academic*.
- **Palet Warna**: 
  - **Primary**: Navy Blue (`#1B3A6B`) - memberikan kesan akademik yang berwibawa dan profesional.
  - **Background**: Putih bersih (`#FFFFFF`) atau *off-white* ringan (`#F8F9FA`) untuk memberikan kontras bergaya editorial majalah.
- **Efek Visual**:
  - **Minimal Glassmorphism**: Digunakan sebagai aksen. Panel navigasi, *card* informasi *dashboard*, dan kontainer layar QR Code menggunakan efek *frosted glass* (`backdrop-filter: blur(12px)`, latar belakang putih semi-transparan dengan *border* putih tipis `1px solid rgba(255,255,255,0.2)`).
  - **Neumorphism Ringan**: Digunakan secara selektif pada elemen interaktif yang butuh penekanan (misalnya tombol "Scan QR Code" berukuran raksasa untuk mahasiswa). Efek ini menggunakan *soft drop shadow* untuk menciptakan kesan taktil dan timbul pada latar solid.
- **Interaksi & Animasi (Framer-style)**:
  - **Parallax Scroll**: Transisi mulus antar seksi pada tata letak utama (terutama di halaman About Us dan ruang *Dashboard*).
  - **Micro-interactions**: Efek *hover* yang hidup, transisi *spring* ala Framer Motion saat memunculkan modal pemindai QR Code, dan *staggered fade-in* untuk animasi tabel riwayat absensi.
- **Tipografi Editorial**: Menggunakan hierarki tipografi yang tajam. Judul berukuran besar dan *bold* dipadukan dengan teks paragraf yang memiliki *line-height* lega, diiringi dengan *whitespace* yang luas.

## 3. Spesifikasi Fungsional (Berdasarkan Proposal)

### 3.1 Role & Autentikasi
Sistem memiliki dua *role* utama yang diatur ketat:
1. **Admin (Dosen)**: Mengelola sesi presensi, melihat rekapitulasi, dan manajemen data mahasiswa.
2. **User (Mahasiswa)**: Melakukan pemindaian (Scan) QR Code dan meninjau riwayat kehadiran.
*Fitur Akun*: Pengguna dapat mengubah nama, email, dan password (terenkripsi *hashing*).

### 3.2 Modul Dashboard
- **Dashboard Admin**: Status sesi aktif (menampilkan QR Code berukuran besar saat berjalan), dan memantau real-time jumlah mahasiswa yang telah sukses *scan*.
- **Dashboard Mahasiswa**: Status kehadiran kelas terbaru, tombol utama "Scan QR Code", dan daftar riwayat absensi.

### 3.3 Manajemen Data (CRUD)
- **Mahasiswa**: Tambah, Lihat (Tabel dengan *search/filter*), Edit, Hapus.
- **Sesi Absensi**: Buka sesi (otomatis *generate* QR unik), atur durasi (maksimal 15 menit).
- **Kehadiran**: Pencatatan data otomatis pasca-validasi *scan*, rekapitulasi per sesi.

### 3.4 REST API Integration
Aplikasi menyediakan *endpoint* REST JSON untuk jembatan integrasi logika backend dan pemindaian:
- `GET /api/mahasiswa` : Mengambil daftar seluruh data mahasiswa.
- `GET /api/absensi` : Mengambil data rekapitulasi kehadiran.
- `POST /api/absensi` : Menerima data hasil *scan* QR Code dari *client* untuk divalidasi waktu dan tokennya.

### 3.5 Halaman "About Us"
Menampilkan profil tim (Kelompok 5) dengan layout grid *editorial/asimetris* yang estetis:
- **Sayyid Ashhabussnan**: Project Leader & Integrator.
- **Fikri Karunia Agra Sutardi**: Backend Developer.
- **Nasrul Fawzi**: Frontend Developer.
- **Wildan Wibowo**: QA & Tester.

## 4. Stack Teknologi & Eksekusi Implementasi
- **Backend**: PHP 8.x + Laravel
- **Frontend**: Svelte + Bootstrap 5 (Dikustomisasi dengan CSS *override* untuk mencapai panduan visual Awwwards/Framer, serta menggunakan librari animasi Framer Motion `motion`).
- **Library Inti**: 
  - `motion` (Framer's vanilla JS untuk animasi *parallax*, *scroll*, dan *micro-interactions*)
  - `simplesoftwareio/simple-qrcode` (Pembuat QR)
  - `html5-qrcode` (Integrasi Kamera Browser)
- **Version Control**: GitHub

---
> **Catatan Teknis AI Agent:** 
> Saat men-generate komponen Svelte atau aset CSS, **jangan gunakan utility class Bootstrap biasa secara mentah jika itu merusak estetika**. Tambahkan kustomisasi CSS variabel untuk merealisasikan *glassmorphism* (contoh kelas kustom: `.glass-card`) dan gunakan *library* `motion` di dalam blok `<script>` Svelte (`onMount`) untuk menerapkan transisi Framer agar UI akhir benar-benar memukau dan terasa premium.
