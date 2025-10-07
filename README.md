# 🧠 Aplikasi CRUD Pengguna dengan PostgreSQL (Render/Railway)

Proyek ini adalah aplikasi sederhana berbasis **Node.js + Express + PostgreSQL** yang dijalankan di platform **Render** atau **Railway**.  
Aplikasi ini memungkinkan pengguna untuk:
- Menyimpan data pengguna (nama dan email)
- Upload foto profil ke penyimpanan lokal (persistent storage)
- Menampilkan daftar pengguna dari database PostgreSQL

---

## 🚀 Fitur Utama

1. **Form Input Pengguna**
   - Input nama dan email pengguna
   - Upload foto profil (opsional)

2. **Koneksi Database PostgreSQL**
   - Menggunakan environment variable `DATABASE_URL`
   - Tabel `users` dibuat otomatis jika belum ada

3. **File Upload**
   - Menggunakan `multer` untuk upload gambar
   - Disimpan ke folder yang ditentukan oleh environment variable `STORAGE_PATH`

4. **Persistent Storage**
   - Folder upload akan bertahan di penyimpanan lokal server

---

## 🧩 Struktur Folder

userapp/
│
├── app.js # File utama server Node.js
├── .env # Environment variable (jangan diupload ke GitHub)
├── package.json # Daftar dependency
├── uploads/ # Folder penyimpanan file upload (auto dibuat)
└── README.md # Dokumentasi proyek

---

## ⚙️ Langkah Pembuatan & Konfigurasi

### 1️⃣ Buat Database PostgreSQL
Gunakan **Railway** atau **Render**:

- Masuk ke dashboard Railway.
- Tambahkan **Service → PostgreSQL**.
- Copy nilai `DATABASE_URL` dari tab **Connect**.

Contoh format:

postgresql://postgres:reLJAZfuKKwBJIYaHNjsLswNpAhKXhIH@caboose.proxy.rlwy.net:11812/railway

---

### 2️⃣ Konfigurasikan Environment Variable

Buat file `.env` di root proyek:
DATABASE_URL=postgresql://username:password@host:port/database
STORAGE_PATH=uploads
PORT=3000

> ⚠️ Jangan upload file `.env` ke GitHub publik karena berisi kredensial rahasia.

---

### 3️⃣ Instal Dependency

```bash
npm install express pg multer dotenv

