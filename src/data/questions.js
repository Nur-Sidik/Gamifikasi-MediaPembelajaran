// `indicator` = indikator pemahaman konsep (untuk kisi-kisi)
const ULANG = 'Menyatakan ulang konsep'
const KLASIFIKASI = 'Mengklasifikasikan objek'
const CONTOH = 'Contoh dan bukan contoh'
const REPRESENTASI = 'Representasi matematis'
const APLIKASI = 'Pemecahan masalah'

export const LEVEL_EXAMPLES = {
    1: {
        story: 'Rani ingin membuat kotak kado tertutup berbentuk kubus dengan rusuk 10 cm. Ia punya karton persegi 25 cm x 25 cm.',
        question: 'Cukupkah kartonnya?',
        steps: [
            'Luas permukaan = 6 x 10 x 10 = 600 cm².',
            'Luas karton = 25 x 25 = 625 cm².',
            'Di karton itu hanya muat 4 persegi utuh berukuran 10 cm, padahal perlu 6.',
        ],
        conclusion: 'Luasnya lebih besar, tetapi kotak tidak bisa dibuat tanpa menyambung potongan kecil. Cek juga bentuk jaring-jaringnya.',
        reflect: 'Ukuran karton seperti apa yang lebih cocok? Jelaskan kepada temanmu.',
    },
    2: {
        story: 'Bak mandi berukuran 80 cm x 50 cm x 60 cm diisi tiga perempatnya. Sekali mandi memakai 30 liter.',
        question: 'Cukup untuk berapa kali mandi?',
        steps: [
            'Volume bak = 80 x 50 x 60 = 240.000 cm³ = 240 liter.',
            'Air di bak = 3/4 x 240 = 180 liter.',
            '180 : 30 = 6.',
        ],
        conclusion: 'Air cukup untuk 6 kali mandi.',
        reflect: 'Apa yang bisa kamu lakukan untuk menghemat air di rumah?',
    },
    3: {
        story: 'Tenda prisma segitiga memiliki lebar 2,4 m, tinggi 1,6 m, sisi miring 2 m, dan panjang 3 m. Lantainya memakai tikar terpisah.',
        question: 'Berapa ruang di dalamnya dan kain yang diperlukan?',
        steps: [
            'Luas segitiga = 1/2 x 2,4 x 1,6 = 1,92 m².',
            'Volume = 1,92 x 3 = 5,76 m³.',
            'Kain = 2 segitiga + 2 sisi miring = 3,84 + 12 = 15,84 m².',
        ],
        conclusion: 'Ruangnya 5,76 m³ dan kainnya 15,84 m², belum termasuk jahitan.',
        reflect: 'Mengapa lantai tidak ikut dihitung?',
    },
    4: {
        story: 'Lampion limas segitiga memiliki semua rusuk 20 cm. Tersedia 5 m kawat untuk 4 rangka.',
        question: 'Cukupkah kawatnya?',
        steps: [
            'Satu limas segitiga punya 6 rusuk.',
            'Satu rangka = 6 x 20 = 120 cm.',
            'Empat rangka = 480 cm, sedangkan 5 m = 500 cm.',
        ],
        conclusion: 'Cukup, tersisa 20 cm.',
        reflect: 'Apakah sisa itu masih cukup jika tiap sambungan perlu kawat tambahan 1 cm? Ada 6 sambungan per rangka.',
    },
    5: {
        story: 'Atap limas beralas persegi 8 m memiliki tinggi segitiga sisi tegak 5 m. Tiap 1 m² perlu 15 genteng, dengan cadangan 5%.',
        question: 'Berapa genteng yang dibeli?',
        steps: [
            'Luas atap = 4 x 1/2 x 8 x 5 = 80 m².',
            'Kebutuhan = 80 x 15 = 1.200 genteng.',
            'Cadangan = 5% x 1.200 = 60 genteng.',
        ],
        conclusion: 'Genteng yang dibeli 1.260 buah.',
        reflect: 'Mengapa alas limas tidak ikut dipasangi genteng?',
    },
}

