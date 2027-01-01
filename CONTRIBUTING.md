# Panduan Kontribusi

Terima kasih telah membantu mengembangkan AuditMate ID. Repository ini adalah prototipe edukasi akuntansi dan audit; perubahan harus menjaga batas tersebut dan tidak mengklaim validasi profesional yang belum dilakukan.

## Sebelum mulai

1. Baca README.md dan docs/OPERATIONS.md.
2. Periksa issue dan pull request terbuka agar pekerjaan tidak duplikat.
3. Untuk perubahan besar, buka issue diskusi terlebih dahulu.
4. Jangan mulai mengubah perilaku aplikasi melalui PR dokumentasi.

## Lingkup perubahan

- docs/*, README.md, CONTRIBUTING.md, dan SECURITY.md: dokumentasi.
- public/*: antarmuka browser.
- index.js dan package.json: backend, konfigurasi, dan dependency.
- .github/*: template dan administrasi repository.

Satu pull request sebaiknya mempunyai satu tujuan yang jelas. Pisahkan perubahan dokumentasi, behavior aplikasi, dependency, dan pengaturan deployment bila dapat direview secara independen.

## Aturan wajib

- Jangan commit .env, API key, token, kredensial, data klien, working papers, atau data pribadi.
- Jangan menaruh API key Gemini di public/ atau mengirimkannya dari browser.
- Jangan menambahkan dependency tanpa alasan, versi yang ditinjau, dan pemeriksaan lisensi/keamanan.
- Jangan mengeklaim automated test, CI, deployment, atau fitur UI telah tersedia bila belum ada implementasinya.
- Perubahan kontrak API harus memperbarui dokumentasi dan Postman collection.
- Perubahan penggunaan data harus memperbarui penjelasan privasi dan operasi.
- Jangan menyatakan output chatbot sebagai opini audit resmi atau nasihat hukum/perpajakan.

## Pemeriksaan sebelum pull request

Jalankan sekurang-kurangnya:

    node --check index.js
    node --check public/script.js

Untuk perubahan backend atau integrasi, jalankan aplikasi dengan konfigurasi lokal dan uji tiga request pada Postman collection:

1. Health Check.
2. Chat - Single Message.
3. Chat - Invalid Body.

Catat pemeriksaan yang benar-benar dijalankan. Jika tidak dapat menjalankan uji Gemini karena tidak memiliki API key/kuota, tulis sebagai belum diuji; jangan mengarang hasil.

## Pull request

Gunakan template pull request repository. Sertakan:
- masalah atau tujuan;
- daftar file/komponen yang berubah;
- dampak terhadap API, data, dependency, dan konfigurasi;
- perintah uji serta hasil sebenarnya;
- risiko dan pekerjaan lanjutan.

Pull request tidak otomatis berarti perubahan sudah disetujui atau aman untuk production. Pemilik repository menentukan review dan merge.

## Dependency dan versi

Saat menambah atau memperbarui dependency:
- evaluasi kompatibilitas Node.js;
- periksa advisory keamanan dan lisensi;
- simpan lockfile dependency setelah mekanismenya ditetapkan;
- hindari upgrade major yang tidak disertai test.

Saat dokumen ini ditulis, repository menetapkan Node.js >=20, belum mempunyai automated test suite, dan belum mempunyai lockfile ter-track. Kondisi tersebut harus ditinjau ulang sebelum menjadikan build reproducible sebagai gate.

## Pelaporan keamanan

Jangan membuka issue publik untuk kerentanan yang belum diperbaiki. Ikuti SECURITY.md.
