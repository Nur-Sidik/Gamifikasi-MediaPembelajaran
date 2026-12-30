# GEOVENTURE

**Petualangan Bangun Ruang Sisi Datar**

Media pembelajaran matematika berbasis web untuk murid SMP, menggunakan gamifikasi dengan pendekatan *Realistic Mathematics Education* (RME).

## Daftar Isi

1. [Identitas Penelitian](#1-identitas-penelitian)
2. [Tentang Aplikasi](#2-tentang-aplikasi)
3. [Tujuan Pembelajaran](#3-tujuan-pembelajaran)
4. [Fitur](#4-fitur)
5. [Peta Wilayah dan Materi](#5-peta-wilayah-dan-materi)
6. [Alur Permainan](#6-alur-permainan)
7. [Aturan Permainan](#7-aturan-permainan)
8. [Teknologi](#8-teknologi)
9. [Instalasi dan Menjalankan](#9-instalasi-dan-menjalankan)
10. [Struktur Repositori](#10-struktur-repositori)
11. [Arsitektur dan Penyimpanan Data](#11-arsitektur-dan-penyimpanan-data)
12. [Panduan Pengembangan](#12-panduan-pengembangan)
13. [Keterbatasan](#13-keterbatasan)
14. [Referensi, Atribusi, dan Lisensi](#14-referensi-atribusi-dan-lisensi)

## 1. Identitas Penelitian

| Keterangan | Isi |
|---|---|
| Judul | Pengembangan Media Pembelajaran Berbasis Gamifikasi dengan Pendekatan *Realistic Mathematics Education* (RME) untuk Meningkatkan Pemahaman Konsep dan Ketertarikan Belajar Matematika Murid SMP pada Materi Bangun Ruang |
| Peneliti | Latifa Cahya Nindarta (NIM 23030130088) |
| Program Studi | Pendidikan Matematika |
| Institusi | FMIPA, Universitas Negeri Yogyakarta |
| Jenis karya | Tugas Akhir Skripsi, 2026 |
| Model pengembangan | ADDIE (*Analysis, Design, Development, Implementation, Evaluation*) |
| Subjek uji | Murid kelas IX SMP Negeri 1 Kebonsari, Kabupaten Madiun |

## 2. Tentang Aplikasi

Pemain berperan sebagai petualang yang menyelamatkan Pulau Jawa. Setiap wilayah mengangkat satu bangun ruang, dimulai dari masalah sehari-hari, dilanjutkan dengan penemuan konsep, lalu diuji melalui pertarungan melawan monster penjaga wilayah.

### Penerapan RME

| Karakteristik RME | Wujud dalam media |
|---|---|
| Penggunaan konteks | Cerita tokoh desa dan masalah nyata (kotak kado, bak mandi, tenda, lampion) |
| Penggunaan model | Diagram SVG, model 3D, jaring-jaring, kubus satuan |
| Kontribusi murid | Tebakan awal, strategi sendiri, refleksi |
| Interaktivitas | Ketuk unsur bangun, pilah contoh, pertarungan soal |
| Keterkaitan | Hubungan antara unsur, luas permukaan, dan volume |

### Indikator yang Diukur

**Pemahaman Konsep (5):** menyatakan ulang konsep; mengklasifikasikan objek; memberi contoh dan bukan contoh; menyajikan berbagai representasi; memecahkan masalah.

**Ketertarikan Belajar (4):** perasaan senang; ketertarikan belajar; perhatian saat belajar; keterlibatan aktif.

## 3. Tujuan Pembelajaran

Setelah menyelesaikan petualangan, murid diharapkan mampu:

1. Menyatakan ulang konsep serta unsur kubus, balok, prisma segitiga, limas segitiga, dan limas segiempat.
2. Mengklasifikasikan bangun ruang sisi datar serta membedakan contoh dan bukan contoh.
3. Menyajikan konsep melalui diagram, model 3D, jaring-jaring, dan kubus satuan untuk menemukan aturan luas permukaan dan volume.
4. Menerapkan luas permukaan dan volume pada masalah nyata.

## 4. Fitur

- Peta Pulau Jawa interaktif dengan kontrol joystick, WASD/panah, atau ketuk.
- Dua pilihan karakter (pria dan wanita).
- Cerita dan percakapan tokoh, termasuk dialog sebelum pertarungan.
- Materi bertahap dengan diagram unsur dan penampil bangun 3D.
- Pertarungan kuis dengan bar HP, batas waktu, petunjuk, dan akses ulang materi.
- Gamifikasi: poin, nyawa, level, lencana, papan peringkat, avatar, tantangan.
- Penyimpanan progres (*checkpoint*) otomatis.
- Efek suara, tombol senyap, dan pilihan suasana waktu.
- Halaman Panduan, Tujuan, Kredit, dan Pengembang.

## 5. Peta Wilayah dan Materi

| No | Wilayah | Judul | Bangun | Penjaga | Luas Permukaan | Volume |
|---|---|---|---|---|---|---|
| 1 | Banten | Gerbang Kubus | Kubus | Slime Kubik | 6 × s² | s³ |
| 2 | DKI Jakarta | Benteng Balok | Balok | Golem Kotak | 2(pl + pt + lt) | p × l × t |
| 3 | Jawa Barat | Lembah Prisma | Prisma segitiga | Penjaga Prisma | 2 × L alas + K alas × t | L alas × t |
| 4 | Jawa Tengah | Puncak Limas Segitiga | Limas segitiga | Roh Piramid Tiga | L alas + jumlah L sisi tegak | ⅓ × L alas × t |
| 5 | Jawa Timur | Kawah Limas Segiempat | Limas segiempat | Titan Limas | L alas + jumlah L sisi tegak | ⅓ × L alas × t |
| 6 | DI Yogyakarta | Tahta Boss Evaluasi | Gabungan | Raja Geometri | Evaluasi akhir | Evaluasi akhir |

## 6. Alur Permainan

```mermaid
flowchart LR
    A[Laman Muka] --> B[Peta Jawa]
    B --> C[Cerita]
    C --> D[Materi 7 Langkah]
    D --> E[Tantangan]
    E --> F[Refleksi]
    F -->|Buka wilayah berikutnya| B
    F -->|Semua wilayah selesai| G[Raja Geometri]
    G --> H[Kode Skor]
```

## 7. Aturan Permainan

- Pemain memiliki 5 nyawa. Jika habis, permainan berakhir dan dapat dilanjutkan dari *checkpoint*.
- Setiap soal pertarungan dibatasi 30 detik.
- Jawaban benar pada percobaan pertama bernilai 10 poin, percobaan kedua 5 poin, selanjutnya 0.
- Menyelesaikan wilayah pertama kali memberi tambahan 15 poin.
- Tahap Materi tidak mengurangi poin maupun nyawa.
- Nama pemain hanya huruf dan angka, maksimal 12 karakter.

### Lencana

| Lencana | Syarat |
|---|---|
| Penakluk Kubus | Selesaikan Wilayah 1 |
| Penjaga Balok | Selesaikan Wilayah 2 |
| Penjelajah Prisma | Selesaikan Wilayah 3 |
| Perajin Lampion | Selesaikan Wilayah 4 |
| Arsitek Atap | Selesaikan Wilayah 5 |
| Penemu Rumus | Selesaikan tahap Temukan Rumus |
| Pantang Menyerah | Benar semua setelah sebelumnya salah |
| Penyelamat Jawa | Selesaikan Evaluasi Akhir |

### Kode Skor

Format: `NAMA.SKOREVALUASI.POIN.JUMLAHLENCANA.CEK`

Kode dimasukkan ke Papan Peringkat. Urutan peringkat: skor evaluasi, poin, jumlah lencana, lalu nama.

## 8. Teknologi

| Komponen | Teknologi |
|---|---|
| Antarmuka | React 19 |
| Alat pembangun | Vite 8 |
| Gaya tampilan | Tailwind CSS 3, PostCSS, Autoprefixer |
| Grafik 3D | Three.js |
| Ikon | Lucide React |
| Huruf | Nunito (`@fontsource/nunito`) |
| Suara | Web Audio API |
| Pemeriksa kode | Oxlint |

## 9. Instalasi dan Menjalankan

**Prasyarat:** Node.js 20.19+ atau 22.12+, npm, dan peramban modern.

```bash
git clone <URL-repositori>
cd <nama-folder>
npm install
npm run dev
```

Buka alamat yang tampil di terminal (umumnya `http://localhost:5173`).

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat versi produksi di folder `dist/` |
| `npm run preview` | Meninjau hasil build |
| `npm run lint` | Memeriksa kode |

Hasil build memakai alamat berkas relatif (`base: './'`), sehingga dapat ditempatkan di subfolder pada layanan hosting statis. Target peramban: Chrome 64, Edge 79, Firefox 67, Safari 12.

## 10. Struktur Repositori

```text
.
├── index.html                  # Halaman induk
├── package.json                # Dependensi dan skrip
├── vite.config.js              # Konfigurasi Vite
├── tailwind.config.js          # Konfigurasi Tailwind
├── postcss.config.js           # Konfigurasi PostCSS
├── .oxlintrc.json              # Aturan pemeriksa kode
├── public/
│   ├── characters/             # Sprite pemain, tokoh, dan monster (.webp)
│   └── maps/                   # Peta dan awan
└── src/
    ├── main.jsx                # Titik masuk aplikasi
    ├── App.jsx                 # Pengatur perpindahan layar
    ├── index.css               # Gaya global
    ├── components/
    │   ├── layout/
    │   │   └── StageFrame.jsx          # Bingkai layar permainan
    │   ├── learn/
    │   │   ├── MateriPanel.jsx         # Panel materi
    │   │   ├── CubeDiscoverPanel.jsx   # Penemuan konsep kubus
    │   │   ├── CubeExplorePanel.jsx    # Eksplorasi kubus
    │   │   ├── CubeElementsDiagram.jsx # Diagram unsur kubus
    │   │   ├── RegionExplorePanel.jsx  # Eksplorasi per wilayah
    │   │   ├── ShapeElementsDiagram.jsx# Diagram unsur bangun lain
    │   │   └── ReflectSummaryCard.jsx  # Rangkuman refleksi
    │   ├── quiz/
    │   │   └── MultiQuestionBoard.jsx  # Papan paket soal
    │   └── ui/
    │       ├── CloudTransition.jsx     # Transisi awan
    │       ├── DialogCharacter.jsx     # Gambar tokoh dialog
    │       ├── HeartBar.jsx            # Indikator nyawa
    │       ├── IndicatorHud.jsx        # Indikator pemahaman konsep
    │       └── VirtualJoystick.jsx     # Joystick layar sentuh
    ├── context/
    │   └── GameContext.jsx     # State global permainan
    ├── data/
    │   ├── levels.jsx          # Data wilayah
    │   ├── story.js            # Naskah cerita
    │   ├── battleDialogs.js    # Dialog pertarungan
    │   ├── questions.js        # Soal dan contoh masalah
    │   ├── indicators.js       # Indikator PK dan KB
    │   ├── badges.js           # Daftar lencana
    │   └── meta.js             # Panduan, tujuan, referensi, kredit
    ├── game/
    │   ├── MapCanvas.jsx       # Peta Pulau Jawa
    │   ├── BattleArena.jsx     # Arena pertarungan
    │   └── ShapeViewer3D.jsx   # Penampil bangun 3D
    ├── pages/
    │   ├── BadgesScreen.jsx
    │   ├── CreditsScreen.jsx
    │   ├── DeveloperScreen.jsx
    │   ├── GuideScreen.jsx
    │   ├── LeaderboardScreen.jsx
    │   └── ObjectivesScreen.jsx
    └── utils/
        ├── storage.js          # Simpan dan muat data
        ├── scoreCode.js        # Pembuat dan pemeriksa Kode Skor
        ├── sfx.js              # Efek suara
        ├── sound.js            # Pengelola suara
        └── fullscreen.js       # Mode layar penuh
```

## 11. Arsitektur dan Penyimpanan Data

Aplikasi berjalan sepenuhnya di peramban tanpa server maupun basis data. Seluruh status permainan dikelola oleh `GameContext`.

| Kunci `localStorage` | Isi |
|---|---|
| `geoventure_state_v2` | Progres, poin, nyawa, lencana, refleksi, *checkpoint* |
| `geoventure_leaderboard_v1` | Papan peringkat |

Jika `localStorage` tidak tersedia, data disimpan sementara di memori dan hilang saat halaman ditutup.

## 12. Panduan Pengembangan

| Kebutuhan | Berkas yang diubah |
|---|---|
| Nama wilayah, monster, rumus, latar arena | `src/data/levels.jsx` |
| Cerita | `src/data/story.js` |
| Dialog pertarungan | `src/data/battleDialogs.js` |
| Soal | `src/data/questions.js` |
| Lencana | `src/data/badges.js` |
| Panduan dan kredit | `src/data/meta.js` |
| Identitas pengembang | `src/pages/DeveloperScreen.jsx` |

Sebelum mengirim perubahan, jalankan `npm run lint` dan `npm run build`, lalu uji pada laptop dan ponsel (posisi lanskap).

## 13. Keterbatasan

- Progres dan papan peringkat hanya tersimpan di perangkat masing-masing.
- Kode Skor memakai *checksum* sederhana di sisi peramban. Fungsinya mencegah salah ketik, bukan pengamanan dari manipulasi, sehingga tidak disarankan menjadi satu-satunya data penelitian.
- Belum tersedia pengujian otomatis.

## 14. Referensi, Atribusi, dan Lisensi

### Referensi Materi

- Buku Teks Utama Matematika SMP/MTs Fase D (Kemendikbudristek).
- Pendekatan Pendidikan Matematika Realistik dan indikator pemahaman konsep matematis.
- Dokumentasi resmi React, Vite, Tailwind CSS, dan Three.js.

### Atribusi Aset

| Aset | Sumber / Lisensi |
|---|---|
| Peta, awan, latar menu, sprite karakter | Dibuat dengan AI generatif |
| Model 3D, jaring-jaring, diagram SVG | Karya orisinal |
| Efek suara | Karya orisinal (Web Audio API) |
| Ikon Lucide | ISC License |
| Font Nunito | SIL Open Font License 1.1 |

### Lisensi Proyek

Repositori ini belum mencantumkan lisensi. Hak cipta berada pada pengembang; penggunaan ulang memerlukan izin.