export const LEVEL_QUESTIONS = {
    1: [
        {
            id: 'k1',
            indicator: CONTOH,
            prompt: 'Dimas berkata, "Kotak tisu punya 6 sisi, 12 rusuk, dan 8 titik sudut, jadi pasti kubus." Tanggapan yang tepat adalah...',
            options: [
                'Benar, jumlah unsurnya sama dengan kubus',
                'Belum tentu, rusuk kubus harus sama panjang',
                'Salah, kubus hanya punya 8 rusuk',
                'Benar, semua kotak adalah kubus',
            ],
            answerIndex: 1,
            hint: 'Balok juga punya jumlah sisi, rusuk, dan titik sudut yang sama. Lalu apa bedanya?',
        },
        {
            id: 'k2',
            indicator: REPRESENTASI,
            prompt: 'Enam persegi sama besar disusun menjadi jaring-jaring. Susunan yang PASTI tidak dapat dilipat menjadi kubus adalah...',
            options: [
                'Empat sebaris, satu di atas dan satu di bawah persegi kedua',
                'Empat sebaris, satu di atas persegi pertama dan satu di bawah persegi terakhir',
                'Keenam persegi berjajar dalam satu baris',
                'Empat sebaris, satu di atas dan satu di bawah persegi pertama',
            ],
            answerIndex: 2,
            hint: 'Bayangkan saat dilipat. Adakah sisi yang bertumpuk sehingga tutup atau alas kosong?',
        },
        {
            id: 'k3',
            indicator: APLIKASI,
            prompt: 'Sinta berpendapat, jika rusuk kotak kubus diubah dari 10 cm menjadi 20 cm, kartonnya cukup 2 kali lipat. Pendapat itu...',
            options: [
                'Benar, karena rusuknya 2 kali',
                'Keliru, kartonnya menjadi 4 kali',
                'Keliru, kartonnya menjadi 8 kali',
                'Keliru, kartonnya tetap sama',
            ],
            answerIndex: 1,
            hint: 'Hitung luas permukaan kedua kotak, lalu bandingkan.',
        },
    ],
    2: [
        {
            id: 'b1',
            indicator: APLIKASI,
            prompt: 'Akuarium berukuran 60 cm x 30 cm x 40 cm diisi sampai 5 cm di bawah bibirnya. Banyak airnya adalah...',
            options: ['72 liter', '63 liter', '6,3 liter', '630 liter'],
            answerIndex: 1,
            hint: 'Berapa tinggi air sebenarnya? Ingat, 1 liter = 1.000 cm³.',
        },
        {
            id: 'b2',
            indicator: KLASIFIKASI,
            prompt: 'Kotak A berukuran 10 x 10 x 10 cm dan kotak B 20 x 10 x 5 cm. Pernyataan yang tepat adalah...',
            options: [
                'Isi sama, karton A lebih sedikit',
                'Isi sama, karton B lebih sedikit',
                'Isi sama, karton keduanya sama',
                'Isi A lebih banyak daripada isi B',
            ],
            answerIndex: 0,
            hint: 'Hitung dua hal untuk tiap kotak: volume dan luas permukaan.',
        },
        {
            id: 'b3',
            indicator: APLIKASI,
            prompt: 'Dinding ruang 8 m x 6 m, tinggi 3 m, akan dicat satu lapis. Luas pintu dan jendela 12 m². Satu kaleng untuk 10 m². Kaleng yang harus dibeli...',
            options: ['7 kaleng', '8 kaleng', '9 kaleng', '15 kaleng'],
            answerIndex: 1,
            hint: 'Lantai dan atap tidak dicat. Bisakah membeli sebagian kaleng?',
        },
    ],
    3: [
        {
            id: 'p1',
            indicator: CONTOH,
            prompt: 'Benda yang paling tepat menjadi contoh prisma segitiga adalah...',
            options: [
                'Atap dengan empat segitiga bertemu di satu puncak',
                'Kaleng susu dengan alas lingkaran',
                'Atap pelana dengan dua ujung segitiga yang sama',
                'Dadu dengan enam sisi persegi',
            ],
            answerIndex: 2,
            hint: 'Cari benda dengan alas dan tutup berbentuk segitiga yang kongruen.',
        },
        {
            id: 'p2',
            indicator: APLIKASI,
            prompt: 'Kemasan prisma segitiga diletakkan rebah. Alas segitiganya 6 cm, tinggi segitiganya 4 cm, dan panjang kemasan 20 cm. Volumenya...',
            options: ['480 cm³', '240 cm³', '120 cm³', '80 cm³'],
            answerIndex: 1,
            hint: 'Tentukan dulu sisi mana yang menjadi alas prisma, lalu cari tinggi prismanya.',
        },
        {
            id: 'p3',
            indicator: ULANG,
            prompt: 'Panjang sebuah tenda prisma segitiga dibuat 2 kali semula, ukuran segitiganya tetap. Yang terjadi adalah...',
            options: [
                'Volume dan luas permukaan sama-sama 2 kali',
                'Volume tetap, luas permukaan 2 kali',
                'Volume 2 kali, luas permukaan kurang dari 2 kali',
                'Volume 4 kali, luas permukaan 2 kali',
            ],
            answerIndex: 2,
            hint: 'Perhatikan bagian mana yang ikut memanjang dan bagian mana yang tetap.',
        },
    ],
    4: [
        {
            id: 'ls1',
            indicator: APLIKASI,
            prompt: 'Semua rusuk rangka limas segitiga panjangnya 15 cm. Dengan kawat 2 m, rangka utuh yang dapat dibuat paling banyak...',
            options: ['2 rangka', '3 rangka', '4 rangka', '13 rangka'],
            answerIndex: 0,
            hint: 'Hitung dulu kawat untuk satu rangka. Samakan satuannya.',
        },
        {
            id: 'ls2',
            indicator: KLASIFIKASI,
            prompt: 'Perbedaan limas segitiga dan prisma segitiga yang tepat adalah...',
            options: [
                'Limas punya tutup segitiga, prisma tidak',
                'Sisi tegak limas bertemu di puncak, prisma punya alas dan tutup',
                'Limas punya 5 sisi, prisma punya 4 sisi',
                'Keduanya sama, hanya berbeda ukuran',
            ],
            answerIndex: 1,
            hint: 'Putar model 3D. Lihat apa yang ada di bagian paling atas.',
        },
        {
            id: 'ls3',
            indicator: REPRESENTASI,
            prompt: 'Wadah limas dan prisma memiliki alas serta tinggi yang sama. Untuk memenuhi prisma memakai wadah limas, perlu menuang...',
            options: ['1 kali', '2 kali', '3 kali', '6 kali'],
            answerIndex: 2,
            hint: 'Bandingkan rumus volume kedua bangun.',
        },
    ],
    5: [
        {
            id: 'l4_1',
            indicator: APLIKASI,
            prompt: 'Miniatur atap limas beralas persegi 10 cm, tinggi segitiga sisi tegaknya 13 cm. Karton untuk atap tanpa alas adalah...',
            options: ['130 cm²', '260 cm²', '360 cm²', '520 cm²'],
            answerIndex: 1,
            hint: 'Berapa banyak segitiga yang perlu dibuat?',
        },
        {
            id: 'l4_2',
            indicator: ULANG,
            prompt: 'Untuk menghitung luas atap limas yang akan dipasangi genteng, tinggi yang dipakai adalah...',
            options: [
                'Tinggi limas dari pusat alas ke puncak',
                'Tinggi tiang dari lantai ke atap',
                'Tinggi segitiga pada sisi tegak',
                'Panjang diagonal alas',
            ],
            answerIndex: 2,
            hint: 'Genteng menempel di permukaan miring, bukan di bagian dalam bangun.',
        },
        {
            id: 'l4_3',
            indicator: APLIKASI,
            prompt: 'Wadah limas terbalik beralas persegi 12 cm dan tinggi 10 cm berisi air penuh. Gelas 200 ml yang dapat terisi penuh sebanyak...',
            options: ['2 gelas', '4 gelas', '5 gelas', '7 gelas'],
            answerIndex: 0,
            hint: 'Cari volume limas dulu. 1 cm³ = 1 ml.',
        },
    ],
    6: [
        {
            id: 'e1',
            indicator: APLIKASI,
            prompt: 'Kardus 40 cm x 30 cm x 20 cm diisi kotak kubus berusuk 15 cm tanpa dipotong atau ditekan. Paling banyak muat...',
            options: ['4 kotak', '7 kotak', '8 kotak', '24 kotak'],
            answerIndex: 0,
            hint: 'Jangan hanya membagi volume. Hitung berapa kotak yang muat ke panjang, lebar, dan tinggi.',
        },
        {
            id: 'e2',
            indicator: APLIKASI,
            prompt: 'Kolam balok 10 m x 5 m sedalam 1,5 m akan dikeramik bagian dalamnya. Luas keramik yang diperlukan...',
            options: ['45 m²', '75 m²', '95 m²', '145 m²'],
            answerIndex: 2,
            hint: 'Sisi mana saja yang menyentuh air saat kolam penuh?',
        },
        {
            id: 'e3',
            indicator: REPRESENTASI,
            prompt: 'Rumah terdiri atas balok 6 m x 4 m x 3 m dan atap prisma segitiga (alas 4 m, tinggi 1,5 m, panjang 6 m). Volume seluruhnya...',
            options: ['72 m³', '90 m³', '108 m³', '18 m³'],
            answerIndex: 1,
            hint: 'Pisahkan rumah menjadi dua bangun, hitung satu per satu.',
        },
    ],
}