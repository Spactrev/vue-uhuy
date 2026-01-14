# blueprint.md — Vue Portfolio “Portofolio 2025” (Behance-like) + Responsive Semua Device

## 0) Ringkasan
Project ini membangun website portofolio berbasis **Vue 3 + Vite** dengan gaya **slide deck full-screen**, responsif, dan kaya akan animasi. Tujuannya adalah menciptakan portofolio yang modern dan profesional dengan meniru nuansa desain dari Behance, lengkap dengan navigasi yang intuitif dan transisi yang mulus.

---

## 1) Arsitektur & Struktur Proyek

- **Framework:** Vue 3 + Vite
- **Bahasa:** TypeScript
- **Styling:**
    - **Scoped CSS:** Komponen tunggal dengan `<style scoped>`.
    - **Design Tokens:** Variabel CSS terpusat di `src/styles/tokens.css`.
    - **Base Styles:** Style global dan animasi di `src/styles/base.css`.
- **Composables:** Logika yang dapat digunakan kembali diekstrak ke `src/composables/`.
- **Struktur Komponen:** Aplikasi dibagi menjadi beberapa section di dalam `src/components/`.

### Urutan Section:
1.  **Cover:** Halaman pembuka.
2.  **Table of Contents:** Daftar isi.
3.  **Introduction:** Pengenalan singkat.
4.  **About Me:** Profil personal.
5.  **Projects:** Galeri karya-karya unggulan.
6.  **Contact:** Informasi kontak.
7.  **Thank You:** Halaman penutup.
8.  **Resume:** (Akan dibuat).

---

## 2) Desain & Fitur

### 2.1) Desain Visual
- **Referensi Utama:** Tampilan modern seperti Behance dengan latar **biru solid** dan **paper texture**.
- **Layout Responsif:** Desain "slide deck" di desktop dan "stacked" di mobile.
- **Tipografi:** Ukuran font fluid menggunakan `clamp()` untuk headline yang dramatis.
- **Efek Visual:** Foto *cutout* dengan efek "sticker", bayangan, dan animasi.

### 2.2) Fitur Fungsional
- **Navigasi Multi-Layer:** Scroll vertikal, tombol "Next", Table of Contents, dan navigasi keyboard.
- **Animasi Scroll:** Setiap section memiliki animasi "fade-in-up" saat masuk ke viewport, diimplementasikan dengan `IntersectionObserver` melalui *composable* `useAppear`.

---

## 3) Rencana Pengembangan

### 3.1) Selesai
- **[DONE] Inisialisasi Proyek:** Setup Vue 3, Vite, dan TypeScript.
- **[DONE] Struktur Dasar:** Membuat komponen untuk setiap section utama.
- **[DONE] Desain & Styling Awal:** Menerapkan design tokens, layout dasar, dan tema warna.
- **[DONE] Navigasi Intuitif:** Mengimplementasikan `AppNavigator.vue` dengan tombol "Next" dan navigasi keyboard.
- **[DONE] Animasi Scroll (Fade-in-up):** Membuat *composable* `useAppear` dan menerapkannya ke semua section.
- **[DONE] Pembuatan Section "Projects":** Merancang dan mengimplementasikan komponen `Projects.vue` dengan data placeholder, layout grid responsif, dan animasi kartu.

### 3.2) Rencana Selanjutnya
1.  **Pembuatan Section "Resume":**
    *   Merancang komponen untuk menampilkan riwayat hidup (CV) secara ringkas dan visual.
    *   Akan mencakup bagian seperti Pengalaman Kerja, Pendidikan, dan Keahlian.

---

## 4) Design Tokens
File `src/styles/tokens.css` menjadi sumber utama untuk semua nilai desain (warna, font, spasi).

- **Warna:** `--c-blue`, `--c-paper`, `--c-ink`, `--c-cream`, dll.
- **Font:** `--font-display` (Bebas Neue), `--font-body` (Poppins).
- **Ukuran:** Menggunakan `clamp()` untuk skala tipografi yang fluid.
- **Spacing:** Variabel untuk padding yang konsisten.
