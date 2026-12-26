const N = (text) => ({ speaker: 'Narator', role: 'narrator', text })
const Putri = (text) => ({ speaker: 'Putri Sekar', role: 'princess', text })
const Peri = (text, choices) => ({ speaker: 'Peri Lila', role: 'fairy', text, ...(choices && { choices }) })
const Warga = (speaker, text) => ({ speaker, role: 'villager', text })
const Monster = (speaker, text) => ({ speaker, role: 'monster', text })
const Raja = (text) => ({ speaker: 'Raja Geometri', role: 'boss', text })

export const LEVEL_STORIES = {
    // Wilayah 1: Kubus (6 baris, <= 20 kata/baris)
    1: [
        N('Kotak pensilmu berpendar biru, lalu membawamu ke gerbang batu di ujung barat Pulau Jawa.'),
        Peri('Halo! Aku Peri Lila. Sejak monster datang, warga desa lupa cara mengukur bentuk benda.'),
        Putri('Aku Putri Sekar. Slime Kubik di depan gerbang hanya mau mundur jika kita mengenal bentuknya.'),
        Monster('Slime Kubik', 'Blup! Dulu anak-anak suka menghitung sisiku. Buktikan kalian kenal kubus, baru gerbang kubuka!'),
        Peri('Tenang, aku di sampingmu. Ayo mulai dengan membantu masalah kotak kado Bu Ratna.'),
        Warga('Bu Ratna', 'Kertas kadoku selalu kurang membungkus kubus rusuk 10 cm ini. Kira-kira butuh kertas minimal berapa?'),
    ],
    // Wilayah 2: Balok (6 baris, <= 20 kata/baris)
    2: [
        N('Gerbang Banten terbuka. Kalian tiba di gang sempit Jakarta saat warga mengantre membawa ember kosong.'),
        Warga('Dika', 'Kak, air di bak harus dibagi rata, tapi kami tidak tahu isinya berapa liter.'),
        Monster('Golem Kotak', 'GRUDUK! Kalian sering memboroskan air. Panjang, lebar, dan tinggiku berbeda. Hitung dulu isiku!'),
        Putri('Rupanya satu ember air sangat berharga di sini. Ayo kita bantu Dika menghitungnya.'),
        Peri('Siap bantu? Menurutmu, siapa yang perlu mulai menghemat air?', [
            { label: 'Semua warga', reply: 'Gotong royong memang penting. Kebiasaan kecil apa yang bisa dimulai tiap rumah?' },
            { label: 'Diriku dulu', reply: 'Berani sekali! Coba ingat kapan terakhir kamu membiarkan keran terbuka terlalu lama.' },
        ]),
        Warga('Dika', 'Bak kami berukuran 80 cm × 50 cm × 60 cm. Kira-kira muat berapa liter air?'),
    ],
    // Wilayah 3: Prisma Segitiga (6 baris, <= 20 kata/baris)
    3: [
        N('Kabut dingin turun di pegunungan Jawa Barat. Tenda pengungsian warga hilang terbawa angin kencang.'),
        Warga('Pak Asep', 'Kain kami tinggal segulung. Kami perlu tenda segitiga yang lega tanpa membuang kain.'),
        Monster('Penjaga Prisma', 'Hoo... banyak yang tertipu alasku karena aku sering rebahan. Kenali dulu bentukku!'),
        Putri('Kalau salah potong, kain tidak bisa disambung lagi. Kita hanya punya satu kesempatan.'),
        Peri('Dua ujung tenda itu segitiga kongruen. Menurutmu, apakah keduanya alas dan tutup?', [
            { label: 'Alas dan tutup', reply: 'Benar arahnya! Ayo buktikan: keduanya sama bentuk, sama besar, dan sejajar.' },
            { label: 'Sisi tegak', reply: 'Coba putar tendanya nanti. Sisi tegak prisma biasanya berbentuk persegi panjang.' },
        ]),
        Warga('Pak Asep', 'Menurutmu, bagian tenda mana saja yang perlu ditutup kain dari segulung ini?'),
    ],
    // Wilayah 4: Limas Segitiga (6 baris, <= 20 kata/baris)
    4: [
        N('Malam di desa Jawa Tengah terasa gelap. Lampion panen belum terpasang di sepanjang jalan.'),
        Warga('Mbah Darmi', 'Tangan Mbah gemetar. Mbah lupa cara menyusun rangka kawat lampion limas segitiga.'),
        Monster('Roh Piramid Tiga', 'Wuuu... kalian cuma kagum pada cahayanya, bukan rangka yang menahannya!'),
        Putri('Kami akan mempelajarinya, Roh. Jangan ambil pekerjaan yang sangat dicintai Mbah Darmi.'),
        Peri('Kawat Mbah terbatas. Menurutmu, langkah pertama apa sebelum kita memotong kawat?', [
            { label: 'Amati rangka', reply: 'Bagus! Hitung rusuk alas dulu, lalu rusuk yang naik ke puncak.' },
            { label: 'Langsung potong', reply: 'Semangatmu hebat, tapi kawat terbatas. Kita perlu menghitung rusuknya dulu.' },
        ]),
        Warga('Mbah Darmi', 'Untuk satu rangka lampion limas segitiga, kira-kira butuh berapa batang rusuk kawat?'),
    ],
    // Wilayah 5: Limas Segiempat (6 baris, <= 20 kata/baris)
    5: [
        N('Angin kencang menyapu Jawa Timur. Separuh atap balai desa berbentuk limas persegi hilang.'),
        Warga('Bu Lurah', 'Kas desa terbatas. Jika genteng berlebih, dana buku anak-anak bisa terpakai.'),
        Putri('Aku ingin mengirim genteng sebanyak-banyaknya, tapi Lila bilang cukup itu lebih bijak.'),
        Monster('Titan Limas', 'HAHA! Banyak yang keliru mengira tinggiku sama dengan tinggi sisi miringku!'),
        Peri('Dengar petunjuknya? Menurutmu, apakah sebanyak-banyaknya sama dengan secukupnya?', [
            { label: 'Sama saja', reply: 'Coba pikirkan, ke mana perginya sisa genteng dan uang kas jika berlebihan?' },
            { label: 'Berbeda', reply: 'Tepat! Maka kita harus tahu bagian atap mana saja yang perlu genteng.' },
        ]),
        Warga('Bu Lurah', 'Pada atap balai desa berbentuk limas persegi, bagian mana saja yang dipasangi genteng?'),
    ],
    // Wilayah 6: Boss Evaluasi (6 baris, <= 20 kata/baris)
    6: [
        N('Langit Yogyakarta berwarna jingga saat kalian tiba di singgasana. Meteran Dika masih di sakumu.'),
        Raja('Inikah penjelajah yang meluluhkan para penjagaku? Untuk apa manusia mengingat bentuk dan angka?'),
        Peri('Jawablah jujur. Setelah semua yang kamu lihat, apa guna belajar bangun ruang?', [
            { label: 'Agar nilai bagus', reply: 'Jujur sekali! Ingat Bu Ratna dan Dika—banyak juga manfaatnya di luar nilai.' },
            { label: 'Menolong sesama', reply: 'Kamu sudah membuktikannya! Di rumahmu sendiri, berhitung juga sering membantu.' },
        ]),
        Raja('Aku lelah hanya dihafal saat ujian lalu dilupakan. Ternyata kalian melihatku di sekitar.'),
        Putri('Kami bertemu kado, bak air, tenda, lampion, dan atap. Semuanya nyata, bukan sekadar rumus.'),
        Raja('Kalau begitu, buktikan pemahamanmu! Tidak perlu cepat, yang penting teliti dan paham masalahnya.'),
    ],
}