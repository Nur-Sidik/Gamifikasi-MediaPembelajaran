export const STANDARD_PHASES = [
    { id: 'story', label: 'Cerita' },
    { id: 'materi', label: 'Materi' },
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
        discussions: {
            materiStep6: 'Diskusikan dengan temanmu: bagaimana kalian menemukan rumus luas permukaan dan volume kubus?',
            reflect: 'Diskusikan dengan temanmu: jelaskan ulang kubus dengan bahasamu sendiri.',
        },
        guessPrompt: {
            badge: 'Dugaan Kado 10 cm',
            options: ['100 cm²', '400 cm²', '600 cm²', '1.000 cm²'],
            answerLabel: '600 cm²',
            placeholder: 'Atau tulis dugaanmu...',
        },
        materi: {
            codeName: 'ABCD.EFGH',
            step1: {
                contextNote: 'Bu Ratna di Banten ingin membungkus kotak kado kubus rusuk 10 cm.',
                objects: [
                    { id: 'dadu', name: 'Dadu' },
                    { id: 'kotak', name: 'Kotak Penyimpanan' },
                    { id: 'bangunan', name: 'Bangunan Kubus' },
                ],
                questions: [
                    'Apa persamaan bentuk benda-benda itu?',
                    'Mengapa disebut kubus?',
                    'Apakah semua sisinya berukuran sama?',
                ],
                quickAnswers: [
                    'Semua sisinya persegi & sama besar',
                    'Panjang, lebar, dan tingginya berbeda',
                    'Memiliki sisi melengkung',
                ],
                quickAnswerDetails: [
                    {
                        label: 'Semua sisinya persegi & sama besar',
                        isCorrect: true,
                        explanation:
                            'Wah, pilihan kamu benar!! Nah, kenapa jawabanmu benar? Karena kubus punya 6 sisi berbentuk persegi yang sama besar, sehingga semua rusuknya sama panjang. Coba amati dadu: sisi mana pun yang di atas, bentuk dan ukurannya tetap sama.',
                    },
                    {
                        label: 'Panjang, lebar, dan tingginya berbeda',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah semua sisinya persegi & sama besar karena pada kubus, panjang = lebar = tinggi. Pilihanmu belum tepat karena ukuran yang berbeda-beda itu ciri balok, misalnya kotak sepatu.',
                    },
                    {
                        label: 'Memiliki sisi melengkung',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah semua sisinya persegi & sama besar karena semua sisi kubus itu datar. Pilihanmu belum tepat karena sisi melengkung ada pada benda seperti kaleng (tabung) atau bola.',
                    },
                ],
                placeholder: 'Tulis jawaban singkatmu (tidak dinilai)...',
            },
            step2: {
                definition:
                    'Kubus adalah bangun ruang sisi datar yang memiliki 6 sisi berbentuk persegi yang sama ukurannya.',
                note: 'Amati diagram ABCD.EFGH di samping. Rusuk belakang digambar putus-putus.',
            },
            step3: {
                elements: [
                    {
                        id: 'sisi',
                        label: 'Sisi',
                        count: 6,
                        list: ['ABCD', 'EFGH', 'ABFE', 'BCGF', 'CDHG', 'DAEH'],
                        desc: 'Sisi adalah bidang datar berbentuk persegi yang membatasi bagian luar kubus.',
                    },
                    {
                        id: 'rusuk',
                        label: 'Rusuk',
                        count: 12,
                        list: ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'],
                        desc: 'Rusuk adalah ruas garis pertemuan dua sisi yang semuanya sama panjang.',
                    },
                    {
                        id: 'titik',
                        label: 'Titik Sudut',
                        count: 8,
                        list: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
                        desc: 'Titik sudut adalah titik pertemuan tiga rusuk pada kubus.',
                    },
                    {
                        id: 'diag_bidang',
                        label: 'Diagonal Bidang',
                        count: 12,
                        list: ['AC', 'BD', 'EG', 'FH', 'AF', 'BE', 'BG', 'CF', 'CH', 'DG', 'AH', 'DE'],
                        desc: 'Diagonal bidang menghubungkan dua titik sudut berhadapan pada satu sisi persegi.',
                    },
                    {
                        id: 'diag_ruang',
                        label: 'Diagonal Ruang',
                        count: 4,
                        list: ['AG', 'BH', 'CE', 'DF'],
                        desc: 'Diagonal ruang menembus bagian dalam kubus menghubungkan dua sudut berseberangan.',
                    },
                    {
                        id: 'bidang_diag',
                        label: 'Bidang Diagonal',
                        count: 6,
                        list: ['ACGE', 'BDHF', 'ABGH', 'CDEF', 'BCHE', 'ADGF'],
                        desc: 'Bidang diagonal adalah bidang persegi panjang yang dibentuk oleh sepasang rusuk sejajar.',
                    },
                ],
            },
            step4: {
                properties: [
                    'Semua sisi persegi kongruen',
                    'Semua rusuk sama panjang',
                    'Semua diagonal bidang sama panjang',
                    'Semua diagonal ruang sama panjang',
                ],
                comparison: 'Kubus adalah balok khusus yang semua rusuknya sama panjang.',
                examplesSort: [
                    { id: 'dadu', icon: 'dadu', name: 'Dadu', isExample: true, reason: '6 sisi persegi sama besar.' },
                    { id: 'rubik', icon: 'rubik', name: 'Rubik 3×3', isExample: true, reason: 'Semua rusuknya sama panjang.' },
                    { id: 'sepatu', icon: 'sepatu', name: 'Kotak Sepatu', isExample: false, reason: 'Rusuknya berbeda ukuran (balok).' },
                    { id: 'kaleng', icon: 'kaleng', name: 'Kaleng Minuman', isExample: false, reason: 'Bersisi lengkung (tabung).' },
                ],
            },
            step7: {
                title: 'Contoh Masalah Nyata (Bu Ratna)',
                story: 'Bu Ratna memakai tempat penyimpanan berbentuk kubus dengan rusuk 5 cm.',
                question: 'Hitung luas permukaan dan volumenya!',
                fields: [
                    { key: 'ansLp', label: 'Luas Permukaan (cm²)', placeholder: 'Contoh: 150' },
                    { key: 'ansVol', label: 'Volume (cm³)', placeholder: 'Contoh: 125' },
                ],
                steps: [
                    'Luas permukaan = 6 × s² = 6 × 5 × 5 = 6 × 25 = 150 cm².',
                    'Volume = s × s × s = 5 × 5 × 5 = 125 cm³.',
                ],
                conclusion: 'Luas permukaan = 150 cm² dan Volume = 125 cm³.',
            },
        },
        explore: {
            unfoldInstruction: 'Geser pengatur atau tekan tombol untuk membuka kubus jadi jaring-jaring.',
            netInstruction: 'Ketuk pola 6 persegi yang bisa dilipat menjadi kubus utuh.',
            netCandidates: [
                { id: 'cross', title: 'Pola A', isValid: true, cells: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], feedback: 'Bisa! Keenam persegi menutup semua sisi dengan pas.' },
                { id: 'line6', title: 'Pola B', isValid: false, cells: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1]], feedback: 'Tidak bisa. Dua sisi bertumpuk, kiri dan kanan kosong.' },
                { id: 'zigzag', title: 'Pola C', isValid: true, cells: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], feedback: 'Bisa! Sisi atas dan bawah tetap menutup alas serta tutup.' },
                { id: 'block23', title: 'Pola D', isValid: false, cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], feedback: 'Tidak bisa. Beberapa sisi akan saling bertumpuk saat dilipat.' },
            ],
        },
        discover: {
            lpSteps: [
                { id: 'sides_count', visual: 'six_faces', type: 'number', question: 'Ada berapa sisi pada jaring-jaring kubus?', answer: '6', unit: 'sisi', hint: 'Hitung kotak bernomor di gambar sebelah kiri.' },
                { id: 'side_shape', visual: 'square_shape', type: 'choice', question: 'Apa bentuk setiap sisi kubus?', options: ['Persegi', 'Persegi panjang', 'Segitiga'], answerIndex: 0, hint: 'Semua rusuk kubus sama panjang.' },
                { id: 'one_side_area', visual: 'area_10', type: 'number', question: 'Rusuk kado 10 cm. Berapa luas 1 sisinya?', answer: '100', unit: 'cm²', hint: 'Hitung 10 × 10.' },
                { id: 'all_sides_area', visual: 'area_600', type: 'number', question: 'Ada 6 sisi sama besar. Berapa luas seluruhnya?', answer: '600', unit: 'cm²', hint: 'Kalikan 6 dengan luas satu sisi (100).' },
                { id: 'lp_rule', visual: 'formula_lp', type: 'choice', question: 'Jika rusuknya s, luas permukaan kubus adalah...', options: ['6 × s × s', '4 × s × s', 's × s × s'], answerIndex: 0, hint: 'Ada 6 persegi yang masing-masing luasnya s × s.' },
            ],
            volumeSteps: [
                { id: 'one_layer', type: 'choice', question: 'Satu lapis penuh (s × s) berisi berapa kubus satuan?', options: ['s + s', 's × s', '6 × s'], answerIndex: 1, hint: 'Lihat 1 lapis: 3 × 3 = 9 kubus satuan.' },
                { id: 'all_layers', type: 'choice', question: 'Jika ditumpuk s lapis, volume kubus adalah...', options: ['6 × s × s', 's × s × s', '2 × s × s'], answerIndex: 1, hint: 'Kalikan isi 1 lapis (s × s) dengan s lapis.' },
            ],
            examplesSort: [
                { id: 'dadu', icon: 'dadu', name: 'Dadu', isExample: true, reason: '6 sisi persegi sama besar.' },
                { id: 'rubik', icon: 'rubik', name: 'Rubik 3×3', isExample: true, reason: 'Semua rusuknya sama panjang.' },
                { id: 'sepatu', icon: 'sepatu', name: 'Kotak Sepatu', isExample: false, reason: 'Rusuknya berbeda ukuran (balok).' },
                { id: 'kaleng', icon: 'kaleng', name: 'Kaleng Minuman', isExample: false, reason: 'Bersisi lengkung (tabung).' },
            ],
            situationQuiz: [
                {
                    id: 'k_kado',
                    icon: 'wrap',
                    title: 'Membungkus kotak kado berbentuk kubus',
                    answer: 'lp',
                    correctText: 'Benar! Membungkus seluruh sisi luar kotak kado berarti mencari bahan penutup = Luas Permukaan (LP = 6 × s²).',
                    wrongText: 'Kurang tepat nih. Membungkus itu menutupi bagian luar/sisi-sisinya, bukan mengisi ruang di dalam. Jadi yang dicari adalah Luas Permukaan.',
                },
                {
                    id: 'k_bak',
                    icon: 'water',
                    title: 'Mengisi bak mandi kubus dengan air',
                    answer: 'vol',
                    correctText: 'Benar! Air mengisi seluruh ruang di bagian dalam bak mandi, jadi yang dicari adalah Volume (V = s³).',
                    wrongText: 'Kurang tepat nih. Mengisi air itu menghitung seberapa banyak ruang di dalam bak, jadi yang dicari adalah Volume.',
                },
                {
                    id: 'k_cat',
                    icon: 'paint',
                    title: 'Mengecat seluruh sisi peti kubus',
                    answer: 'lp',
                    correctText: 'Benar! Cat menempel pada permukaan luar keenam sisi peti kubus, jadi yang dicari adalah Luas Permukaan.',
                    wrongText: 'Kurang tepat nih. Cat hanya melapisi permukaan luar sisi peti, bukan mengisi bagian dalamnya. Jadi jawabannya Luas Permukaan.',
                },
                {
                    id: 'k_gula',
                    icon: 'cubes',
                    title: 'Menghitung banyak gula batu kubus yang muat dalam toples kubus',
                    answer: 'vol',
                    correctText: 'Benar! Menghitung berapa banyak gula batu yang muat di dalam toples berarti menghitung kapasitas ruang = Volume.',
                    wrongText: 'Kurang tepat nih. Gula batu ditumpuk memenuhi bagian dalam toples, jadi yang dicari adalah Volume.',
                },
            ],
        },
        reflectPrompt: 'Jelaskan ciri kubus serta beda luas permukaan dan volume dengan kalimatmu sendiri.',
    },

    2: {
        name: 'Balok',
        ready: true,
        discussions: {
            materiStep6: 'Diskusikan dengan temanmu: mengapa luas permukaan balok dikali 2?',
            reflect: 'Diskusikan dengan temanmu: mengapa kubus disebut balok khusus?',
        },
        guessPrompt: {
            badge: 'Bak 80×50×60 cm',
            options: ['120 liter', '180 liter', '240 liter', '480 liter'],
            answerLabel: '240 liter',
            placeholder: 'Atau tulis dugaanmu...',
        },
        materi: {
            codeName: 'ABCD.EFGH',
            step1: {
                contextNote: 'Dika di Jakarta ingin tahu isi bak penampungan air berbentuk balok.',
                objects: [
                    { id: 'akuarium', name: 'Kotak Perlengkapan' },
                    { id: 'sepatu', name: 'Kardus' },
                    { id: 'lemari', name: 'Peti' },
                ],
                questions: [
                    'Apa beda kubus dan balok?',
                    'Mengapa panjang, lebar, dan tinggi balok bisa berbeda?',
                    'Sisi mana yang ukurannya sama?',
                ],
                quickAnswers: [
                    'Rusuk balok tidak harus sama panjang',
                    'Semua sisi balok segitiga',
                    'Balok tidak punya titik sudut',
                ],
                quickAnswerDetails: [
                    {
                        label: 'Rusuk balok tidak harus sama panjang',
                        isCorrect: true,
                        explanation:
                            'Wah, pilihan kamu benar!! Nah, kenapa jawabanmu benar? Karena pada balok, ukuran panjang, lebar, dan tingginya boleh berbeda selama 3 pasang sisi yang berhadapan tetap berbentuk persegi panjang dan sama besar.',
                    },
                    {
                        label: 'Semua sisi balok segitiga',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah rusuk balok tidak harus sama panjang karena keenam sisi balok berbentuk persegi panjang (atau persegi). Pilihanmu belum tepat karena bangun yang semua sisinya segitiga adalah limas segitiga.',
                    },
                    {
                        label: 'Balok tidak punya titik sudut',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah rusuk balok tidak harus sama panjang karena balok tetap punya 8 titik sudut di pertemuan tiga rusuknya. Pilihanmu belum tepat karena benda tanpa titik sudut adalah bangun lengkung seperti bola.',
                    },
                ],
                placeholder: 'Tulis jawaban singkatmu (tidak dinilai)...',
            },
            step2: {
                definition:
                    'Balok adalah bangun ruang sisi datar dengan 6 sisi berbentuk persegi panjang; sisi yang berhadapan sama bentuk dan ukurannya.',
                note: 'Amati diagram balok ABCD.EFGH di samping. Rusuk belakang digambar putus-putus.',
            },
            step3: {
                elements: [
                    {
                        id: 'sisi',
                        label: 'Sisi',
                        count: 6,
                        list: ['ABCD', 'EFGH', 'ABFE', 'BCGF', 'CDHG', 'DAEH'],
                        desc: 'Balok memiliki 3 pasang sisi persegi panjang yang berhadapan dan sama besar.',
                    },
                    {
                        id: 'rusuk',
                        label: 'Rusuk',
                        count: 12,
                        list: ['AB', 'DC', 'EF', 'HG', 'BC', 'AD', 'FG', 'EH', 'AE', 'BF', 'CG', 'DH'],
                        desc: 'Dikelompokkan menjadi panjang (kuning), lebar (hijau), dan tinggi (biru).',
                    },
                    {
                        id: 'titik',
                        label: 'Titik Sudut',
                        count: 8,
                        list: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
                        desc: 'Titik sudut adalah pertemuan tiga rusuk (panjang, lebar, dan tinggi).',
                    },
                    {
                        id: 'diag_bidang',
                        label: 'Diagonal Bidang',
                        count: 12,
                        list: ['AC', 'BD', 'EG', 'FH', 'AF', 'BE', 'BG', 'CF', 'CH', 'DG', 'AH', 'DE'],
                        desc: 'Setiap sisi persegi panjang memiliki 2 diagonal bidang yang sama panjang.',
                    },
                    {
                        id: 'diag_ruang',
                        label: 'Diagonal Ruang',
                        count: 4,
                        list: ['AG', 'BH', 'CE', 'DF'],
                        desc: 'Keempat diagonal ruang balok menembus bagian dalam dan sama panjang.',
                    },
                    {
                        id: 'bidang_diag',
                        label: 'Bidang Diagonal',
                        count: 6,
                        list: ['ACGE', 'BDHF', 'ABGH', 'CDEF', 'BCHE', 'ADGF'],
                        desc: 'Bidang diagonal dibentuk oleh dua rusuk sejajar yang saling berhadapan.',
                    },
                ],
            },
            step4: {
                properties: [
                    'Sisi berhadapan kongruen dan sejajar',
                    'Rusuk sejajar sama panjang',
                    'Diagonal ruang sama panjang',
                ],
                comparison: 'Kubus adalah balok khusus yang semua rusuknya sama panjang (p = l = t).',
                examplesSort: [
                    { id: 'akuarium', icon: 'akuarium', name: 'Akuarium', isExample: true, reason: '6 sisi persegi panjang berpasangan.' },
                    { id: 'lemari', icon: 'lemari', name: 'Lemari', isExample: true, reason: 'Memiliki p, l, t berbentuk balok.' },
                    { id: 'tenda', icon: 'tenda', name: 'Tenda Segitiga', isExample: false, reason: 'Ujung segitiga (prisma segitiga).' },
                    { id: 'bola', icon: 'bola', name: 'Bola', isExample: false, reason: 'Bersisi lengkung tanpa rusuk lurus.' },
                ],
            },
            step7: {
                title: 'Contoh Masalah Nyata (Peti Balok)',
                story: 'Peti balok memiliki panjang p = 10 cm, lebar l = 6 cm, dan tinggi t = 4 cm.',
                question: 'Hitung luas permukaan dan volumenya!',
                fields: [
                    { key: 'ansLp', label: 'Luas Permukaan (cm²)', placeholder: 'Contoh: 248' },
                    { key: 'ansVol', label: 'Volume (cm³)', placeholder: 'Contoh: 240' },
                ],
                steps: [
                    'LP = 2 × (p·l + p·t + l·t) = 2 × (60 + 40 + 24) = 2 × 124 = 248 cm².',
                    'V = p × l × t = 10 × 6 × 4 = 240 cm³.',
                ],
                conclusion: 'Luas permukaan = 248 cm² dan Volume = 240 cm³.',
            },
        },
        discover: {
            tab1Label: '1. Luas',
            tab2Label: '2. Volume',
            lpSteps: [
                { id: 'balok_pairs', visual: 'balok_pairs', type: 'number', question: 'Ada berapa pasang sisi yang sama besar (kongruen) pada balok?', answer: '3', unit: 'pasang', hint: 'Pasangan warna: hijau (atas-bawah), kuning (depan-belakang), biru (kiri-kanan).' },
                { id: 'balok_pair_area', visual: 'balok_dims', type: 'choice', question: 'Luas sepasang sisi alas & tutup (p × l) ditambah depan & belakang (p × t) serta kiri & kanan (l × t) menjadi...', options: ['p·l + p·t + l·t', '2 × (p·l + p·t + l·t)', '6 × p·l'], answerIndex: 1, hint: 'Setiap ukuran sisi muncul 2 kali (sepasang).' },
            ],
            volumeSteps: [
                { id: 'balok_layer', type: 'choice', question: 'Satu lapis penuh balok berukuran p × l berisi berapa kubus satuan?', options: ['p + l', 'p × l', '2 × (p + l)'], answerIndex: 1, hint: 'Pada gambar: 1 lapis berisi 4 × 3 = 12 kubus satuan.' },
                { id: 'balok_vol_rule', type: 'choice', question: 'Jika ada t lapis yang sama penuh, volume balok adalah...', options: ['p × l × t', '2 × p × l × t', 'p + l + t'], answerIndex: 0, hint: 'Kalikan isi 1 lapis (p × l) dengan banyak lapisan (t).' },
                { id: 'balok_liter', type: 'number', question: 'Bak Dika: 80 × 50 × 60 = 240.000 cm³. Karena 1 liter = 1.000 cm³, berapa liter airnya?', answer: '240', unit: 'liter', hint: 'Bagi 240.000 dengan 1.000.' },
            ],
            examplesSort: [
                { id: 'akuarium', icon: 'akuarium', name: 'Akuarium', isExample: true, reason: '6 sisi berbentuk persegi panjang berpasangan.' },
                { id: 'lemari', icon: 'lemari', name: 'Lemari', isExample: true, reason: 'Memiliki panjang, lebar, dan tinggi berbentuk balok.' },
                { id: 'tenda', icon: 'tenda', name: 'Tenda Segitiga', isExample: false, reason: 'Ujungnya segitiga (prisma segitiga), bukan balok.' },
                { id: 'bola', icon: 'bola', name: 'Bola', isExample: false, reason: 'Bersisi lengkung tanpa rusuk lurus.' },
            ],
            summary: {
                elements: ['6 Sisi (3 Pasang)', '12 Rusuk (p, l, t)', '8 Titik Sudut'],
                lpFormula: 'LP = 2(pl + pt + lt)',
                lpNote: '3 pasang persegi panjang',
                volFormula: 'V = p × l × t',
                volNote: '1 liter = 1.000 cm³',
                relationTitle: 'Kaitan Kubus & Balok',
                relationVisual: 'kubus_balok',
                relationText: 'Kubus adalah balok khusus saat p = l = t.',
            },
            situationQuiz: [
                {
                    id: 'b_kardus',
                    icon: 'wrap',
                    title: 'Membungkus seluruh kardus sepatu berbentuk balok dengan kertas',
                    answer: 'lp',
                    correctText: 'Benar! Kertas membungkus 3 pasang sisi luar balok, jadi yang dicari adalah Luas Permukaan (LP = 2(pl + pt + lt)).',
                    wrongText: 'Kurang tepat nih. Kertas hanya menutupi bagian luar kardus, jadi yang dicari adalah Luas Permukaan.',
                },
                {
                    id: 'b_bak',
                    icon: 'water',
                    title: 'Menghitung banyak air (liter) yang muat di bak mandi balok Dika',
                    answer: 'vol',
                    correctText: 'Benar! Banyak air di dalam bak dihitung memakai kapasitas ruang = Volume (V = p × l × t, lalu 1 liter = 1.000 cm³).',
                    wrongText: 'Kurang tepat nih. Air mengisi ruang bagian dalam bak mandi Dika, jadi yang dicari adalah Volume.',
                },
                {
                    id: 'b_lemari',
                    icon: 'paint',
                    title: 'Mengecat seluruh permukaan luar lemari kayu berbentuk balok',
                    answer: 'lp',
                    correctText: 'Benar! Cat melapisi permukaan sisi-sisi luar lemari, sehingga yang dicari adalah Luas Permukaan.',
                    wrongText: 'Kurang tepat nih. Mengecat hanya menutup bagian permukaan luarnya saja, jadi jawabannya Luas Permukaan.',
                },
                {
                    id: 'b_peti',
                    icon: 'cubes',
                    title: 'Menghitung banyak kotak sabun kecil yang muat dalam peti balok',
                    answer: 'vol',
                    correctText: 'Benar! Banyak barang yang muat di dalam peti menunjukkan isi ruang = Volume.',
                    wrongText: 'Kurang tepat nih. Kotak sabun mengisi ruang di dalam peti, bukan melapisi bagian luarnya. Jadi jawabannya Volume.',
                },
            ],
        },
        reflectPrompt: 'Jelaskan ciri balok dan hubungannya dengan kubus memakai kalimatmu sendiri.',
    },

    3: {
        name: 'Prisma Segitiga',
        ready: true,
        discussions: {
            materiStep6: 'Diskusikan dengan temanmu: apa bedanya tinggi prisma dan tinggi segitiga alas?',
            reflect: 'Diskusikan dengan temanmu: mengapa posisi rebah tidak mengubah alas prisma?',
        },
        guessPrompt: {
            badge: 'Tenda Pak Asep',
            options: ['Semua 5 sisi', '4 sisi tanpa lantai', 'Hanya 2 segitiga'],
            answerLabel: '4 sisi tanpa lantai',
            placeholder: 'Atau tulis dugaanmu...',
        },
        materi: {
            codeName: 'ABC.DEF',
            step1: {
                contextNote: 'Pak Asep di Jawa Barat membuat tenda berbentuk prisma segitiga.',
                objects: [
                    { id: 'tenda', name: 'Tenda' },
                    { id: 'pelana', name: 'Atap Pelana' },
                    { id: 'kemasan3', name: 'Kemasan Segitiga' },
                ],
                questions: [
                    'Mengapa tenda menyerupai prisma segitiga?',
                    'Apa bedanya dengan balok?',
                    'Bagaimana bentuk alas dan tutupnya?',
                ],
                quickAnswers: [
                    'Punya 2 ujung segitiga yang sama',
                    'Semua sisinya berbentuk persegi',
                    'Memiliki satu titik puncak',
                ],
                quickAnswerDetails: [
                    {
                        label: 'Punya 2 ujung segitiga yang sama',
                        isCorrect: true,
                        explanation:
                            'Wah, pilihan kamu benar!! Nah, kenapa jawabanmu benar? Karena prisma segitiga selalu punya alas dan tutup berbentuk segitiga yang kongruen dan sejajar, lalu dihubungkan oleh 3 sisi tegak berbentuk persegi panjang.',
                    },
                    {
                        label: 'Semua sisinya berbentuk persegi',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah punya 2 ujung segitiga yang sama karena tenda memiliki sepasang sisi segitiga sejajar dan 3 sisi tegak persegi panjang. Pilihanmu belum tepat karena bangun yang semua sisinya persegi itu kubus.',
                    },
                    {
                        label: 'Memiliki satu titik puncak',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah punya 2 ujung segitiga yang sama karena prisma tidak meruncing ke satu titik, melainkan punya alas dan tutup sejajar. Pilihanmu belum tepat karena bangun dengan satu titik puncak adalah limas atau kerucut.',
                    },
                ],
                placeholder: 'Tulis jawaban singkatmu (tidak dinilai)...',
            },
            step2: {
                definition:
                    'Prisma segitiga memiliki alas dan tutup berbentuk segitiga yang kongruen dan sejajar, serta 3 sisi tegak persegi panjang (pada prisma tegak).',
                note: 'Amati diagram prisma segitiga ABC.DEF. Rusuk belakang digambar putus-putus.',
            },
            step3: {
                elements: [
                    {
                        id: 'sisi',
                        label: 'Sisi',
                        count: 5,
                        list: ['ABC (alas)', 'DEF (tutup)', 'ABED', 'BCFE', 'CADF'],
                        desc: 'Terdiri dari 2 segitiga kongruen (alas & tutup) dan 3 persegi panjang sisi tegak.',
                    },
                    {
                        id: 'rusuk',
                        label: 'Rusuk',
                        count: 9,
                        list: ['AB', 'BC', 'CA', 'DE', 'EF', 'FD', 'AD', 'BE', 'CF'],
                        desc: '3 rusuk alas, 3 rusuk tutup, dan 3 rusuk tegak yang sama panjang.',
                    },
                    {
                        id: 'titik',
                        label: 'Titik Sudut',
                        count: 6,
                        list: ['A', 'B', 'C', 'D', 'E', 'F'],
                        desc: '3 titik sudut di alas segitiga dan 3 titik sudut di tutup segitiga.',
                    },
                    {
                        id: 'diag_bidang',
                        label: 'Diagonal Bidang',
                        count: 6,
                        list: ['AE', 'BD', 'BF', 'CE', 'CD', 'AF'],
                        desc: 'Masing-masing dari 3 sisi tegak persegi panjang punya 2 diagonal bidang.',
                    },
                    {
                        id: 'diag_ruang',
                        label: 'Diagonal Ruang',
                        count: 0,
                        list: ['Tidak memiliki'],
                        desc: 'Prisma segitiga tidak memiliki diagonal ruang. Prisma segitiga tidak memiliki diagonal ruang karena setiap pasangan titik sudutnya selalu terletak pada satu sisi (bidang) yang sama, sehingga garis penghubungnya hanya menjadi rusuk atau diagonal bidang.',
                    },
                ],
            },
            step4: {
                properties: [
                    'Alas dan tutup kongruen serta sejajar',
                    'Sisi tegak berbentuk persegi panjang',
                    '3 rusuk tegak sejajar dan sama panjang',
                ],
                comparison: 'Kubus dan balok juga termasuk prisma, yaitu prisma segiempat.',
                examplesSort: [
                    { id: 'pelana', icon: 'pelana', name: 'Atap Pelana', isExample: true, reason: 'Dua ujung segitiga kongruen dan sejajar.' },
                    { id: 'kemasan3', icon: 'kemasan3', name: 'Kemasan Segitiga', isExample: true, reason: 'Alas dan tutup segitiga yang sama besar.' },
                    { id: 'piramida', icon: 'piramida', name: 'Piramida', isExample: false, reason: 'Bertemu di satu puncak (limas).' },
                    { id: 'kerucut', icon: 'kerucut', name: 'Kerucut', isExample: false, reason: 'Alas lingkaran dan bersisi lengkung.' },
                ],
            },
            step7: {
                title: 'Contoh Masalah Nyata (Model Miniatur Tenda)',
                story: 'Tenda miniatur: alas segitiga 6 cm, tinggi segitiga 4 cm, dua sisi lain masing-masing 5 cm, dan panjang prisma 10 cm.',
                question: 'Hitung volume dan luas permukaannya!',
                fields: [
                    { key: 'ansVol', label: 'Volume (cm³)', placeholder: 'Contoh: 120' },
                    { key: 'ansLp', label: 'Luas Permukaan (cm²)', placeholder: 'Contoh: 184' },
                ],
                steps: [
                    'La = 1/2 × 6 × 4 = 12 cm², dan Ka = 6 + 5 + 5 = 16 cm.',
                    'V = La × t = 12 × 10 = 120 cm³.',
                    'LP = 2 × La + Ka × t = (2 × 12) + (16 × 10) = 24 + 160 = 184 cm².',
                ],
                conclusion: 'Volume = 120 cm³ dan Luas permukaan = 184 cm².',
            },
        },
        discover: {
            tab1Label: '1. Luas',
            tab2Label: '2. Volume',
            lpSteps: [
                { id: 'prisma_base', visual: 'prisma_base', type: 'choice', question: 'Dua sisi segitiga yang kongruen dan sejajar pada prisma disebut...', options: ['Alas dan tutup', 'Sisi miring saja', 'Rusuk tegak'], answerIndex: 0, hint: 'Meski rebah seperti tenda, dua sisi sejajar & sama bentuk selalu alas dan tutup.' },
                { id: 'prisma_unroll', visual: 'prisma_strip', type: 'choice', question: 'Jika 3 persegi panjang sisi tegak dijejerkan, panjang totalnya sama dengan...', options: ['Luas alas', 'Keliling alas (K alas)', 'Tinggi segitiga'], answerIndex: 1, hint: 'Ketiga tepinya menempel persis mengelilingi tiga sisi segitiga alas.' },
                { id: 'prisma_lp_rule', visual: 'prisma_lp', type: 'choice', question: 'Maka rumus luas permukaan prisma segitiga adalah...', options: ['2 × L alas + K alas × t', 'L alas × t', '6 × L alas'], answerIndex: 0, hint: 'Gabungkan 2 segitiga (alas + tutup) dengan persegi panjang (K alas × t).' },
            ],
            volumeSteps: [
                { id: 'prisma_vol_rule', type: 'choice', question: 'Lapisan alas segitiga ditumpuk setinggi prisma (t). Maka volume prisma adalah...', options: ['L alas + t', 'L alas × t', '1/3 × L alas × t'], answerIndex: 1, hint: 'Sama seperti balok: luas satu lapisan alas dikali tinggi tumpukan t.' },
                { id: 'prisma_height_check', type: 'choice', question: 'Pada tenda yang rebah, yang menjadi tinggi prisma (t) adalah...', options: ['Tinggi segitiga depan', 'Panjang tenda dari depan ke belakang', 'Lebar lantai tenda'], answerIndex: 1, hint: 'Tinggi prisma selalu jarak tegak lurus antara alas dan tutup segitiga.' },
            ],
            examplesSort: [
                { id: 'pelana', icon: 'pelana', name: 'Atap Pelana', isExample: true, reason: 'Dua ujung segitiga kongruen dan sejajar.' },
                { id: 'kemasan3', icon: 'kemasan3', name: 'Kemasan Segitiga', isExample: true, reason: 'Alas dan tutup segitiga yang sama besar.' },
                { id: 'piramida', icon: 'piramida', name: 'Piramida', isExample: false, reason: 'Bertemu di satu puncak (limas), tidak punya tutup.' },
                { id: 'kerucut', icon: 'kerucut', name: 'Kerucut', isExample: false, reason: 'Alasnya lingkaran dan bersisi lengkung.' },
            ],
            summary: {
                elements: ['5 Sisi (2 Δ + 3 □)', '9 Rusuk', '6 Titik Sudut'],
                lpFormula: 'LP = 2·L alas + K alas·t',
                lpNote: 'Bedakan t prisma & t segitiga alas',
                volFormula: 'V = L alas × t',
                volNote: 'Rebah tidak mengubah alas',
                relationTitle: 'Kaitan Prisma, Kubus & Balok',
                relationVisual: 'prisma_kubus',
                relationText: 'Kubus dan balok juga termasuk prisma (prisma segiempat).',
            },
            situationQuiz: [
                {
                    id: 'p_kain',
                    icon: 'wrap',
                    title: 'Menghitung luas kain untuk membuat tenda prisma segitiga Pak Asep',
                    answer: 'lp',
                    correctText: 'Benar! Kain menutupi bagian sisi luar tenda (2 segitiga + sisi tegak), jadi yang dicari adalah Luas Permukaan.',
                    wrongText: 'Kurang tepat nih. Kain dipakai untuk menutup permukaan luar tenda, jadi yang dicari adalah Luas Permukaan.',
                },
                {
                    id: 'p_ruang',
                    icon: 'water',
                    title: 'Menghitung banyak udara/ruang di dalam tenda prisma segitiga',
                    answer: 'vol',
                    correctText: 'Benar! Kapasitas ruang di dalam tenda dihitung menggunakan Volume (V = L alas × t).',
                    wrongText: 'Kurang tepat nih. Udara mengisi seluruh ruang dalam tenda, jadi yang dicari adalah Volume.',
                },
                {
                    id: 'p_cokelat',
                    icon: 'paint',
                    title: 'Membungkus seluruh permukaan kotak cokelat prisma segitiga',
                    answer: 'lp',
                    correctText: 'Benar! Kertas pembungkus menempel pada semua sisi luar kemasan, jadi yang dicari adalah Luas Permukaan.',
                    wrongText: 'Kurang tepat nih. Membungkus berarti menutup sisi-sisi luar kemasan, jadi jawabannya Luas Permukaan.',
                },
                {
                    id: 'p_talang',
                    icon: 'cubes',
                    title: 'Menghitung banyak air yang memenuhi wadah berbentuk prisma segitiga',
                    answer: 'vol',
                    correctText: 'Benar! Air mengisi penuh bagian dalam wadah prisma segitiga, jadi yang dicari adalah Volume.',
                    wrongText: 'Kurang tepat nih. Air mengisi ruang bagian dalam wadah, bukan melapisi bagian luarnya. Jadi jawabannya Volume.',
                },
            ],
        },
        reflectPrompt: 'Jelaskan cara menentukan alas dan tinggi prisma segitiga meski posisinya rebah.',
    },

    4: {
        name: 'Limas Segitiga',
        ready: true,
        discussions: {
            materiStep6: 'Diskusikan dengan temanmu: mengapa perlu 3 kali tuangan limas untuk memenuhi prisma?',
            reflect: 'Diskusikan dengan temanmu: apa beda paling mudah antara limas dan prisma?',
        },
        guessPrompt: {
            badge: 'Rangka Lampion',
            options: ['4 rusuk', '6 rusuk', '8 rusuk', '9 rusuk'],
            answerLabel: '6 rusuk',
            placeholder: 'Atau tulis dugaanmu...',
        },
        materi: {
            codeName: 'T.ABC',
            step1: {
                contextNote: 'Mbah Darmi di Jawa Tengah menyusun rangka kawat lampion limas segitiga.',
                objects: [
                    { id: 'limas3', name: 'Miniatur Piramida Δ' },
                    { id: 'tenda', name: 'Lampion Segitiga' },
                ],
                questions: [
                    'Apa bedanya dengan prisma segitiga?',
                    'Mengapa punya satu titik puncak?',
                    'Bagaimana hubungan alas dan sisi tegaknya?',
                ],
                quickAnswers: [
                    'Sisi tegaknya segitiga bertemu di puncak',
                    'Punya alas dan tutup sejajar',
                    'Semua sisinya berbentuk persegi panjang',
                ],
                quickAnswerDetails: [
                    {
                        label: 'Sisi tegaknya segitiga bertemu di puncak',
                        isCorrect: true,
                        explanation:
                            'Wah, pilihan kamu benar!! Nah, kenapa jawabanmu benar? Karena limas segitiga punya 1 alas segitiga dan 3 sisi tegak segitiga yang miring naik hingga bertemu di satu titik puncak (T).',
                    },
                    {
                        label: 'Punya alas dan tutup sejajar',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah sisi tegaknya segitiga bertemu di puncak karena limas tidak punya tutup. Pilihanmu belum tepat karena bangun yang punya alas dan tutup sejajar adalah prisma.',
                    },
                    {
                        label: 'Semua sisinya berbentuk persegi panjang',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah sisi tegaknya segitiga bertemu di puncak karena keempat sisi limas segitiga berbentuk segitiga. Pilihanmu belum tepat karena bangun yang semua sisinya persegi panjang adalah balok.',
                    },
                ],
                placeholder: 'Tulis jawaban singkatmu (tidak dinilai)...',
            },
            step2: {
                definition:
                    'Limas segitiga memiliki alas segitiga dan 3 sisi tegak segitiga yang bertemu di satu titik puncak.',
                note: 'Amati diagram limas segitiga T.ABC. Titik T adalah titik puncak.',
            },
            step3: {
                elements: [
                    {
                        id: 'sisi',
                        label: 'Sisi',
                        count: 4,
                        list: ['ABC (alas)', 'TAB', 'TBC', 'TCA'],
                        desc: 'Terdiri dari 1 alas segitiga dan 3 sisi tegak berbentuk segitiga.',
                    },
                    {
                        id: 'rusuk',
                        label: 'Rusuk',
                        count: 6,
                        list: ['AB', 'BC', 'CA', 'TA', 'TB', 'TC'],
                        desc: '3 rusuk alas dan 3 rusuk tegak yang bertemu di titik puncak T.',
                    },
                    {
                        id: 'titik',
                        label: 'Titik Sudut',
                        count: 4,
                        list: ['T (puncak)', 'A', 'B', 'C'],
                        desc: '3 titik sudut pada alas segitiga ditambah 1 titik puncak T.',
                    },
                    {
                        id: 'diag_bidang',
                        label: 'Diagonal Bidang',
                        count: 0,
                        list: ['Tidak memiliki'],
                        desc: 'Semua sisi limas segitiga berbentuk segitiga, sehingga setiap dua titik sudut pada sisi yang sama sudah terhubung oleh rusuk.',
                    },
                    {
                        id: 'diag_ruang',
                        label: 'Diagonal Ruang',
                        count: 0,
                        list: ['Tidak memiliki'],
                        desc: 'Limas segitiga tidak memiliki diagonal ruang karena setiap pasangan titik sudutnya selalu terletak pada satu bidang sisi yang sama (terhubung oleh rusuk).',
                    },
                ],
            },
            step4: {
                properties: [
                    'Satu alas berbentuk segitiga',
                    'Tiga sisi tegak berbentuk segitiga',
                    'Satu titik puncak',
                ],
                comparison: 'Limas berbeda dengan prisma karena berpuncak dan tidak memiliki tutup sejajar alas.',
                examplesSort: [
                    { id: 'kemasan_limas3', icon: 'limas3', name: 'Kemasan Limas Δ', isExample: true, reason: 'Alas segitiga dan 3 sisi tegak bertemu di puncak.' },
                    { id: 'lampion3', icon: 'lampion3', name: 'Lampion Piramid Δ', isExample: true, reason: '4 sisi segitiga dengan 1 titik puncak.' },
                    { id: 'tenda_p', icon: 'tenda', name: 'Tenda Prisma', isExample: false, reason: 'Punya alas dan tutup sejajar (prisma).' },
                    { id: 'kerucut_l', icon: 'kerucut', name: 'Kerucut', isExample: false, reason: 'Alas lingkaran dan berselimut lengkung.' },
                ],
            },
            step7: {
                title: 'Contoh Masalah Nyata (Mbah Darmi)',
                story: 'a) Limas segitiga: La = 24 cm², tinggi = 9 cm. b) Limas lain: semua rusuk 10 cm, tinggi tiap segitiga ≈ 8,7 cm.',
                question: 'Hitung V untuk (a) dan LP untuk (b)!',
                fields: [
                    { key: 'ansA', label: 'a) Volume (cm³)', placeholder: 'Contoh: 72' },
                    { key: 'ansB', label: 'b) Luas Permukaan (cm²)', placeholder: 'Contoh: 174' },
                ],
                steps: [
                    'a) V = 1/3 × La × t = 1/3 × 24 × 9 = 72 cm³.',
                    'b) Luas 1 segitiga = 1/2 × 10 × 8,7 = 43,5 cm².',
                    'LP = 4 × 43,5 = 174 cm².',
                ],
                conclusion: 'a) V = 72 cm³ dan b) LP = 174 cm².',
            },
        },
        discover: {
            tab1Label: '1. Kawat & Luas',
            tab2Label: '2. Tuang Volume',
            lpSteps: [
                { id: 'limas3_base_e', visual: 'limas3_edges', type: 'number', question: 'Ada berapa rusuk alas (hijau) dan rusuk tegak (kuning) seluruhnya pada limas segitiga?', answer: '6', unit: 'rusuk', hint: '3 rusuk alas + 3 rusuk tegak menuju puncak.' },
                { id: 'limas3_wire', visual: 'limas3_wire', type: 'choice', question: 'Jika semua rusuk panjangnya a, total kawat untuk satu rangka lampion adalah...', options: ['4 × a', '6 × a', '9 × a'], answerIndex: 1, hint: 'Ada 6 batang rusuk yang masing-masing panjangnya a.' },
                { id: 'limas3_lp', visual: 'limas3_faces', type: 'choice', question: 'Limas segitiga punya 1 alas + 3 sisi tegak segitiga. Luas permukaannya adalah...', options: ['L alas + jumlah L sisi tegak', '2 × L alas + K alas × t', '6 × s²'], answerIndex: 0, hint: 'Jumlahkan luas alas dengan luas semua sisi tegaknya.' },
            ],
            volumeSteps: [
                { id: 'limas3_pour', type: 'number', question: 'Coba tuang isi limas di kiri sampai prisma penuh! Berapa kali tuangan?', answer: '3', unit: 'kali', hint: 'Tekan tombol "Tuang ke Prisma" sampai air mencapai 100% (3/3).' },
                { id: 'limas3_vol_rule', type: 'choice', question: 'Karena 3 kali isi limas sama dengan 1 prisma, volume limas adalah...', options: ['1/2 × L alas × t', '1/3 × L alas × t', '3 × L alas × t'], answerIndex: 1, hint: 'Satu limas bernilai sepertiga (1/3) dari volume prisma beralas dan bertinggi sama.' },
            ],
            examplesSort: [
                { id: 'kemasan_limas3', icon: 'limas3', name: 'Kemasan Limas Δ', isExample: true, reason: 'Alas segitiga dan 3 sisi tegak bertemu di puncak.' },
                { id: 'lampion3', icon: 'lampion3', name: 'Lampion Piramid Δ', isExample: true, reason: '4 sisi segitiga dengan 1 titik puncak.' },
                { id: 'tenda_p', icon: 'tenda', name: 'Tenda Prisma', isExample: false, reason: 'Punya alas dan tutup sejajar (prisma).' },
                { id: 'kerucut_l', icon: 'kerucut', name: 'Kerucut', isExample: false, reason: 'Alas lingkaran dan berselimut lengkung.' },
            ],
            summary: {
                elements: ['4 Sisi Segitiga', '6 Rusuk (3+3)', '4 Titik Sudut'],
                lpFormula: 'LP = L alas + Σ L tegak',
                lpNote: 'Total kawat sama rusuk = 6a',
                volFormula: 'V = 1/3 × L alas × t',
                volNote: '3 tuangan limas = 1 prisma',
                relationTitle: 'Limas vs Prisma',
                relationVisual: 'limas_prisma',
                relationText: 'Limas punya 1 alas & 1 puncak; prisma punya alas & tutup.',
            },
            situationQuiz: [
                {
                    id: 'ls_kertas',
                    icon: 'wrap',
                    title: 'Menghitung kertas hias untuk melapisi 4 sisi lampion limas segitiga Mbah Darmi',
                    answer: 'lp',
                    correctText: 'Benar! Kertas melapisi seluruh sisi luar lampion, jadi yang dicari adalah Luas Permukaan (LP = L alas + Σ L sisi tegak).',
                    wrongText: 'Kurang tepat nih. Kertas hias hanya menutupi sisi luar lampion, jadi yang dicari adalah Luas Permukaan.',
                },
                {
                    id: 'ls_pasir',
                    icon: 'water',
                    title: 'Menghitung banyak pasir yang mengisi penuh cetakan limas segitiga',
                    answer: 'vol',
                    correctText: 'Benar! Pasir mengisi ruang di dalam cetakan limas, jadi yang dicari adalah Volume (V = 1/3 × L alas × t).',
                    wrongText: 'Kurang tepat nih. Pasir mengisi bagian dalam cetakan, jadi jawabannya Volume.',
                },
                {
                    id: 'ls_cat',
                    icon: 'paint',
                    title: 'Mengecat seluruh 4 sisi segitiga pada hiasan piramida segitiga',
                    answer: 'lp',
                    correctText: 'Benar! Cat hanya melapisi permukaan luar keempat sisi segitiga, jadi yang dicari adalah Luas Permukaan.',
                    wrongText: 'Kurang tepat nih. Cat melapisi bagian luar permukaan bangun, bukan mengisi isinya. Jadi jawabannya Luas Permukaan.',
                },
                {
                    id: 'ls_air',
                    icon: 'cubes',
                    title: 'Menghitung banyak air dalam wadah limas segitiga sebelum dituang ke prisma',
                    answer: 'vol',
                    correctText: 'Benar! Banyak air yang tertampung di dalam wadah adalah Volume (ingat: 3 kali tuangan limas = 1 prisma).',
                    wrongText: 'Kurang tepat nih. Air yang dituang mengisi bagian dalam wadah, jadi jawabannya Volume.',
                },
            ],
        },
        reflectPrompt: 'Jelaskan ciri limas segitiga dan bedanya dengan prisma segitiga memakai kalimatmu sendiri.',
    },

    5: {
        name: 'Limas Segiempat',
        ready: true,
        discussions: {
            materiStep6: 'Diskusikan dengan temanmu: kapan memakai tinggi limas dan kapan tinggi sisi tegak?',
            reflect: 'Diskusikan dengan temanmu: bagaimana cara memberi nama sebuah limas?',
        },
        guessPrompt: {
            badge: 'Atap Balai Desa',
            options: ['4 segitiga saja', '4 segitiga + alas', '2 segitiga saja'],
            answerLabel: '4 segitiga saja',
            placeholder: 'Atau tulis dugaanmu...',
        },
        materi: {
            codeName: 'T.ABCD',
            step1: {
                contextNote: 'Bu Lurah di Jawa Timur memperbaiki atap balai desa berbentuk limas persegi.',
                objects: [
                    { id: 'piramida', name: 'Piramida' },
                    { id: 'atap_limas', name: 'Atap Limas' },
                ],
                questions: [
                    'Apa bedanya dengan limas segitiga?',
                    'Bagaimana bentuk alasnya?',
                    'Berapa sisi tegaknya?',
                ],
                quickAnswers: [
                    'Alasnya segiempat dan 4 sisi tegak',
                    'Alasnya segitiga dan 3 sisi tegak',
                    'Tidak memiliki titik puncak',
                ],
                quickAnswerDetails: [
                    {
                        label: 'Alasnya segiempat dan 4 sisi tegak',
                        isCorrect: true,
                        explanation:
                            'Wah, pilihan kamu benar!! Nah, kenapa jawabanmu benar? Karena nama limas mengikuti bentuk alasnya. Pada limas segiempat, alasnya memiliki 4 sisi sehingga ada 4 sisi tegak berbentuk segitiga yang bertemu di satu puncak.',
                    },
                    {
                        label: 'Alasnya segitiga dan 3 sisi tegak',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah alasnya segiempat dan 4 sisi tegak karena jumlah sisi tegak limas sama dengan jumlah sisi alasnya. Pilihanmu belum tepat karena itu adalah ciri limas segitiga.',
                    },
                    {
                        label: 'Tidak memiliki titik puncak',
                        isCorrect: false,
                        explanation:
                            'Yaahh, jawabanmu kurang tepat nih. Jawaban yang tepat adalah alasnya segiempat dan 4 sisi tegak karena semua sisi tegak limas selalu bertemu di 1 titik puncak (T). Pilihanmu belum tepat karena bangun tanpa satu titik puncak contohnya kubus, balok, atau prisma.',
                    },
                ],
                placeholder: 'Tulis jawaban singkatmu (tidak dinilai)...',
            },
            step2: {
                definition:
                    'Limas segiempat memiliki alas segiempat dan 4 sisi tegak segitiga yang bertemu di satu titik puncak.',
                note: 'Amati diagram limas segiempat T.ABCD (alas persegi) di samping.',
            },
            step3: {
                elements: [
                    {
                        id: 'sisi',
                        label: 'Sisi',
                        count: 5,
                        list: ['ABCD (alas)', 'TAB', 'TBC', 'TCD', 'TDA'],
                        desc: 'Terdiri dari 1 alas segiempat dan 4 sisi tegak segitiga.',
                    },
                    {
                        id: 'rusuk',
                        label: 'Rusuk',
                        count: 8,
                        list: ['AB', 'BC', 'CD', 'DA', 'TA', 'TB', 'TC', 'TD'],
                        desc: '4 rusuk alas persegi dan 4 rusuk tegak menuju titik puncak T.',
                    },
                    {
                        id: 'titik',
                        label: 'Titik Sudut',
                        count: 5,
                        list: ['T', 'A', 'B', 'C', 'D'],
                        desc: '4 titik sudut pada alas ditambah 1 titik puncak T.',
                    },
                    {
                        id: 'diag_bidang',
                        label: 'Diagonal Bidang Alas',
                        count: 2,
                        list: ['AC', 'BD'],
                        desc: 'Dua garis diagonal yang saling berpotongan pada alas persegi ABCD.',
                    },
                    {
                        id: 'bidang_diag',
                        label: 'Bidang Diagonal',
                        count: 2,
                        list: ['TAC', 'TBD'],
                        desc: 'Dua bidang segitiga yang memotong limas dari puncak T melewati diagonal alas.',
                    },
                    {
                        id: 'diag_ruang',
                        label: 'Diagonal Ruang',
                        count: 0,
                        list: ['Tidak memiliki'],
                        desc: 'Limas segiempat tidak memiliki diagonal ruang karena titik puncak T terhubung langsung ke semua titik alas lewat rusuk tegak, sedangkan sesama titik alas berada di satu bidang alas sehingga hanya membentuk rusuk atau diagonal bidang alas (AC dan BD).',
                    },
                ],
            },
            step4: {
                properties: [
                    'Satu alas berbentuk segiempat',
                    'Empat sisi tegak berbentuk segitiga',
                    'Satu titik puncak',
                ],
                comparison: 'Limas berbeda dengan prisma karena berpuncak; namanya selalu mengikuti bentuk alasnya.',
                examplesSort: [
                    { id: 'piramida4', icon: 'piramida', name: 'Piramida', isExample: true, reason: 'Alas segiempat dengan 4 segitiga bertemu di puncak.' },
                    { id: 'atap_limas', icon: 'atap_limas', name: 'Atap Limas', isExample: true, reason: '4 sisi miring segitiga menuju satu puncak.' },
                    { id: 'atap_pelana4', icon: 'pelana', name: 'Atap Pelana', isExample: false, reason: 'Ujung segitiga sejajar (prisma segitiga).' },
                    { id: 'kotak4', icon: 'sepatu', name: 'Kotak Balok', isExample: false, reason: 'Memiliki alas dan tutup datar (balok).' },
                ],
            },
            step7: {
                title: 'Contoh Masalah Nyata (Bu Lurah)',
                story: 'a) Alas persegi 8 cm, tinggi limas 6 cm. b) Limas lain: alas persegi 8 cm, tinggi limas 3 cm, tinggi sisi tegak 5 cm.',
                question: 'Hitung V untuk (a) dan LP untuk (b)!',
                fields: [
                    { key: 'ansA', label: 'a) Volume (cm³)', placeholder: 'Contoh: 128' },
                    { key: 'ansB', label: 'b) Luas Permukaan (cm²)', placeholder: 'Contoh: 144' },
                ],
                steps: [
                    'a) La = 8 × 8 = 64 cm². V = 1/3 × 64 × 6 = 128 cm³.',
                    'b) La = 64 cm². Luas 4 segitiga = 4 × 1/2 × 8 × 5 = 80 cm².',
                    'LP = 64 + 80 = 144 cm².',
                ],
                conclusion: 'a) V = 128 cm³ dan b) LP = 144 cm².',
            },
        },
        discover: {
            tab1Label: '1. Luas Atap',
            tab2Label: '2. Volume & Tinggi',
            lpSteps: [
                { id: 'limas4_tris', visual: 'limas4_net', type: 'number', question: 'Atap balai desa tidak memasang genteng di alasnya. Berapa sisi segitiga yang diberi genteng?', answer: '4', unit: 'segitiga', hint: 'Lihat 4 segitiga yang mengelilingi persegi alas.' },
                { id: 'limas4_one_tri', visual: 'limas4_slant', type: 'choice', question: 'Untuk menghitung luas satu segitiga atap, kita memakai...', options: ['1/2 × alas × tinggi sisi tegak', 'alas × tinggi limas', '1/3 × alas × tinggi'], answerIndex: 0, hint: 'Genteng menempel di permukaan segitiga miring.' },
                { id: 'limas4_roof_rule', visual: 'limas4_net', type: 'choice', question: 'Jadi, luas 4 segitiga atap limas beralas persegi adalah...', options: ['4 × 1/2 × alas × tinggi sisi tegak', 'alas × alas', '1/3 × L alas × t'], answerIndex: 0, hint: 'Ada 4 segitiga kongruen di sekeliling alas persegi.' },
            ],
            volumeSteps: [
                { id: 'limas4_height_diff', type: 'choice', question: 'Tinggi yang dipakai untuk menghitung VOLUME limas adalah...', options: ['Tinggi limas di dalam (pusat alas ke puncak)', 'Tinggi segitiga sisi tegak (miring)', 'Keliling alas'], answerIndex: 0, hint: 'Volume selalu memakai tinggi tegak lurus dari pusat alas ke puncak.' },
                { id: 'limas4_vol_rule', type: 'choice', question: 'Sama seperti limas segitiga, rumus volume limas segiempat adalah...', options: ['L alas × t', '1/3 × L alas × t', '4 × L alas × t'], answerIndex: 1, hint: 'Semua limas bervolume 1/3 × Luas alas × tinggi limas.' },
            ],
            examplesSort: [
                { id: 'piramida4', icon: 'piramida', name: 'Piramida', isExample: true, reason: 'Alas segiempat dengan 4 segitiga bertemu di puncak.' },
                { id: 'atap_limas', icon: 'atap_limas', name: 'Atap Limas', isExample: true, reason: '4 sisi miring segitiga menuju satu puncak.' },
                { id: 'atap_pelana4', icon: 'pelana', name: 'Atap Pelana', isExample: false, reason: 'Ujung segitiga sejajar (prisma segitiga).' },
                { id: 'kotak4', icon: 'sepatu', name: 'Kotak Balok', isExample: false, reason: 'Memiliki alas dan tutup datar (balok).' },
            ],
            summary: {
                elements: ['5 Sisi (1 □ + 4 Δ)', '8 Rusuk (4+4)', '5 Titik Sudut'],
                lpFormula: 'LP = L alas + Σ L tegak',
                lpNote: 'Pakai tinggi sisi tegak (miring)',
                volFormula: 'V = 1/3 × L alas × t',
                volNote: 'Pakai tinggi limas (dalam)',
                relationTitle: 'Nama Limas Mengikuti Alasnya',
                relationVisual: 'limas3_vs_4',
                relationText: 'Alas segitiga → Limas Segitiga; alas segiempat → Limas Segiempat.',
            },
            situationQuiz: [
                {
                    id: 'l4_genteng',
                    icon: 'wrap',
                    title: 'Menghitung luas genteng untuk menutup 4 sisi atap limas segiempat balai desa',
                    answer: 'lp',
                    correctText: 'Benar! Genteng menutupi permukaan luar sisi miring atap (pakai tinggi sisi tegak), jadi yang dicari adalah Luas Permukaan.',
                    wrongText: 'Kurang tepat nih. Genteng dipasang di permukaan luar atap, jadi yang dicari adalah Luas Permukaan.',
                },
                {
                    id: 'l4_udara',
                    icon: 'water',
                    title: 'Menghitung banyak ruang/udara di bawah atap limas segiempat',
                    answer: 'vol',
                    correctText: 'Benar! Ruang di dalam limas dihitung memakai tinggi tegak lurus (tinggi limas) = Volume (V = 1/3 × L alas × t).',
                    wrongText: 'Kurang tepat nih. Udara mengisi ruang di dalam limas, jadi jawabannya Volume.',
                },
                {
                    id: 'l4_bungkus',
                    icon: 'paint',
                    title: 'Membungkus miniatur piramida segiempat dengan kertas emas',
                    answer: 'lp',
                    correctText: 'Benar! Kertas emas melapisi permukaan luar miniatur piramida, jadi yang dicari adalah Luas Permukaan.',
                    wrongText: 'Kurang tepat nih. Kertas hanya menutup bagian permukaan luarnya saja, jadi jawabannya Luas Permukaan.',
                },
                {
                    id: 'l4_wadah',
                    icon: 'cubes',
                    title: 'Menghitung banyak air yang muat di dalam wadah limas segiempat terbalik',
                    answer: 'vol',
                    correctText: 'Benar! Banyak air yang muat di dalam wadah limas menunjukkan kapasitas isi = Volume.',
                    wrongText: 'Kurang tepat nih. Air mengisi ruang bagian dalam wadah, bukan melapisi sisi luarnya. Jadi jawabannya Volume.',
                },
            ],
        },
        reflectPrompt: 'Jelaskan beda tinggi limas dan tinggi sisi tegak serta cara menamai limas dengan bahasamu sendiri.',
    },

    6: {
        name: 'Evaluasi Akhir',
        ready: true,
        discussions: {
            reflect: 'Diskusikan dengan temanmu: bangun ruang mana yang paling menantang dan mengapa?',
        },
        reflectPrompt: 'Tuliskan hal paling penting yang kamu pahami selama petualangan Geoventure.',
    },
}