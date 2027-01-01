# AuditMate ID

Chatbot edukasi akuntansi dan audit berbasis **Node.js, Express, dan Google Gemini API**. Frontend disajikan oleh Express dari direktori **public/**.

> **Status proyek:** prototipe edukasi. Repository belum menyertakan autentikasi, rate limiting, database, automated test suite, atau CI workflow. Jangan menganggap konfigurasi saat ini siap untuk deployment publik.

## Fitur yang tersedia

- Chat Bahasa Indonesia untuk belajar konsep akuntansi dan audit.
- Prompt awal dan topik contoh.
- Tema terang/gelap.
- Backend POST /api/chat yang meneruskan riwayat percakapan ke Gemini.
- Pemeriksaan konfigurasi backend melalui GET /api/health.
- Postman collection untuk smoke test endpoint lokal.

Menu Panduan Audit dan Checklist pada UI saat ini belum menjadi modul terpisah. Pengguna dapat meminta penjelasan atau contoh checklist melalui chat.

## Persyaratan

- Node.js **20 atau lebih baru**.
- npm.
- Google AI Studio API key dengan akses ke model Gemini yang dipilih.

## Menjalankan secara lokal

    git clone https://github.com/DharuWitjaksono/AuditMate-ID.git
    cd AuditMate-ID
    npm install
    cp .env.example .env

Edit file .env:

    GEMINI_API_KEY=isi_dengan_api_key_anda
    # Opsional: isi dengan model ID yang tersedia untuk project Google AI Studio anda.
    # Jika tidak diisi, index.js saat ini menggunakan fallback gemini-3.5-flash.
    # GEMINI_MODEL=
    PORT=3000

Jangan pernah memasukkan API key asli ke Git, issue, pull request, Postman collection yang dibagikan, atau kode frontend.

Jalankan development server:

    npm run dev

Buka http://localhost:3000.

Untuk mode start biasa:

    npm start

## Konfigurasi

| Variabel | Wajib | Default / perilaku | Keterangan |
|---|---:|---|---|
| GEMINI_API_KEY | Ya untuk chat | Tidak ada | Dibaca hanya oleh backend. Tanpa key, POST /api/chat mengembalikan HTTP 503. |
| GEMINI_MODEL | Tidak | gemini-3.5-flash pada kode saat ini | Isi dengan model ID yang benar-benar tersedia pada project/API key Anda. Ketersediaan model dapat berubah. |
| PORT | Tidak | 3000 | Port HTTP server. |

Nilai contoh pada .env.example sengaja tidak menetapkan model agar pemilik instalasi memilih model yang tersedia. Jangan menyimpulkan bahwa model fallback selalu tersedia pada semua project atau wilayah.

## API lokal

### GET /api/health

Response saat server hidup:

    {
      "status": "ok",
      "app": "AuditMate ID",
      "model": "model-id",
      "apiKeyConfigured": true
    }

Endpoint ini hanya menunjukkan status proses dan apakah environment variable API key terisi. Ini **bukan** pemeriksaan konektivitas Gemini, validitas key, kesiapan deployment, atau health check menyeluruh.

### POST /api/chat

Request:

    {
      "conversation": [
        { "role": "user", "text": "Apa perbedaan audit internal dan audit eksternal?" }
      ]
    }

Kontrak validasi yang ada pada backend:

- conversation harus berupa array tidak kosong.
- Maksimal 30 pesan per request.
- Setiap pesan memiliki role bernilai user atau model dan text berupa string tidak kosong.
- Panjang setiap pesan maksimal 8.000 karakter.
- Pesan pertama harus dari user; role berikutnya harus bergantian; pesan terakhir harus dari user.
- JSON request parser dibatasi 1 MB.

Response sukses:

    { "result": "Jawaban edukasi dari AuditMate ID..." }

Error utama yang ditangani aplikasi: HTTP 400 untuk format percakapan tidak valid, HTTP 503 ketika API key belum dikonfigurasi, HTTP 429 ketika provider mengembalikan batas penggunaan, dan HTTP 502 untuk kegagalan provider yang ditangani backend. Batas dan status tersebut adalah perilaku implementasi saat ini, bukan SLA.

## Smoke test manual

Import postman/AuditMate-ID-Backend.postman_collection.json ke Postman, lalu jalankan:

1. **Health Check** — harapkan HTTP 200; nilai apiKeyConfigured harus true untuk penggunaan chat.
2. **Chat - Single Message** — harapkan HTTP 200 dan properti result berupa string.
3. **Chat - Invalid Body** — harapkan HTTP 400.

Pemeriksaan sintaks dasar:

    node --check index.js
    node --check public/script.js

Perintah di atas hanya memeriksa sintaks JavaScript. Ini bukan pengganti integration test, test keamanan, atau pengujian koneksi ke Gemini.

## Struktur repository

    .
    ├── .github/
    │   ├── ISSUE_TEMPLATE/
    │   └── PULL_REQUEST_TEMPLATE.md
    ├── docs/
    │   ├── OPERATIONS.md
    │   └── REPOSITORY_ADMIN.md
    ├── index.js
    ├── package.json
    ├── .env.example
    ├── CONTRIBUTING.md
    ├── SECURITY.md
    ├── postman/
    └── public/
        ├── index.html
        ├── script.js
        └── style.css

## Data dan privasi

- Riwayat chat disimpan di variabel JavaScript selama halaman berjalan; tidak ada database atau penyimpanan riwayat server yang diimplementasikan.
- Setiap request chat dikirim ke backend, lalu diteruskan ke Gemini. Jangan memasukkan data klien, data pribadi, working papers, kredensial, atau informasi audit rahasia.
- Preferensi tema disimpan di browser melalui localStorage dengan key auditmate-theme.
- API key hanya boleh berada di environment backend.

Label UI **“Sesi privat”** tidak berarti percakapan hanya diproses secara lokal atau menjamin kerahasiaan terhadap penyedia AI. Baca panduan operasi sebelum menguji data nyata.

## Keamanan dan kontribusi

- Laporkan kerentanan secara privat sesuai SECURITY.md; jangan mempublikasikan secret atau detail eksploit.
- Baca CONTRIBUTING.md sebelum mengirim perubahan.
- Prosedur deployment dan checklist pengamanan berada di docs/OPERATIONS.md.
- Checklist administrasi GitHub berada di docs/REPOSITORY_ADMIN.md.

## Batas penggunaan

AuditMate ID adalah alat bantu belajar. Jawaban AI dapat keliru, tidak menggantikan standar akuntansi/audit, regulasi yang berlaku, penilaian profesional, maupun opini auditor resmi. Verifikasi rujukan primer, versi standar, dan yurisdiksi sebelum menggunakan materi untuk keputusan profesional.

## Lisensi

Repository saat ini belum memiliki file lisensi. Jangan menganggap source code boleh digunakan ulang, dimodifikasi, atau didistribusikan berdasarkan status repository yang public. Penetapan lisensi memerlukan keputusan eksplisit pemilik repository.
