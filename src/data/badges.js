export const BADGES = [
    {
        id: 'region_1',
        name: 'Penakluk Kubus',
        desc: 'Selesaikan Wilayah 1: Banten (Kubus).',
        icon: 'Box',
        color: 'text-sky-300 border-sky-400/60 bg-sky-500/20',
    },
    {
        id: 'region_2',
        name: 'Penjaga Balok',
        desc: 'Selesaikan Wilayah 2: DKI Jakarta (Balok).',
        icon: 'Package',
        color: 'text-emerald-300 border-emerald-400/60 bg-emerald-500/20',
    },
    {
        id: 'region_3',
        name: 'Penjelajah Prisma',
        desc: 'Selesaikan Wilayah 3: Jawa Barat (Prisma Segitiga).',
        icon: 'Tent',
        color: 'text-amber-300 border-amber-400/60 bg-amber-500/20',
    },
    {
        id: 'region_4',
        name: 'Perajin Lampion',
        desc: 'Selesaikan Wilayah 4: Jawa Tengah (Limas Segitiga).',
        icon: 'Triangle',
        color: 'text-pink-300 border-pink-400/60 bg-pink-500/20',
    },
    {
        id: 'region_5',
        name: 'Arsitek Atap',
        desc: 'Selesaikan Wilayah 5: Jawa Timur (Limas Segiempat).',
        icon: 'Pyramid',
        color: 'text-violet-300 border-violet-400/60 bg-violet-500/20',
    },
    {
        id: 'formula_finder',
        name: 'Penemu Rumus',
        desc: 'Selesaikan tahap Temukan Rumus di salah satu wilayah.',
        icon: 'Lightbulb',
        color: 'text-yellow-300 border-yellow-400/60 bg-yellow-500/20',
    },
    {
        id: 'never_give_up',
        name: 'Pantang Menyerah',
        desc: 'Berhasil menjawab benar semua setelah sebelumnya salah.',
        icon: 'Flame',
        color: 'text-orange-300 border-orange-400/60 bg-orange-500/20',
    },
    {
        id: 'java_savior',
        name: 'Penyelamat Jawa',
        desc: 'Selesaikan Evaluasi Akhir di DI Yogyakarta.',
        icon: 'Crown',
        color: 'text-rose-300 border-rose-400/60 bg-rose-500/20',
    },
]

export function getBadgeById(id) {
    return BADGES.find((b) => b.id === id) || null
}