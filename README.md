# QA Automation: E-Commerce (Web + API)

![Playwright Tests](https://github.com/fauzanrakha68/qa-automation-ecommerce/actions/workflows/playwright.yml/badge.svg)

Studi kasus otomasi pengujian untuk situs latihan [automationexercise.com](https://automationexercise.com): test end-to-end web lintas browser, test API, pipeline CI, serta dokumen QA (test plan, test case, bug report, keputusan teknis).

## Ringkasan hasil

| Metrik | Hasil |
|---|---|
| Jumlah eksekusi test | 20 (4 API + 8 skenario web x 2 browser) |
| Pass rate lokal | 60/60 pada run 3x pengulangan (20 test x 3) |
| Waktu eksekusi lokal | 3,0 menit (2 worker, 60 eksekusi) |
| Test yang kadang gagal (3x run beruntun) | Awal: 4 dari 60 (6,7%), semuanya karena situs overload (terbukti dari trace); setelah perbaikan: 0 dari 60 |
| Pipeline CI (GitHub Actions) | Lulus, durasi 3 menit 20 detik |
| Test yang kadang gagal (3x run beruntun) | Awal: 4 dari 60 (6,7%), semuanya karena situs overload (terbukti dari trace); setelah perbaikan: [isi] dari 60 |
| Bug terdokumentasi | 1 (lihat [docs/bug-reports.md](docs/bug-reports.md)) |

## Cakupan

Registrasi, login dan logout, pencarian produk, keranjang, checkout, serta API produk dan akun.
Rincian skenario ada di [docs/test-cases.md](docs/test-cases.md) dan rencana pengujian di [docs/test-plan.md](docs/test-plan.md).

## Teknologi

Playwright, TypeScript, GitHub Actions. Pola yang dipakai: Page Object Model, fixture, dan data test dinamis.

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
```

Hanya alur smoke: `npm run test:smoke`. Hanya API: `npm run test:api`.

## CI

Pipeline GitHub Actions berjalan saat push, pull request, dan terjadwal setiap hari. Laporan HTML Playwright tersedia sebagai artifact pada tiap run.

## Prinsip desain test

- Data test dibuat dinamis (email unik per test) sehingga test bisa berjalan paralel tanpa bentrok.
- Akun untuk test dibuat dan dihapus lewat API; UI hanya dipakai untuk perilaku yang memang diuji.
- Assertion tidak memakai nilai tetap yang mudah berubah: nilai diambil dari langkah sebelumnya, atau yang diperiksa adalah bentuk datanya.
- Test diberi tag `@smoke` dan `@regression`.

Alasan di balik tiap keputusan teknis (pilihan, alasan, dan trade-off) ada di [docs/DECISIONS.md](docs/DECISIONS.md).

## Temuan

[Ringkas 1 sampai 3 temuan terbaik dan tautkan ke docs/bug-reports.md. Contoh yang sudah terverifikasi: endpoint API mengembalikan HTTP 200 untuk metode yang tidak didukung, dengan kode error hanya di body (BUG-01).]

## Proses pengerjaan

Project ini saya kerjakan dengan bantuan AI (Claude) sebagai pendamping belajar. [Tulis dengan jujur dan spesifik: bagian apa yang dibantu AI, dan apa yang kamu kerjakan sendiri, misalnya menjalankan dan memverifikasi seluruh test, menyesuaikan selector, menemukan dan mereproduksi bug secara manual, serta menulis keputusan teknis.]

## Pengembangan berikutnya

- Pengujian aksesibilitas
- Visual regression
- Data-driven test untuk form registrasi