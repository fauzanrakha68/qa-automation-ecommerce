# Test Cases: automationexercise.com

| ID | Fitur | Skenario | Hasil diharapkan | Tag | Otomasi | Status |
|----|-------|----------|------------------|-----|---------|--------|
| TC-01 | Registrasi | Registrasi akun baru dengan data valid | Akun dibuat, user otomatis login | smoke | register.spec.ts | Lulus |
| TC-02 | Login | Login dengan akun valid | Muncul "Logged in as ..." | smoke | login.spec.ts | Lulus |
| TC-03 | Login | Login dengan password salah | Muncul pesan kredensial salah | regression | login.spec.ts | Lulus |
| TC-04 | Login | Logout | Kembali ke halaman login | regression | login.spec.ts | Lulus |
| TC-05 | Produk | Search dengan kata kunci dari produk yang ada | Produk muncul di hasil | smoke | search.spec.ts | Lulus |
| TC-06 | Produk | Search tanpa hasil | Daftar produk kosong | regression | search.spec.ts | Lulus |
| TC-07 | Keranjang | Tambah produk ke keranjang | Produk yang sama ada di keranjang | smoke | cart.spec.ts | Lulus |
| TC-08 | Checkout | Checkout sebagai user login | Muncul konfirmasi order | regression | checkout.spec.ts | Lulus |
| TC-09 | API | GET /api/productsList | Respons memuat daftar produk dengan bentuk data benar | smoke | products.api.spec.ts | Lulus |
| TC-10 | API | POST /api/productsList | Ditolak sebagai metode tidak didukung | regression | products.api.spec.ts | Lulus (lihat BUG-01) |
| TC-11 | API | POST /api/searchProduct | Produk target ada di hasil | regression | products.api.spec.ts | Lulus |
| TC-12 | API | POST /api/verifyLogin akun tidak terdaftar | Ditolak (404 di body) | regression | products.api.spec.ts | Lulus |
| TC-13 | Registrasi | Registrasi dengan email yang sudah terdaftar | Muncul pesan email sudah ada | regression | register-negative.spec.ts | Lulus |
| TC-14 | Registrasi | Submit signup dengan field wajib kosong | Form tidak terkirim | regression | register-negative.spec.ts | Lulus |
| TC-15 | Keranjang | Tambah produk dengan kuantitas 3 | Total sama dengan harga dikali kuantitas | regression | cart.spec.ts | Lulus |
| TC-16 | Keranjang | Hapus produk dari keranjang | Baris produk hilang | regression | cart.spec.ts | Lulus |
| TC-17 | API | verifyLogin akun valid | responseCode 200 | regression | account.api.spec.ts | Lulus |
| TC-18 | API | verifyLogin tanpa email | responseCode 400 | regression | account.api.spec.ts | Lulus |
| TC-19 | API | getUserDetailByEmail | Data sesuai akun yang dibuat | regression | account.api.spec.ts | Lulus |
| TC-20 | API | searchProduct tanpa parameter | responseCode 400 | regression | account.api.spec.ts | Lulus |
| TC-21 | API | updateAccount | Nama akun berubah | regression | account.api.spec.ts | Lulus |