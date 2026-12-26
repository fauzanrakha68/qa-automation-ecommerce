# QA Automation: E-Commerce (Web + API)

![Playwright Tests](https://github.com/fauzanrakha68/qa-automation-ecommerce/actions/workflows/playwright.yml/badge.svg)

Studi kasus otomasi pengujian untuk situs latihan [automationexercise.com](https://automationexercise.com): test end-to-end web lintas browser, test API, pipeline CI, serta dokumen QA (test plan, test case, bug report, keputusan teknis).

## Ringkasan hasil

| Metrik | Hasil |
|---|---|
| Jumlah test | 33 eksekusi dasar (9 API + 12 skenario web x 2 browser) |
| Run 3x pengulangan (lokal) | [isi] dari 99 lulus, [isi] di antaranya setelah retry |
| Waktu eksekusi lokal | [isi] menit (2 worker, 99 eksekusi) |
| Pipeline CI (GitHub Actions) | Status terbaru ditampilkan oleh badge di atas |
| Bug terdokumentasi | 1 (lihat [docs/bug-reports.md](docs/bug-reports.md)) |

## Cakupan

Registrasi (termasuk skenario negatif), login dan logout, pencarian produk, keranjang (tambah, total, hapus), checkout, serta API produk dan akun.
Rincian skenario ada di [docs/test-cases.md](docs/test-cases.md) dan rencana pengujian di [docs/test-plan.md](docs/test-plan.md).

## Teknologi

Playwright, TypeScript, Postman/Newman, GitHub Actions. Pola yang dipakai: Page Object Model, fixture, dan data test dinamis.

## Struktur proyek

```
├── docs/          test plan, test case, bug report, keputusan teknis, bukti
├── pages/         page object
├── fixtures/      setup akun lewat API
├── utils/         data test
├── postman/       collection untuk Newman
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
```

Smoke: `npm run test:smoke`. API: `npm run test:api`. Postman/Newman: `npm run test:postman`.

## CI

Pipeline GitHub Actions berjalan saat push, pull request, dan terjadwal setiap hari. Di CI, test dijalankan dengan 1 worker dan retry hingga 2 kali untuk mengurangi beban pada situs publik (lihat Keputusan 7 di [docs/DECISIONS.md](docs/DECISIONS.md)). Laporan HTML Playwright tersedia sebagai artifact pada tiap run.

## Prinsip desain test

- Data test dibuat dinamis (email unik per test) sehingga test bisa berjalan paralel tanpa bentrok.
- Akun untuk test dibuat dan dihapus lewat API; UI hanya dipakai untuk perilaku yang memang diuji.
- Assertion tidak memakai nilai tetap yang mudah berubah.
- Test diberi tag `@smoke` dan `@regression`.

## Temuan

- **BUG-01 (Low):** `POST /api/productsList` mengembalikan HTTP 200 dengan `responseCode: 405` di body, bukan HTTP 405.
- **Stabilitas:** kegagalan sesaat yang sudah ditelusuri lewat trace dan log network berasal dari situs (halaman overload, HTTP 503, Cloudflare 520). Detail dan bukti ada di Keputusan 7.

## Proses pengerjaan

Project ini saya kerjakan dengan bantuan AI (Claude) sebagai pendamping belajar.

**Dibantu AI:** rancangan struktur project, contoh kode (page object, fixture, spec, termasuk skenario negatif, keranjang, dan API akun), Postman collection, draf dokumen QA, serta panduan membaca trace.

**Saya kerjakan:** menyiapkan repository dan pipeline CI; menjalankan dan memverifikasi test secara lokal dan di CI; mereproduksi BUG-01; mengumpulkan bukti kegagalan dari trace dan log network.

## Pengembangan berikutnya

- Pengujian aksesibilitas
- Visual regression
- Data-driven test untuk form registrasi
- Pengujian dengan validasi database (SQL) pada aplikasi sendiri