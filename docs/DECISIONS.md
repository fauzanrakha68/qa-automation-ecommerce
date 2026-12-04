## Keputusan 1: Playwright dibanding Cypress/Selenium
- Alasan: auto-waiting, multi-browser, web dan API dalam satu tool, trace viewer
- Trade-off: ekosistem lebih baru dibanding Selenium
- Alternatif yang dipertimbangkan: Cypress (terbatas lintas tab/browser)

## Keputusan 2: Project "api" dipisah dari project browser
- Alasan: test API tidak butuh browser, jadi tidak perlu dijalankan ulang per browser; lebih cepat dan hasilnya tidak ganda
- Trade-off: config sedikit lebih panjang

## Keputusan 3: Assertion API berbasis bentuk data
- Alasan: data produk di situs publik bisa berubah; mengecek tipe dan struktur lebih stabil dibanding nilai persis
- Trade-off: tidak menangkap kesalahan pada isi data yang bentuknya tetap benar

## Keputusan 4: Setup data lewat API, UI hanya untuk yang diuji
- Alasan: membuat akun lewat form di setiap test lambat dan rapuh; fixture API lebih cepat dan terisolasi
- Trade-off: ada ketergantungan pada API situs; kalau API berubah, fixture ikut diperbaiki

## Keputusan 5: Data test dibuat dinamis (factory)
- Alasan: email unik per test mencegah bentrok antar test paralel; tidak ada nilai tetap yang bisa kedaluwarsa
- Trade-off: data sulit ditebak saat debugging, jadi nama dan email dicetak di laporan saat gagal

## Keputusan 6: testIdAttribute = data-qa
- Alasan: situs sudah menyediakan atribut khusus test, lebih stabil daripada CSS class
- Trade-off: bergantung pada tim aplikasi tetap mempertahankan atribut tersebut