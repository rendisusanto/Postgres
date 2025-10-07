require("dotenv").config();
const express = require("express");
const multer = require("multer");
const { Pool } = require("pg");
const path = require("path");
const fs = require("fs");

const app = express();
const port = process.env.PORT || 3000;

// 🔹 Koneksi ke PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// 🔹 Pastikan folder storage (uploads) tersedia
const storagePath = process.env.STORAGE_PATH || path.join(__dirname, "uploads");
if (!fs.existsSync(storagePath)) {
  fs.mkdirSync(storagePath, { recursive: true });
  console.log(`📁 Folder '${storagePath}' dibuat.`);
}

// 🔹 Buat tabel users kalau belum ada
(async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        photo VARCHAR(255)
      );
    `);
    console.log("✅ Table 'users' siap digunakan!");
  } catch (err) {
    console.error("❌ Gagal membuat tabel:", err);
  }
})();

// 🔹 Setup Multer untuk upload file
const storage = multer.diskStorage({
  destination: storagePath,
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// 🔹 Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(storagePath));

// 🔹 Halaman utama
app.get("/", async (req, res) => {
  try {
    const users = await pool.query("SELECT * FROM users ORDER BY id DESC");
    let list = users.rows
      .map(
        (u) => `
          <li>
            <b>${u.name}</b> (${u.email})<br>
            ${u.photo ? `<img src="/${u.photo}" width="100">` : "(no photo)"}
          </li>
        `
      )
      .join("");

    res.send(`
      <h2>Tambah Pengguna</h2>
      <form action="/add" method="POST" enctype="multipart/form-data">
        <input type="text" name="name" placeholder="Nama" required><br>
        <input type="email" name="email" placeholder="Email" required><br>
        <input type="file" name="photo" accept="image/*"><br>
        <button type="submit">Simpan</button>
      </form>
      <hr>
      <h3>Data Pengguna:</h3>
      <ul>${list}</ul>
    `);
  } catch (err) {
    res.send("❌ Gagal mengambil data pengguna: " + err.message);
  }
});

// 🔹 Simpan data pengguna
app.post("/add", upload.single("photo"), async (req, res) => {
  try {
    const { name, email } = req.body;
    const photo = req.file ? req.file.filename : null;
    await pool.query(
      "INSERT INTO users (name, email, photo) VALUES ($1, $2, $3)",
      [name, email, photo]
    );
    res.redirect("/");
  } catch (err) {
    res.send("❌ Gagal menyimpan data: " + err.message);
  }
});

// 🔹 Jalankan server
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
