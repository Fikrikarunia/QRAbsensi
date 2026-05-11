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

### 3.4 REST API Integration & Database Architecture
Aplikasi menyediakan *endpoint* REST JSON yang terhubung dengan arsitektur database terpusat:
- **Tabel Basis Data**:
  - `users`: Menyimpan kredensial (`role`: admin/mahasiswa, `npm`).
  - `sesi_absensis`: Sesi per kelas (`qr_token`, `is_active`, `expires_at` untuk validasi waktu).
  - `kehadirans`: Riwayat kehadiran (`waktu_scan`, `status`: hadir/terlambat/invalid).

- **Endpoints**:
  - `GET /api/mahasiswa` : Mengambil daftar seluruh data mahasiswa.
  - `GET /api/absensi` : Mengambil data rekapitulasi kehadiran (eager-loaded dengan nama mahasiswa).
  - `POST /api/absensi` : Endpoint kritikal anti-kecurangan. Menerima `qr_token` dan `mahasiswa_id`. Memvalidasi apakah sesi ada, aktif, dan membandingkan waktu server `now()` dengan `expires_at`. Jika waktu lewat, mengembalikan error 400. Jika valid, mencatat `status` sebagai 'hadir'.

### 3.5 Pembagian Tugas (Jobdesk) Tim

**🏗️ Team A: The Engine (Sayyid & Nasrul)**
*Primary Focus: Data Integrity, Logic, and System Plumbing.*
Team A is responsible for the "invisible" part of the app—the parts that make it secure, fast, and functional.

- **Database & Models:**
  - *The Task:* Building the architectural foundation using Laravel Migrations.
  - *The Detail:* You define the Eloquent Relationships. For example, setting up the User model to distinguish between a Dosen and a Mahasiswa, and ensuring a SesiAbsensi "belongs to" a specific Dosen. This ensures that data doesn't get "lost" or orphaned.
- **The "Brain" (QR Validation & Anti-Cheat):**
  - *The Task:* Coding the core business logic.
  - *The Detail:* This is where you earn the 50% Complexity grade. You will write the server-side logic that compares the `created_at` timestamp of a QR token with the `now()` timestamp of the student's scan. If the difference is > 15 minutes, the "Brain" must automatically trigger a 400 Error.
- **Inertia Bridge:**
  - *The Task:* Managing the data hand-off.
  - *The Detail:* Using `Inertia::render()` in the controllers to "prop" data into Svelte. Team A decides exactly what information (e.g., student NPM, session status) is available to Team B’s components.
- **REST API:**
  - *The Task:* Building JSON endpoints.
  - *The Detail:* Creating the routes in `api.php` that allow the scanner to send POST requests. These endpoints must be secure and return consistent JSON responses for Team B to handle.

**🎨 Team B: The Interface (Fikri & Wildan)**
*Primary Focus: User Experience, Visual Fidelity, and Design System.*
Team B is responsible for the "Face" of the project. You ensure the app feels like a premium, high-trust institutional tool.

- **Svelte Components:**
  - *The Task:* Building the interactive building blocks.
  - *The Detail:* Using Svelte 5 Runes (`$state`, `$props`) to build reactive pages. You are responsible for the `Login.svelte`, `Dashboard.svelte`, and the `Scanner.svelte` files. Your goal is a Single-Page Application (SPA) feel where transitions are instant.
- **Tailwind 4 Styling:**
  - *The Task:* Implementing the "Academic Precision" Design System.
  - *The Detail:* Strictly following `DESIGN.md`. You aren't just "making it look good"; you are ensuring every border is exactly 1px, every primary color is Navy `#1B3A6B`, and the typography uses Public Sans with the correct tracking.
- **User Flow & Responsiveness:**
  - *The Task:* Managing the "Client-Side" experience.
  - *The Detail:* Handling how the UI reacts when an error occurs (e.g., showing a red toast notification when a scan fails). You ensure the Admin Dashboard looks powerful on desktop, while the Scanner is perfectly optimized for one-handed mobile use.
- **Assets & Micro-interactions:**
  - *The Task:* Polish and Branding.
  - *The Detail:* Integrating Lucide-Svelte icons and adding subtle animations. For example, making the QR Code container "pulse" when a session is active, or adding a smooth fade-in to the attendance table rows.

