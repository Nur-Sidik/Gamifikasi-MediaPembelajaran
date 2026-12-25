const N = (text) => ({ speaker: 'Narator', role: 'narrator', text })
const Putri = (text) => ({ speaker: 'Putri Sekar', role: 'princess', text })
const Peri = (text, choices) => ({ speaker: 'Peri Lila', role: 'fairy', text, ...(choices && { choices }) })
const Warga = (speaker, text) => ({ speaker, role: 'villager', text })
const Monster = (speaker, text) => ({ speaker, role: 'monster', text })
const Raja = (text) => ({ speaker: 'Raja Geometri', role: 'boss', text })

export const LEVEL_STORIES = {
    1: [
        N('Sore itu hujan baru saja reda. Kamu sedang merapikan meja belajar ketika kotak pensilmu tiba-tiba bergetar, lalu memancarkan cahaya biru.'),
        Peri('Aduh! Sempit sekali di dalam sini! Eh... kamu bisa melihatku? Syukurlah. Aku Lila, dan aku sudah mencarimu ke mana-mana.'),
        N('Belum sempat kamu menjawab, lantai kamar seperti berputar. Saat membuka mata, kamu sudah berdiri di depan gerbang batu di ujung barat Pulau Jawa.'),
        Putri('Maaf kami membawamu tanpa permisi. Aku Sekar. Lihatlah desa itu. Sejak para monster datang, warga tak lagi mengenali bentuk benda di sekitarnya.'),
        Warga('Bu Ratna', 'Besok anak saya ulang tahun, Nak. Saya cuma ingin membungkus hadiahnya. Tapi kertasnya selalu kurang, padahal sudah saya kira-kira.'),
        N('Suara Bu Ratna bergetar. Di tangannya ada sobekan kertas kado, dan di dekat kakinya sebuah kotak kecil yang belum terbungkus.'),
        Peri('Kasihan sekali... Coba perhatikan kotak itu. Semua sisinya tampak persegi. Menurutmu, cukupkah kita hanya mengira-ngira?', [
            { label: 'Cukup', reply: 'Kadang cukup. Tapi Bu Ratna sudah mencobanya dan kertasnya terbuang. Apa yang bisa kita ukur?' },
            { label: 'Harus diukur', reply: 'Setuju. Lalu bagian mana yang kamu ukur? Cukup satu rusuk, atau semuanya?' },
        ]),
        N('Tiba-tiba tanah berguncang pelan. Dari balik gerbang, sebongkah lendir biru berbentuk dadu melompat-lompat mendekat.'),
        Monster('Slime Kubik', 'Blup! Siapa berani mendekati gerbangku? Dulu anak-anak suka menghitung sisiku. Sekarang menoleh pun tidak!'),
        Putri('Jadi kamu mengacaukan desa karena merasa dilupakan?'),
        Monster('Slime Kubik', 'M-mungkin... Blup! Pokoknya, buktikan kalian masih mengenalku. Kalau bisa, gerbang ini kubuka.'),
        Peri('Kamu dengar itu? Tarik napas dulu. Kita amati tubuhnya pelan-pelan: sisinya, rusuknya, titik sudutnya. Aku di sampingmu.'),
    ],
    2: [
        N('Gerbang Banten terbuka. Slime Kubik bahkan melambaikan tangan, atau sesuatu yang mirip tangan, saat kalian berangkat ke Jakarta.'),
        N('Kota itu panas sekali. Di sebuah gang, orang-orang antre membawa ember kosong. Tak seorang pun tahu berapa air yang tersisa.'),
        Warga('Dika', 'Kak, aku belum mandi dari kemarin. Kata Bapak airnya harus dibagi. Tapi baginya gimana kalau isinya saja tidak tahu?'),
        N('Kamu ikut mengintip ke dalam bak penampungan. Airnya tidak penuh. Bayanganmu bergoyang jauh di bawah bibir bak.'),
        Putri('Di istana, aku tak pernah memikirkan dari mana airku datang. Rupanya satu ember pun sangat berarti di sini.'),
        Monster('Golem Kotak', 'GRUDUK. Bak itu aku yang jaga. Kalian manusia membuang air sesukanya, lalu bingung saat habis.'),
        Peri('Hmm, ucapannya ada benarnya. Menurutmu, siapa yang perlu mengubah kebiasaan?', [
            { label: 'Semua warga', reply: 'Gotong royong memang penting. Kebiasaan kecil apa yang bisa dimulai setiap rumah?' },
            { label: 'Diriku dulu', reply: 'Berani sekali mengakuinya. Coba ingat, kapan terakhir kamu membiarkan keran terbuka?' },
        ]),
        Monster('Golem Kotak', 'Omongan saja tidak mengisi bak. Panjang, lebar, tinggiku berbeda. Hitung dengan benar, baru aku percaya.'),
        Warga('Dika', 'Kakak bisa, kan? Aku bantu pegang meterannya!'),
        N('Dika menyodorkan meteran tua yang ujungnya sudah bengkok, lalu menatapmu penuh harap.'),
    ],
    3: [
        N('Perjalanan berlanjut ke pegunungan Jawa Barat. Kabut turun cepat, dan jari-jarimu mulai terasa kaku.'),
        Warga('Pak Asep', 'Tenda kami hilang semua. Malam nanti dingin sekali, sementara kain yang tersisa cuma satu gulung.'),
        Putri('Kalau kita salah memotong, kainnya tidak bisa disambung seperti semula. Kita hanya punya satu kesempatan.'),
        N('Kamu memungut dua ranting dan menyusunnya membentuk segitiga. Pak Asep mengangguk. Seperti itulah ujung tendanya dulu.'),
        Monster('Penjaga Prisma', 'Hoo... ada yang mulai menggambar. Tapi tahukah kalian mana alasku? Banyak yang tertipu karena aku sering rebahan.'),
        Peri('Jangan langsung percaya pada posisinya. Kalau dua ujungnya segitiga yang sama, apa nama kedua sisi itu menurutmu?', [
            { label: 'Alas dan tutup', reply: 'Coba buktikan: apakah keduanya sama bentuk, sama besar, dan saling berhadapan?' },
            { label: 'Sisi tegak', reply: 'Hmm, coba putar tendanya dalam pikiranmu. Sisi tegak prisma biasanya berbentuk apa?' },
        ]),
        Warga('Pak Asep', 'Buat yang lega ya, Nak. Tapi jangan boros. Anak saya tiga, semuanya tidur seperti baling-baling.'),
        N('Untuk pertama kalinya sejak pagi, kalian tertawa. Lalu angin bertiup lebih kencang, mengingatkan bahwa malam hampir tiba.'),
        Peri('Lega di dalam, hemat di luar. Dua hal itu dihitung dengan cara berbeda. Ayo kita selidiki.'),
    ],
    4: [
        N('Di sebuah desa di Jawa Tengah, malam terasa terlalu gelap. Biasanya lampion berjajar di sepanjang jalan untuk menyambut panen.'),
        Warga('Mbah Darmi', 'Lima puluh tahun saya membuat lampion, Le, Nduk. Sekarang memandang rangkanya saja saya bingung.'),
        N('Mbah Darmi memangku seikat kawat. Tangannya keriput dan sedikit gemetar. Ia mencoba menekuknya, lalu meluruskannya lagi.'),
        Monster('Roh Piramid Tiga', 'Wuuu... Tiap tahun kalian mengagumi cahayanya. Adakah yang mengagumi bentuk yang menahannya?'),
        Putri('Kami akan mempelajarinya. Tapi tolong, jangan ambil pekerjaan yang dicintai Mbah Darmi.'),
        Peri('Mbah, bolehkah kami membantu? Teman, menurutmu kita mulai dari mana?', [
            { label: 'Amati rangka', reply: 'Bagus. Hitung batang di bawah, lalu batang yang naik ke puncak. Jangan ada yang terhitung dua kali.' },
            { label: 'Langsung potong', reply: 'Semangatmu hebat! Tapi kawatnya terbatas. Apa yang perlu kita tahu sebelum memotong?' },
        ]),
        Warga('Mbah Darmi', 'Pelan-pelan saja. Salah itu biasa. Dulu lampion pertama Mbah miringnya bukan main.'),
        N('Kamu duduk di sampingnya. Satu per satu, kawat itu mulai menemukan bentuknya kembali.'),
    ],
    5: [
        N('Angin kencang menyambut kalian di Jawa Timur. Balai desa, tempat warga biasa berkumpul, berdiri tanpa separuh atapnya.'),
        Warga('Bu Lurah', 'Uang kas kami tidak banyak. Kalau gentengnya kurang, pekerjaan berhenti. Kalau kelebihan, jatah buku anak-anak terpakai.'),
        Putri('Aku bisa meminta istana mengirim genteng sebanyak-banyaknya...'),
        Peri('Niatmu baik, Sekar. Tapi apakah sebanyak-banyaknya sama dengan secukupnya?', [
            { label: 'Sama saja', reply: 'Yang penting tidak kurang, ya? Coba pikirkan, ke mana perginya sisa genteng dan uangnya?' },
            { label: 'Berbeda', reply: 'Betul. Lalu bagaimana menentukan yang cukup? Bagian atap mana saja yang perlu ditutup?' },
        ]),
        N('Putri Sekar terdiam. Ia menggulung lengan bajunya, mengambil kapur, lalu berjongkok menggambar atap di lantai bersama warga.'),
        Monster('Titan Limas', 'HAHA! Gambar saja terus! Banyak yang keliru mengira tinggiku sama dengan tinggi sisi miringku.'),
        Peri('Dengar itu? Ia baru saja memberi petunjuk tanpa sengaja. Amati model 3D-nya baik-baik.'),
        Putri('Dulu aku mengira kamulah yang harus menyelamatkan kami. Sekarang aku ingin ikut menghitung.'),
    ],
    6: [
        N('Yogyakarta. Langit berwarna jingga ketika kalian tiba di depan tangga menuju singgasana. Di saku, meteran pemberian Dika masih tersimpan.'),
        Raja('Jadi ini penjelajah yang membuat penjagaku luluh. Katakan, untuk apa manusia mengingat bentuk dan angka?'),
        Peri('Jawablah dengan caramu sendiri. Setelah semua yang kamu lihat, apa gunanya?', [
            { label: 'Agar nilai bagus', reply: 'Jujur sekali. Tapi ingat Bu Ratna dan Dika. Adakah manfaat lain di luar nilai?' },
            { label: 'Menolong sesama', reply: 'Kamu sudah membuktikannya. Di rumahmu sendiri, masalah apa yang bisa dibantu dengan berhitung?' },
        ]),
        Raja('Orang menghafal rumusku, lalu melupakannya setelah ujian. Aku lelah hanya menjadi deretan angka di kertas.'),
        Putri('Kami pun pernah begitu. Lalu kami bertemu kado, bak air, tenda, lampion, dan atap. Ternyata kamu ada di mana-mana.'),
        N('Raja Geometri lama terdiam. Perlahan ia bangkit, dan bangun-bangun ruang di sekelilingnya mulai berputar.'),
        Raja('Kalau begitu, buktikan. Bukan seberapa cepat kamu menjawab, melainkan seberapa dalam kamu mengerti.'),
        N('Lila hinggap di bahumu. "Takut?" bisiknya. Sedikit. Tetapi kali ini kamu tahu harus mulai dari mana: pahami dulu masalahnya.'),
    ],
}