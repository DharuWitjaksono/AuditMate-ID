# Administrasi Repository

Dokumen ini memisahkan **status yang berhasil diamati** dari **pengaturan yang belum dapat diverifikasi**. Snapshot bersifat historis dan harus diperbarui sebelum keputusan administrasi baru.

## 1. Snapshot repository

Diverifikasi pada **1 Januari 2027** melalui GitHub:

| Item | Status observasi |
|---|---|
| Repository | DharuWitjaksono/AuditMate-ID |
| Visibility | Public |
| Default branch | main |
| Main HEAD | 98fd9c0c9c5be70e231c9fa9d063e38c26781682 |
| Branch yang terlihat | main saja |
| Open pull request | 0 |
| Open issue | 0 |
| GitHub Actions workflow | Belum ada file workflow pada tree baseline |
| Automated test suite | Belum ada |
| Dependency lockfile ter-track | Belum ada |
| License file / metadata lisensi | Belum ada |

Snapshot ini bukan sumber status permanen. Query GitHub kembali sebelum membuat branch, PR, release, atau mengubah setting.

## 2. Status administrasi

| Area | Status | Tindakan |
|---|---|---|
| README dan setup dasar | Ada; diperluas lewat dokumentasi | Jaga agar perintah dan konfigurasi cocok dengan source. |
| Contribution guidance | Ditambahkan dalam PR ini | Review saat proses kontribusi berubah. |
| Security disclosure policy | Ditambahkan dalam PR ini | Konfirmasi kanal pelaporan privat dan aktifkan fitur GitHub bila tersedia. |
| Operations/deployment notes | Ditambahkan dalam PR ini | Perbarui setiap ada perubahan runtime, API, atau data flow. |
| PR template | Ditambahkan dalam PR ini | Gunakan pada PR berikutnya. |
| Bug/feature issue forms | Ditambahkan dalam PR ini | Pastikan label/assignee tidak diwajibkan sebelum tersedia. |
| Branch protection | **Belum terverifikasi** | GitHub API integration tidak memberi akses untuk membaca endpoint protection (403). Periksa manual di Settings → Branches. |
| Actions permissions | Belum terverifikasi | Set workflow token default ke read-only setelah workflow dibuat. |
| Dependabot/security alerts | Belum terverifikasi | Periksa tab Security dan Settings → Code security. |
| Secret scanning/push protection | Belum terverifikasi | Aktifkan bila tersedia dan sesuai entitlement repo. |
| Private vulnerability reporting | Belum terverifikasi | Aktifkan agar laporan kerentanan masuk kanal privat. |
| Topics | Belum dikonfigurasi/teramati pada snapshot | Pertimbangkan accounting, auditing, education, chatbot, nodejs, gemini-api. |
| License | Tidak ada | Pemilik harus memilih lisensi secara sadar; jangan menambahkan lisensi default tanpa persetujuan. |
| Releases/tags | Belum diverifikasi | Tetapkan kebijakan versi setelah ada release yang benar-benar siap. |

## 3. Checklist manual GitHub Settings

### Branch main

Setelah automated CI tersedia:
- cegah force-push dan penghapusan branch;
- minta perubahan masuk melalui pull request;
- wajibkan status check yang benar-benar ada dan stabil;
- aktifkan conversation resolution sebelum merge;
- jangan mewajibkan approval yang tidak mungkin dipenuhi pada pola maintainer tunggal; pilih aturan review yang realistis.

**Jangan menambahkan required status check sebelum workflow dan nama job stabil.** Ini dapat membuat PR tidak dapat di-merge.

### Actions

- Gunakan workflow token default read-only.
- Berikan permission minimum per job.
- Pin third-party action ke full commit SHA untuk workflow yang sensitif.
- Jangan menaruh API key Gemini dalam repository variable/secret bila job tidak memerlukannya.
- Hindari menjalankan workflow dengan secret pada kode PR dari fork yang tidak dipercaya.

### Dependency dan secret security

- Aktifkan dependency graph dan Dependabot alerts bila tersedia.
- Aktifkan secret scanning/push protection bila tersedia.
- Tinjau dependency update sebelum merge; jangan mengaktifkan auto-merge tanpa pengujian yang sesuai.
- API key Gemini aplikasi harus disimpan pada environment backend deployment, bukan GitHub source atau frontend.

### Vulnerability reporting

- Aktifkan private vulnerability reporting pada Security settings bila tersedia.
- Jangan meminta pelapor membuka issue publik untuk bug keamanan.
- Tinjau SECURITY.md saat kanal pelaporan berubah.

### Metadata, license, dan release

- Pertahankan deskripsi repo yang akurat.
- Tambahkan topics yang relevan setelah dikonfirmasi.
- Jangan menambahkan LICENSE tanpa keputusan eksplisit pemilik.
- Buat GitHub Release hanya setelah perubahan diberi versi dan catatan rilis faktual.
- Jangan menandai prototipe sebagai production-ready hanya karena release/tag dibuat.

## 4. Administrasi source dan dependency

Baseline package:
- Node.js engine: >=20;
- dependencies: @google/genai, cors, dotenv, express;
- belum ada script test;
- .gitignore mengabaikan package-lock.json.

Prioritas administrasi:
1. Putuskan kebijakan Node LTS yang didukung.
2. Buat dan track package-lock.json; hapus pola ignore lockfile hanya setelah lockfile dihasilkan dan diverifikasi.
3. Tambahkan test suite dan workflow CI sebagai perubahan terpisah dari administrasi dokumentasi ini.
4. Aktifkan dependency/security automation setelah workflow dan lockfile siap.
5. Catat versi dependency dan hasil pengujian pada PR.

## 5. Batas tindakan pada pekerjaan dokumentasi ini

Perubahan di PR dokumentasi tidak mengubah GitHub Settings, branch protection, secret scanning, vulnerability reporting, dependency graph, topics, license, atau konfigurasi deployment. Semua area tersebut tetap memerlukan pemeriksaan atau tindakan manual di akun pemilik repository.

Tidak ada klaim bahwa deployment, test suite, CI, atau kontrol keamanan produksi telah dibuat oleh dokumen ini.
