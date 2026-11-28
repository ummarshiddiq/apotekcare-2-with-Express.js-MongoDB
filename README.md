# ApotekCare

Aplikasi web sederhana untuk mengelola data obat, stok, pembelian, peringatan stok minimum, dan obat mendekati tanggal kedaluwarsa. Aplikasi ini adalah contoh inventaris, bukan sistem rekomendasi atau pemberian resep medis.

## Persyaratan
- Node.js versi LTS (disarankan Node.js 20 atau 22)
- MongoDB Community Server aktif di komputer, atau MongoDB Atlas
- MongoDB Compass hanya aplikasi GUI untuk melihat database; Compass bukan pengganti MongoDB Server.

## Instalasi Windows
1. Ekstrak ZIP ke `D:\Documents\apotekcare`.
2. Buka CMD atau terminal VS Code.
3. Jalankan:
   ```bat
   cd /d D:\Documents\apotekcare
   node -v
   npm -v
   ```
   Pastikan keduanya menampilkan nomor versi.
4. Buat file `.env` dengan menyalin `.env.example`. Isi awal:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/apotekcare
   ```
5. Pasang dependensi:
   ```bat
   npm install
   ```
6. Pastikan MongoDB Server sudah berjalan, lalu jalankan:
   ```bat
   npm start
   ```
7. Buka `http://localhost:3000` di browser.

## Jika MongoDB tidak tersambung
- Buka Windows Services: tekan `Win + R`, ketik `services.msc`, lalu cari layanan `MongoDB Server` atau `MongoDB`. Jika ada, klik **Start**.
- Dari CMD, cek port:
  ```bat
  netstat -ano | findstr :27017
  ```
  Jika tidak ada hasil, server lokal kemungkinan belum aktif/terpasang. Instal **MongoDB Community Server** (bukan hanya Compass), pilih opsi instalasi sebagai Windows Service, lalu mulai servicenya.
- Jika server Anda memakai MongoDB Atlas, ubah `MONGODB_URI` di `.env` menjadi connection string Atlas yang diberikan oleh dashboard Atlas. Jangan membagikan password database.
- Pesan `ECONNREFUSED 127.0.0.1:27017` berarti tidak ada server MongoDB yang menerima koneksi pada alamat/port itu. Menginstal paket `mongosh` lewat npm atau menginstal Compass saja tidak menyalakan database server.

## Perintah harian
```bat
cd /d D:\Documents\apotekcare
npm start
```
Hentikan server dengan `Ctrl + C`. Jangan jalankan `npm install` berulang kali kecuali dependensi berubah.

## Fitur
- Dashboard ringkasan jumlah jenis obat dan total stok.
- Tambah, ubah, dan hapus data obat.
- Catat pembelian dan stok otomatis bertambah.
- Riwayat pembelian.
- Peringatan stok minimum dan obat dengan tanggal kedaluwarsa dalam 90 hari.

## Catatan
Gunakan data uji terlebih dahulu. Untuk penggunaan operasional sungguhan, tambahkan autentikasi/otorisasi, audit log, backup, validasi pemasok, serta pemeriksaan dan prosedur kefarmasian oleh tenaga berwenang. Jangan menyimpan data pasien di aplikasi contoh ini.