## 4. Stack Teknologi & Eksekusi Implementasi
- **Backend**: PHP 8.x + Laravel 13
- **Frontend**: Svelte 5 + Tailwind CSS 4 + Inertia.js.
  - Svelte 5 mengadopsi sintaks `Runes` (`$state`, `$derived`) dan *snippets* (`{@render children()}`, `{#snippet statusBadge(status)}`).
  - `Welcome.svelte` dirancang dengan pendekatan *Editorial Layout* dan efek *Parallax*.
  - `Auth/Login.svelte` mengadopsi 50/50 split layout yang elegan, memanfaatkan Svelte 5 `$state` untuk interaktivitas form dan role selection.
  - `AdminLayout.svelte` mengusung *glassmorphic sidebar* yang dapat di-*collapse*, serta *floating topbar*.
  - `Dashboard.svelte` memiliki *Stats Grid* 4 kolom berlapis efek *glassmorphism* tebal, tabel 'Aktivitas Terkini' tanpa *border* konvensional, dan kontainer QR *Session* dengan animasi *pulsing radial gradient*.
- **Library Inti**: 
  - `motion` (Animasi transisi UI, Parallax)
  - `lucide-svelte` (Ikon UI minimalis & sleek untuk Dashboard)
  - `simplesoftwareio/simple-qrcode` (Pembuat QR)
  - `html5-qrcode` (Integrasi Kamera Browser)
- **Version Control**: GitHub

---
> **Catatan Teknis AI Agent:** 
> Saat men-generate komponen Svelte atau aset CSS, **gunakan Tailwind 4 utilities secara ekstensif**. Terapkan *glassmorphism* menggunakan kombinasi kelas Tailwind seperti `bg-white/30 backdrop-blur-xl border border-white/20 shadow-2xl`, dan gunakan *library* `motion` di dalam blok `<script>` Svelte (`onMount`) untuk menerapkan transisi Framer agar UI akhir benar-benar memukau dan terasa premium. Hindari CSS mentah kecuali sangat diperlukan, prioritaskan Tailwind 4 `@theme` di `app.css`.

## 5. Log Perubahan & Penyelesaian Masalah (Troubleshooting History)
Selama fase awal pengembangan (Setup & Authentication), beberapa masalah kritis terkait integrasi Svelte 5, Inertia, dan Tailwind telah berhasil diselesaikan:

1. **Vite `.vue` Import Analysis Error**: Terjadi *crash* karena Vite mencoba mem-parsing sintaks Svelte sebagai Vue. Diselesaikan dengan memperbarui konfigurasi `@vite` di `app.blade.php` agar secara eksklusif menargetkan file `.svelte`.
2. **Inertia Component Resolution (`Cannot read properties of null`)**: Mengganti modul impor dinamis standar di `app.js` dengan fungsi pembantu `resolvePageComponent` dari `laravel-vite-plugin/inertia-helpers` untuk memastikan Svelte component ter-load dengan benar.
3. **Svelte 5 Runes vs Svelte Stores (`store_invalid_shape`)**: 
   - Inertia v3 dengan adapter Svelte 5 tidak lagi menggunakan pola Svelte Store (`$page`, `$form`). 
   - Diselesaikan dengan menghapus prefix `$` di seluruh komponen (seperti pada objek `page` di Layout, dan objek `form` dari `useForm` di Login).
4. **Tailwind Configuration (Unstyled Pages)**: Memperbarui `tailwind.config.js` untuk memindai file `.svelte` dan menginjeksi seluruh tema *Academic Precision* (Custom colors, font family "Public Sans", dan standar spacing) karena Tailwind versi ini belum memindainya secara otomatis dari `code.html`.
5. **Autentikasi & Database Mismatch**: 
   - Awalnya gagal login karena database SQLite di-reset atau karena absennya akun penguji.
   - Mengalihkan fokus pada pembuatan halaman `Auth/Register.svelte` dengan field khusus `NPM`.
   - Mengubah rute pendaftaran di `RegisteredUserController.php` untuk memvalidasi kolom NPM dan otomatis mendaftarkan *user* dengan *role* 'mahasiswa'.
   - Menyediakan script dump (`phpmyadmin-schema.sql`) untuk memudahkan migrasi ke database MySQL di lingkungan server lokal (Laragon).
