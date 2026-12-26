## BUG-01: API mengembalikan HTTP 200 untuk metode yang tidak didukung
- Severity: Low
- Environment: Playwright APIRequestContext, automationexercise.com, 5 Des 2026
- Langkah reproduksi:
  1. Kirim POST ke /api/productsList
  2. Periksa HTTP status dan isi body respons
- Hasil diharapkan: HTTP status 405 (Method Not Allowed)
- Hasil aktual: HTTP status 200, dengan body {"responseCode": 405, "message": "This request method is not supported."}
- Catatan tambahan: header `allow` mencantumkan POST (OPTIONS, PUT, DELETE, GET, POST), bertentangan dengan pesan "method is not supported". Header `Content-Type` bernilai `text/html`, padahal body berupa JSON.
- Dampak: klien yang hanya memeriksa HTTP status menganggap request berhasil; error baru terdeteksi kalau body ikut dibaca
- Bukti: docs/evidence/bug-01.png