# QA Automation: E-Commerce (Web + API)

![Playwright Tests](https://github.com/fauzanrakha68/qa-automation-ecommerce/actions/workflows/playwright.yml/badge.svg)

Studi kasus otomasi pengujian untuk situs latihan [automationexercise.com](https://automationexercise.com): test end-to-end web lintas browser, test API, pipeline CI, serta dokumen QA (test plan, test case, bug report, keputusan teknis).

## Ringkasan hasil

| Metrik | Hasil |
|---|---|
| Jumlah test | 20 eksekusi dasar (4 API + 8 skenario web x 2 browser) |
| Pass rate lokal | 60/60 pada run 3x pengulangan |
| Waktu eksekusi lokal | 3,0 menit (2 worker, 60 eksekusi) |
| Pipeline CI (GitHub Actions) | Status terbaru ditampilkan oleh badge di atas |
| Test yang kadang gagal (3x run beruntun) | Awal: 4 dari 60 (6,7%), semuanya karena situs overload (terbukti dari trace); setelah perbaikan: 0 dari 60 |
| Bug terdokumentasi | 1 (lihat [docs/bug-reports.md](docs/bug-reports.md)) |

## Cakupan

Registrasi, login dan logout, pencarian produk, keranjang, checkout, serta API produk dan akun.
Rincian skenario ada di [docs/test-cases.md](docs/test-cases.md) dan rencana pengujian di [docs/test-plan.md](docs/test-plan.md).

## Teknologi

Playwright, TypeScript, Postman/Newman, GitHub Actions. Pola yang dipakai: Page Object Model, fixture, dan data test dinamis.

## Struktur proyek

```
├── docs/          test plan, test case, bug report, keputusan teknis
├── pages/         page object
├── fixtures/      setup akun lewat API
├── utils/         data test
├── tests/
│   ├── web/       UI end-to-end
│   └── api/       API
└── .github/workflows/playwright.yml
```

## Cara menjalankan

Prasyarat: Node.js (versi LTS).

```bash
git clone https://github.com/fauzanrakha68/qa-automation-ecommerce.git
cd qa-automation-ecommerce
npm ci
npx playwright install
npx playwright test
npx playwright show-report
npm run test:postman
```

Hanya alur smoke: `npm run test:smoke`. Hanya API: `npm run test:api`.

## CI

Pipeline GitHub Actions berjalan saat push, pull request, dan terjadwal setiap hari. Di CI, test dijalankan dengan 1 worker dan retry hingga 2 kali untuk mengurangi beban pada situs publik (lihat Keputusan 7 di [docs/DECISIONS.md](docs/DECISIONS.md)). Laporan HTML Playwright tersedia sebagai artifact pada tiap run.

## Prinsip desain test

- Data test dibuat dinamis (email unik per test) sehingga test bisa berjalan paralel tanpa bentrok.
- Akun untuk test dibuat dan dihapus lewat API; UI hanya dipakai untuk perilaku yang memang diuji.
- Assertion tidak memakai nilai tetap yang mudah berubah: nilai diambil dari langkah sebelumnya, atau yang diperiksa adalah bentuk datanya.
- Test diberi tag `@smoke` dan `@regression`.

Alasan di balik tiap keputusan teknis (pilihan, alasan, dan trade-off) ada di [docs/DECISIONS.md](docs/DECISIONS.md).

## Temuan

- **BUG-01 (Low):** endpoint `POST /api/productsList` mengembalikan HTTP 200 dengan `responseCode: 405` di body, bukan HTTP 405. Detail dan langkah reproduksi ada di [docs/bug-reports.md](docs/bug-reports.md).
- **Catatan stabilitas (bukan bug test):** pada run awal 3x pengulangan, 4 dari 60 eksekusi gagal. Trace dan screenshot dari keempatnya menampilkan halaman "This website is under heavy load (queue full)" dari situs. Penanganannya (batas worker, retry, timeout aksi) dan hasil ukur ulangnya dicatat di Keputusan 7.

## Proses pengerjaan

Project ini saya kerjakan dengan bantuan AI (Claude) sebagai pendamping belajar.

**Dibantu AI:** rancangan struktur project, contoh kode awal (page object, fixture, dan spec), serta draf dokumen QA (test plan, test case, dan format bug report).

**Saya kerjakan sendiri:** menyiapkan repository dan pipeline CI di GitHub; menjalankan dan memverifikasi seluruh test secara lokal dan di CI; mereproduksi dan mendokumentasikan BUG-01 dari hasil run sendiri; menganalisis kegagalan pada run pengulangan lewat Playwright trace dan screenshot sampai terbukti penyebabnya halaman overload dari situs; lalu memperbaiki konfigurasi dan mengukur ulang hasilnya.

## Pengembangan berikutnya

- Mengotomasi skenario yang belum tercakup (TC-13 sampai TC-16): email sudah terdaftar, field wajib kosong, kuantitas dan total keranjang, hapus produk
- Pengujian aksesibilitas
- Visual regression
- Data-driven test untuk form registrasi