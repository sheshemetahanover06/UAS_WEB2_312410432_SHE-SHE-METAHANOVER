# E-Inventory System - Sistem Manajemen Inventaris Barang 

# Nama: She She Metahanover 
# Nim: 312410432 
# Kelas: I241C 
 
Proyek ini dibuat sebagai Tugas Ujian Akhir Semster (UAS) mata kuliah Pemrograman Web 2

---

## Deskripsi Proyek 
E-Inventory adalah sistem manajemen inventaris barang berbasis web yang dibangun dengan arsitektur Decoupled Architecture (Backend dan Fronted terpisah). Aplikasi ini memungkinkan pengguna untuk mengelola data barang, kategori, stok, supplier, dan histori barang masuk/keluar dengan mudah dan efisien. 

---

## Fitur Aplikasi 

### Authentication
- [x] Login/Logout dengan JWT Token
- [x] Proteksi route (Navigation Guards)
- [x] Auto token injection (Axios Interceptors)
- [x] Auto logout saat token expired (401 Response)

### Manajemen Produk
- [x] CRUD Produk (Tambah, Edit, Hapus)
- [x] Upload gambar produk (bonus)
- [x] Pencarian dan filter produk
- [x] Manajemen stok (Barang Masuk/Keluar)

### Manajemen Kategori
- [x] CRUD Kategori
- [x] Lihat jumlah produk per kategori

### Manajemen Supplier
- [x] CRUD Supplier
- [x] Data kontak supplier

### Dashboard
- [x] Statistik total produk
- [x] Statistik total kategori
- [x] Peringatan stok rendah (< 10)
- [x] Total nilai inventaris
- [x] Daftar produk terbaru

---

## Struktur Database

### Tabel

| No | Tabel | Keterangan |
|----|-------|------------|
| 1 | `users` | Data pengguna (autentikasi) |
| 2 | `suppliers` | Data pemasok barang |
| 3 | `categories` | Data kategori barang |
| 4 | `items` | Data barang (tabel utama) |
| 5 | `incoming_items` | Histori barang masuk |
| 6 | `outgoing_items` | Histori barang keluar |

---

## Setup Database 
- Buat Database 
Buka phpMyAdmin http://localhost/phpmyadmin, lalu jalankan: CREATE DATABASE uas_inventory;

- Import Database 
Import file database/uas_inventory.sql ke phpMyAdmin, atau jalankan di tab SQL: USE uas_inventory;

- Setup Backend (CodeIgniter 4)
cd backend-api
composer install
cp env .env

- Edit File .env
CI_ENVIRONMENT = development
app.baseURL = 'http://localhost:8080/'

database.default.hostname = localhost
database.default.database = uas_inventory
database.default.username = root
database.default.password = 
database.default.DBDriver = MySQLi

JWT_SECRET = 'your_secret_key_here'

- Generate Key
php spark key:generate

- Jalankan Server
php spark serve --port=8080
Server akan berjalan di: http://localhost:8080

--- 

## Panduan Menjalankan di VS Code
### 1. Buka Proyek di VS Code

1. Buka aplikasi **Visual Studio Code**
2. Klik **File → Open Folder** (atau tekan `Ctrl + K, Ctrl + O`)
3. Pilih folder **`UAS_Web_2_312410432_She She Metahanover`**
4. Klik Select Folder
5. Buka Terminal di VS Code
6. Klik menu **Terminal → New Terminal**
7. Di terminal VS Code, jalankan perintah berikut: 
cd backend-api; C:\xampp_new\php\php.exe spark serve

Output yang diharapkan:
CodeIgniter v4.x.x Development Server started on http://localhost:8080
Press Ctrl-C to stop.

Catatan: Jangan tutup terminal ini! Biarkan backend tetap berjalan.

8. Buka Aplikasi di Browser
9. Akses URL: http://localhost/UAS_WEB_2_She%20She%20Metahanover/frontend-spa/#/login

http://localhost/UAS_WEB_2_She%20She%20Metahanover/frontend-spa/#/dashboard

10. Eksplorasi Aplikasi
Setelah login, Anda akan masuk ke halaman Dashboard dan dapat mengakses:
Data Barang - Kelola produk
Kategori - Kelola kategori
Supplier - Kelola supplier
Histori - Lihat histori barang
About - Informasi aplikasi

--- 

## Login 
Username: admin 
Password admin123

--- 

## Screenshots 

### Halaman Login 


### Dashboard 


### Manajemen Produk 



### Modal Tambah/Edit Produk 



### Manajemen Kategori 



### Database Schema (phpMyAdmin)


---

- Link Youtube: 
- Link Github: 
- Akses Login: http://localhost/UAS_WEB_2_She%20She%20Metahanover/frontend-spa/#/dashboard

