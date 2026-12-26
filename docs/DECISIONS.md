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
- Trade-off: data sulit ditebak saat debugging, jadi email akun uji dicatat sebagai anotasi di laporan Playwright

## Keputusan 5: Data test dibuat dinamis (factory)
- Alasan: email unik per test mencegah bentrok antar test paralel; tidak ada nilai tetap yang bisa kedaluwarsa
- Trade-off: data sulit ditebak saat debugging, jadi nama dan email dicetak di laporan saat gagal

## Keputusan 6: testIdAttribute = data-qa
- Alasan: situs sudah menyediakan atribut khusus test, lebih stabil daripada CSS class
- Trade-off: bergantung pada tim aplikasi tetap mempertahankan atribut tersebut

## Keputusan 7: Batasi konkurensi dan tambah retry karena situs membatasi beban
- Masalah: pada run --repeat-each=3, 4 dari 60 eksekusi gagal (6,7%), tersebar di Chromium dan Firefox
- Penyebab: trace dan screenshot dari keempat kegagalan menampilkan halaman "This website is under heavy load (queue full)" dari situs; tidak ada kegagalan yang berasal dari selector, assertion, atau fitur
- Keputusan: worker dibatasi (2 lokal, 1 di CI), retry ditambah (1 lokal, 2 di CI), actionTimeout 10 detik
- Hasil: run ulang --repeat-each=3 dengan 2 worker lulus 60 dari 60 tanpa retry terpakai (sebelumnya 56 dari 60 dengan 6 worker); waktu total naik dari 2,1 menit menjadi 3,0 menit
- Trade-off: eksekusi lebih lama; retry bisa menutupi masalah nyata, jadi test yang lulus setelah retry tetap dilaporkan sebagai flaky
- Bukti: docs/evidence/site-overload.png
- Kejadian lanjutan (26 Des 2026): checkout Firefox gagal sekali di halaman /payment karena situs overload, lalu lulus saat retry. Bukti: docs/evidence/payment-overload.png