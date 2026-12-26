# Test Plan: automationexercise.com

| | |
|---|---|
| Penyusun | Fauzan Rakha Pandya |
| Tanggal | 5 Desember 2026 |
| Versi | 1.0 |
| Repo | qa-automation-ecommerce |

## 1. Pendahuluan
Dokumen ini menjelaskan rencana pengujian untuk situs e-commerce latihan automationexercise.com. Tujuannya membangun suite test otomatis (web dan API) yang stabil, mudah dirawat, dan dijalankan otomatis lewat CI, sekaligus mendokumentasikan proses QA dari perencanaan sampai pelaporan bug.

## 2. Ruang lingkup

**Dalam scope**
- Registrasi akun, login, dan logout
- Pencarian produk
- Keranjang belanja
- Checkout dan pembayaran (dengan data kartu uji)
- API: daftar produk, pencarian produk, verifikasi login, pembuatan dan penghapusan akun

**Di luar scope**
- Pengujian performa dan beban
- Pengujian keamanan
- Pengujian pada perangkat mobile dan ukuran layar kecil
- Pengujian aksesibilitas
- Fitur lain di luar daftar di atas (misalnya form kontak dan halaman kategori), kecuali dieksplorasi secara manual

## 3. Pendekatan pengujian

| Jenis | Cara | Alat |
|---|---|---|
| Otomasi UI end-to-end | Skenario utama dengan Page Object Model | Playwright + TypeScript |
| Otomasi API | Pengecekan bentuk dan tipe data respons | Playwright (APIRequestContext) |
| Pengujian eksplorasi manual | Skenario negatif dan kasus tepi, hasilnya dicatat sebagai bug report | Browser + DevTools |
| Regresi terjadwal | Suite penuh dijalankan otomatis setiap hari | GitHub Actions |

Prinsip yang dipakai:
- Data test dibuat dinamis (email unik per test) agar test bisa berjalan paralel tanpa bentrok.
- Akun untuk test dibuat dan dihapus lewat API, UI hanya dipakai untuk perilaku yang memang diuji.
- Assertion tidak memakai nilai tetap yang bisa berubah; nilai diambil dari langkah sebelumnya atau yang diperiksa adalah bentuk datanya.
- Test diberi tag: `@smoke` untuk alur kritis, `@regression` untuk sisanya.

## 4. Environment

| Komponen | Detail |
|---|---|
| Aplikasi | https://automationexercise.com (situs publik) |
| Browser | Chromium dan Firefox (versi bawaan Playwright) |
| Eksekusi lokal | Windows, Node.js, Playwright |
| Eksekusi CI | GitHub Actions (ubuntu-latest) |
| Data | Akun uji dibuat dinamis; kartu uji untuk pembayaran |

## 5. Struktur test saat ini

| Lapisan | Jumlah skenario | Eksekusi |
|---|---|---|
| API | 9 | 1 project (tanpa browser) |
| Web | 12 | Chromium dan Firefox |
| Total eksekusi | 33 | |

Pemetaan lengkap skenario ada di `docs/test-cases.md`.

## 6. Risiko dan mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Situs publik bisa berubah tanpa pemberitahuan | Test gagal bukan karena bug | Locator berbasis `data-qa`; assertion berbasis data dinamis |
| Iklan menutupi elemen | Test gagal acak | Blokir request iklan bila terjadi; retry di CI |
| Data bersama dengan pengguna lain | Bentrok data | Email unik per test; akun dibersihkan setelah test |
| Situs lambat atau tidak tersedia | Test timeout | Worker dibatasi, retry, dan timeout aksi 10 detik; risiko ini terbukti terjadi (lihat Keputusan 7) |
| API tidak mengikuti praktik HTTP standar | Assertion berdasarkan HTTP status tidak berlaku | Assertion pada body dan dicatat di bug report (lihat BUG-01) |

## 7. Kriteria

**Mulai pengujian:** environment dapat diakses, dependensi terpasang, test dapat dijalankan lokal.

**Selesai pengujian:**
- Semua test `@smoke` lulus
- Suite penuh lulus pada 3 kali run beruntun tanpa test yang kadang gagal
- Pipeline CI berjalan dan menghasilkan laporan HTML
- Bug yang ditemukan terdokumentasi di `docs/bug-reports.md`

## 8. Keluaran (deliverables)
- Kode test di repository (`tests/`, `pages/`, `fixtures/`, `utils/`)
- `docs/test-cases.md`
- `docs/bug-reports.md`
- `docs/DECISIONS.md` (alasan keputusan teknis)
- Laporan HTML Playwright (artifact CI)
- `README.md` sebagai ringkasan studi kasus

## 9. Metrik yang dilaporkan
- Jumlah test case dan persentase lulus
- Waktu eksekusi total
- Jumlah bug ditemukan beserta severity
- Jumlah test yang kadang gagal pada 3 kali run beruntun