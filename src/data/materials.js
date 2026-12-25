export const STANDARD_PHASES = [
    { id: 'story', label: 'Cerita & Dugaan' },
    { id: 'explore', label: 'Amati Model' },
    { id: 'discover', label: 'Temukan Rumus' },
    { id: 'quiz', label: 'Tantangan' },
    { id: 'reflect', label: 'Refleksi' },
]

export const BOSS_PHASES = [
    { id: 'story', label: 'Cerita' },
    { id: 'quiz', label: 'Evaluasi Akhir' },
    { id: 'reflect', label: 'Refleksi' },
]

export const LEVEL_MATERIALS = {
    1: {
        name: 'Kubus',
        ready: true,
        // Ajakan diskusi HANYA untuk Temukan Rumus (discover) & Refleksi (reflect)
        discussions: {
            discover: 'Diskusikan dengan temanmu: bagaimana kalian menemukan rumus kubus tadi?',
            reflect: 'Diskusikan dengan temanmu: jelaskan ulang kubus dengan bahasamu sendiri.',
        },
        guessPrompt: {
            badge: 'Dugaan Kado 10 cm',
            options: ['100 cm²', '400 cm²', '600 cm²', '1.000 cm²'],
            answerLabel: '600 cm²',
            placeholder: 'Atau tulis dugaanmu...',
        },
        explore: {
            unfoldInstruction: 'Geser pengatur atau tekan tombol untuk membuka kubus jadi jaring-jaring.',
            netInstruction: 'Ketuk pola 6 persegi yang bisa dilipat menjadi kubus utuh.',
            netCandidates: [
                {
                    id: 'cross',
                    title: 'Pola A',
                    isValid: true,
                    cells: [
                        [1, 0],
                        [0, 1],
                        [1, 1],
                        [2, 1],
                        [3, 1],
                        [1, 2],
                    ],
                    feedback: 'Bisa! Keenam persegi menutup semua sisi dengan pas.',
                },
                {
                    id: 'line6',
                    title: 'Pola B',
                    isValid: false,
                    cells: [
                        [0, 1],
                        [1, 1],
                        [2, 1],
                        [3, 1],
                        [4, 1],
                        [5, 1],
                    ],
                    feedback: 'Tidak bisa. Dua sisi bertumpuk, kiri dan kanan kosong.',
                },
                {
                    id: 'zigzag',
                    title: 'Pola C',
                    isValid: true,
                    cells: [
                        [0, 0],
                        [0, 1],
                        [1, 1],
                        [2, 1],
                        [3, 1],
                        [3, 2],
                    ],
                    feedback: 'Bisa! Sisi atas dan bawah tetap menutup alas serta tutup.',
                },
                {
                    id: 'block23',
                    title: 'Pola D',
                    isValid: false,
                    cells: [
                        [0, 0],
                        [1, 0],
                        [2, 0],
                        [0, 1],
                        [1, 1],
                        [2, 1],
                    ],
                    feedback: 'Tidak bisa. Beberapa sisi akan saling bertumpuk saat dilipat.',
                },
            ],
        },
        discover: {
            lpSteps: [
                {
                    id: 'sides_count',
                    visual: 'six_faces',
                    type: 'number',
                    question: 'Ada berapa sisi pada jaring-jaring kubus?',
                    answer: '6',
                    unit: 'sisi',
                    hint: 'Hitung kotak bernomor di gambar sebelah kiri.',
                },
                {
                    id: 'side_shape',
                    visual: 'square_shape',
                    type: 'choice',
                    question: 'Apa bentuk setiap sisi kubus?',
                    options: ['Persegi', 'Persegi panjang', 'Segitiga'],
                    answerIndex: 0,
                    hint: 'Semua rusuk kubus sama panjang.',
                },
                {
                    id: 'one_side_area',
                    visual: 'area_10',
                    type: 'number',
                    question: 'Rusuk kado 10 cm. Berapa luas 1 sisinya?',
                    answer: '100',
                    unit: 'cm²',
                    hint: 'Hitung 10 × 10.',
                },
                {
                    id: 'all_sides_area',
                    visual: 'area_600',
                    type: 'number',
                    question: 'Ada 6 sisi sama besar. Berapa luas seluruhnya?',
                    answer: '600',
                    unit: 'cm²',
                    hint: 'Kalikan 6 dengan luas satu sisi (100).',
                },
                {
                    id: 'lp_rule',
                    visual: 'formula_lp',
                    type: 'choice',
                    question: 'Jika rusuknya s, luas permukaan kubus adalah...',
                    options: ['6 × s × s', '4 × s × s', 's × s × s'],
                    answerIndex: 0,
                    hint: 'Ada 6 persegi yang masing-masing luasnya s × s.',
                },
            ],
            volumeSteps: [
                {
                    id: 'one_layer',
                    type: 'choice',
                    question: 'Satu lapis penuh (s × s) berisi berapa kubus satuan?',
                    options: ['s + s', 's × s', '6 × s'],
                    answerIndex: 1,
                    hint: 'Lihat 1 lapis: 3 × 3 = 9 kubus satuan.',
                },
                {
                    id: 'all_layers',
                    type: 'choice',
                    question: 'Jika ditumpuk s lapis, volume kubus adalah...',
                    options: ['6 × s × s', 's × s × s', '2 × s × s'],
                    answerIndex: 1,
                    hint: 'Kalikan isi 1 lapis (s × s) dengan s lapis.',
                },
            ],
            examplesSort: [
                {
                    id: 'dadu',
                    icon: 'dadu',
                    name: 'Dadu',
                    isExample: true,
                    reason: '6 sisi persegi sama besar.',
                },
                {
                    id: 'rubik',
                    icon: 'rubik',
                    name: 'Rubik 3×3',
                    isExample: true,
                    reason: 'Semua rusuknya sama panjang.',
                },
                {
                    id: 'sepatu',
                    icon: 'sepatu',
                    name: 'Kotak Sepatu',
                    isExample: false,
                    reason: 'Rusuknya berbeda ukuran (balok).',
                },
                {
                    id: 'kaleng',
                    icon: 'kaleng',
                    name: 'Kaleng Minuman',
                    isExample: false,
                    reason: 'Bersisi lengkung (tabung).',
                },
            ],
        },
        reflectPrompt: 'Jelaskan ciri kubus serta beda luas permukaan dan volume dengan kalimatmu sendiri.',
    },
    2: {
        name: 'Balok',
        ready: false,
        discussions: {
            discover: 'Diskusikan dengan temanmu: bagaimana cara cepat menghitung luas permukaan dan volume balok?',
            reflect: 'Diskusikan dengan temanmu: mengapa kubus disebut balok khusus?',
        },
        guessPrompt: {
            badge: 'Dugaan Bak Air',
            options: ['120 liter', '180 liter', '240 liter', '480 liter'],
            answerLabel: '240 liter',
            placeholder: 'Atau tulis dugaanmu...',
        },
        reflectPrompt: 'Jelaskan perbedaan dan persamaan kubus dengan balok memakai bahasamu sendiri.',
    },
    3: {
        name: 'Prisma Segitiga',
        ready: false,
        discussions: {
            discover: 'Diskusikan dengan temanmu: mengapa tinggi prisma berbeda dengan tinggi segitiga alas?',
            reflect: 'Diskusikan dengan temanmu: cara apa untuk mengenali alas prisma yang rebah?',
        },
        guessPrompt: {
            badge: 'Dugaan Kain Tenda',
            options: ['Semua 5 sisi', '4 sisi tanpa lantai', 'Hanya 2 segitiga'],
            answerLabel: '4 sisi tanpa lantai',
            placeholder: 'Atau tulis dugaanmu...',
        },
        reflectPrompt: 'Jelaskan cara menentukan alas dan tinggi prisma segitiga dengan kalimatmu sendiri.',
    },
    4: {
        name: 'Limas Segitiga',
        ready: false,
        discussions: {
            discover: 'Diskusikan dengan temanmu: mengapa volume limas 1/3 dari volume prisma?',
            reflect: 'Diskusikan dengan temanmu: apa beda utama limas segitiga dan prisma segitiga?',
        },
        guessPrompt: {
            badge: 'Dugaan Rusuk Lampion',
            options: ['4 rusuk', '6 rusuk', '8 rusuk', '9 rusuk'],
            answerLabel: '6 rusuk',
            placeholder: 'Atau tulis dugaanmu...',
        },
        reflectPrompt: 'Jelaskan ciri limas segitiga dan bedanya dengan prisma memakai kalimatmu sendiri.',
    },
    5: {
        name: 'Limas Segiempat',
        ready: false,
        discussions: {
            discover: 'Diskusikan dengan temanmu: kapan memakai tinggi limas dan kapan tinggi sisi tegak?',
            reflect: 'Diskusikan dengan temanmu: mengapa nama limas mengikuti bentuk alasnya?',
        },
        guessPrompt: {
            badge: 'Dugaan Atap Genteng',
            options: ['4 segitiga saja', '4 segitiga + alas', '2 segitiga saja'],
            answerLabel: '4 segitiga saja',
            placeholder: 'Atau tulis dugaanmu...',
        },
        reflectPrompt: 'Jelaskan beda tinggi limas dan tinggi sisi tegak dengan kalimatmu sendiri.',
    },
    6: {
        name: 'Evaluasi Akhir',
        ready: false,
        discussions: {
            reflect: 'Diskusikan dengan temanmu: bangun ruang mana yang paling menantang dan mengapa?',
        },
        reflectPrompt: 'Tuliskan hal paling berkesan yang kamu pahami selama petualangan Geoventure.',
    },
}