# Panduan Operasi

Dokumen ini mencatat perilaku yang dapat dibaca dari source repository. Ini bukan bukti bahwa deployment production telah dilakukan atau diuji.

## 1. Prasyarat dan konfigurasi

- Node.js 20 atau lebih baru (sesuai package.json).
- npm.
- API key Google AI Studio untuk mengaktifkan chat.
- Model ID yang tersedia untuk project dan API key tersebut.

Salin .env.example menjadi .env, lalu atur:

| Variable | Default | Fungsi |
|---|---|---|
| GEMINI_API_KEY | kosong | Kredensial backend; tanpa nilai, route chat mengembalikan 503. |
| GEMINI_MODEL | gemini-3.5-flash dari fallback kode | Model yang dikirim ke ai.models.generateContent. Pilih ID yang tersedia; jangan menganggap fallback selalu aktif di provider. |
| PORT | 3000 | Port HTTP. Nilai tidak valid/0 akan jatuh ke fallback 3000 karena ekspresi Number(...) || 3000. |

Jangan menyimpan .env dalam Git, artifact publik, screenshot, atau dokumentasi yang dibagikan.

## 2. Menjalankan

    npm install
    npm run dev

Development server menggunakan Node watch mode. Untuk menjalankan tanpa watch:

    npm start

Aplikasi menyajikan public/ dari Express dan menyediakan API pada origin yang sama.

## 3. Endpoint dan validasi

### Health

GET /api/health mengembalikan:
- status: "ok";
- nama aplikasi;
- model ID aktif;
- apiKeyConfigured sebagai boolean.

Status ok hanya membuktikan handler health dapat merespons. Status itu tidak melakukan request ke Gemini dan tidak membuktikan API key valid atau kuota tersedia. Hindari mengekspos informasi konfigurasi ini tanpa kebutuhan.

### Chat

POST /api/chat menerima JSON { "conversation": [...] }. Setiap elemen harus memiliki role (user atau model) dan text.

Batas source saat ini:
- 1–30 pesan;
- 1–8.000 karakter per text;
- pesan pertama user;
- role harus bergantian;
- pesan terakhir user;
- Express JSON parser limit 1 MB.

Keluaran sukses berbentuk { "result": "..." }. UI menampilkan balasan sebagai teks biasa menggunakan textContent, bukan HTML.

### Respons error yang ditangani

| HTTP | Kondisi source |
|---:|---|
| 400 | Body percakapan kosong/tidak valid, role/urutan salah, atau text terlalu panjang. |
| 503 | Gemini API key belum dikonfigurasi ketika chat dipanggil. |
| 429 | Provider mengembalikan status 429. |
| 502 | Provider menolak autentikasi/request atau terjadi kegagalan provider lain yang ditangani backend. |

Parser JSON yang gagal ditangani sebagai HTTP 400. Perilaku error body-parser lain harus diuji sebelum dijadikan kontrak eksternal.

## 4. Data flow dan privasi

1. Browser membangun array percakapan dalam memori JavaScript.
2. Browser mengirim array tersebut ke POST /api/chat.
3. Backend memvalidasi format dan meneruskan konten ke Gemini generateContent.
4. Backend mengembalikan teks hasil ke browser.
5. Tidak ada database atau persistensi riwayat chat di backend pada source saat ini.

Preferensi tema disimpan di browser menggunakan localStorage key auditmate-theme. Riwayat chat hilang ketika halaman/sesi browser di-reset.

Percakapan meninggalkan browser dan diproses oleh layanan Gemini. Jangan menguji dengan informasi rahasia klien atau data audit nyata. Repository tidak menetapkan kebijakan retensi penyedia AI.

Label visual “Sesi privat” bukan jaminan pemrosesan lokal, enkripsi end-to-end, atau kerahasiaan terhadap penyedia AI. Dokumentasi UI perlu dibaca bersama alur data ini.

## 5. Batas deployment yang harus diselesaikan

**Jangan deploy sebagai layanan publik sebelum semua kontrol berikut dirancang, diterapkan, dan diuji.** Source saat ini menunjukkan:

- cors() dipakai tanpa allowlist origin; konfigurasi default middleware CORS bersifat permisif.
- app.listen(PORT) tidak menentukan host binding secara eksplisit. Jangan mengasumsikan proses hanya dapat dijangkau dari loopback.
- Tidak ada autentikasi/otorisasi pada /api/chat.
- Tidak ada rate limit, quota per pengguna/IP, atau perlindungan biaya di repository.
- Tidak ada kebijakan request timeout, concurrency limit, atau retry policy aplikasi yang terdokumentasi.
- Health endpoint memberi informasi model dan status konfigurasi key.

Sebelum deployment:
1. tentukan apakah aplikasi local-only, internal, atau public;
2. batasi host/interface sesuai target;
3. terapkan authentication/authorization sesuai pengguna;
4. konfigurasi CORS dengan allowlist origin yang tepat (atau nonaktifkan CORS bila same-origin saja);
5. pasang rate limiting, request/concurrency limits, dan kontrol biaya;
6. gunakan HTTPS di reverse proxy/platform;
7. simpan secret pada secret manager platform, bukan image/build artifact;
8. batasi dan redaksi log; jangan log prompt, API key, atau data audit;
9. uji health/readiness, shutdown, timeout, quota, serta error provider;
10. review kebijakan privasi, retensi, dan persetujuan pemrosesan data dengan penyedia AI.

Tidak satu pun langkah di atas boleh dianggap selesai hanya karena dokumentasi ini ada.

## 6. Smoke test

Import postman/AuditMate-ID-Backend.postman_collection.json:
- Health Check;
- Chat - Single Message;
- Chat - Invalid Body.

Pemeriksaan sintaks:

    node --check index.js
    node --check public/script.js

Ini bukan automated test suite. Repository belum mempunyai npm test, integration test runner, atau GitHub Actions workflow pada baseline yang direview.

## 7. Troubleshooting

- **Chat HTTP 503:** pastikan GEMINI_API_KEY ada di .env, lalu restart server.
- **HTTP 429:** periksa kuota/rate limit provider dan jangan membuat retry loop agresif.
- **HTTP 502:** periksa model ID, akses API key, status provider, serta log server yang sudah disanitasi.
- **Browser tidak dapat terhubung:** pastikan server aktif, port sesuai, dan browser mengakses origin yang sama.
- **Response tidak valid:** periksa bentuk JSON dan struktur conversation sesuai kontrak.

Jangan menyalin API key atau data percakapan ke issue saat meminta bantuan.
