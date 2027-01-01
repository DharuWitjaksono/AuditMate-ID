# Kebijakan Keamanan

## Status dan ruang lingkup

AuditMate ID adalah prototipe edukasi. Repository saat ini belum mendokumentasikan release support window, SLA, atau proses security patch formal. Jangan menganggap endpoint publik siap menerima traffic yang tidak tepercaya.

Komponen yang termasuk ruang lingkup laporan:
- backend Express dan endpoint API;
- pengelolaan API key dan konfigurasi Gemini;
- frontend yang berinteraksi dengan backend;
- dependency yang digunakan repository.

## Cara melaporkan kerentanan

**Jangan** mempublikasikan API key, token, data pribadi, working papers, payload rahasia, atau detail eksploit pada issue/PR publik.

Gunakan fitur **Report a vulnerability / Private vulnerability reporting** pada halaman Security repository apabila tersedia. Jika fitur tersebut tidak tersedia, hubungi pemilik repository secara privat melalui profil GitHub [@DharuWitjaksono](https://github.com/DharuWitjaksono) dan minta kanal pelaporan yang aman. Jangan mengirim secret atau bukti yang memuat data pihak ketiga melalui issue publik.

Sertakan informasi minimum yang aman:
- komponen dan versi/commit yang terdampak;
- prasyarat dan dampak;
- langkah reproduksi yang tidak mengakses data pihak ketiga;
- mitigasi sementara, bila diketahui.

Tidak ada tenggat respons atau jaminan penerbitan patch yang ditetapkan dalam kebijakan ini.

## Batasan keamanan yang diketahui

Pada baseline yang diperiksa:
- endpoint chat belum memiliki autentikasi aplikasi;
- tidak ada rate limiting atau quota per pengguna di kode repository;
- middleware CORS dipanggil dengan konfigurasi default;
- server tidak menetapkan host binding secara eksplisit pada app.listen(PORT);
- /api/health mengungkap nama model dan boolean apakah API key telah dikonfigurasi;
- dependency belum dikunci melalui lockfile yang ter-track;
- belum ada automated security test atau CI workflow di repository.

Karena itu, jangan menempatkan aplikasi pada jaringan publik sebelum kontrol akses, pembatasan penggunaan, konfigurasi CORS, host binding, logging, dan deployment secret ditinjau dan diuji. CORS bukan pengganti autentikasi.

## Jika secret terpapar

1. Cabut/rotasi API key atau token melalui penyedia terkait.
2. Periksa penggunaan/biaya dan audit log penyedia.
3. Hapus secret dari konfigurasi aktif dan cegah pengunggahan ulang.
4. Jangan menganggap menghapus file dari commit terbaru menghapus secret dari seluruh riwayat Git.

## Penggunaan data

Jangan kirim data audit klien, informasi identitas, laporan keuangan rahasia, kredensial, atau working papers ke chatbot tanpa otorisasi dan penilaian privasi/kontrak yang sesuai. Prompt dan percakapan diteruskan ke Gemini; kebijakan ini tidak membuat jaminan retensi atau pemrosesan dari penyedia AI.
