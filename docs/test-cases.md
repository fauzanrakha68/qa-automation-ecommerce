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
| TC-13 | Registrasi | Daftar dengan email yang sudah terdaftar | Muncul pesan email sudah ada | regression | belum | Belum diuji |
| TC-14 | Registrasi | Kirim form dengan field wajib kosong | Form menolak dan menandai field | regression | belum | Belum diuji |
| TC-15 | Keranjang | Ubah kuantitas, cek total harga | Total sesuai harga x kuantitas | regression | belum | Belum diuji |
| TC-16 | Keranjang | Hapus produk dari keranjang | Produk hilang, total diperbarui | regression | belum | Belum diuji |