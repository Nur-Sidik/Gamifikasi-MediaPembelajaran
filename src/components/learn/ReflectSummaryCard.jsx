import { Sparkles, CheckCircle2 } from 'lucide-react'

function ShapeSummarySvg({ levelId }) {
    if (levelId === 1) {
        return (
            <svg viewBox="0 0 180 155" className="w-40 h-36 shrink-0">
                <polygon points="36,52 106,52 138,26 68,26" fill="rgba(125,211,252,0.9)" stroke="#ffffff" strokeWidth="2.5" />
                <rect x="36" y="52" width="70" height="70" fill="rgba(56,189,248,0.82)" stroke="#ffffff" strokeWidth="2.5" />
                <polygon points="106,52 138,26 138,96 106,122" fill="rgba(2,132,199,0.88)" stroke="#ffffff" strokeWidth="2.5" />
                <line x1="36" y1="52" x2="68" y2="26" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeDasharray="5 4" />
                <text x="71" y="142" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="800">rusuk = s</text>
            </svg>
        )
    }
    if (levelId === 2) {
        return (
            <svg viewBox="0 0 200 150" className="w-44 h-36 shrink-0">
                <polygon points="24,54 128,54 166,26 62,26" fill="rgba(110,231,183,0.9)" stroke="#ffffff" strokeWidth="2.5" />
                <rect x="24" y="54" width="104" height="56" fill="rgba(16,185,129,0.82)" stroke="#ffffff" strokeWidth="2.5" />
                <polygon points="128,54 166,26 166,82 128,110" fill="rgba(5,150,105,0.88)" stroke="#ffffff" strokeWidth="2.5" />
                <text x="76" y="129" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="800">p</text>
                <text x="157" y="108" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="800">l</text>
                <text x="178" y="58" textAnchor="middle" fill="#f9a8d4" fontSize="14" fontWeight="800">t</text>
            </svg>
        )
    }
    if (levelId === 3) {
        return (
            <svg viewBox="0 0 200 150" className="w-44 h-36 shrink-0">
                <polygon points="24,118 68,42 112,118" fill="rgba(56,189,248,0.88)" stroke="#ffffff" strokeWidth="2.5" />
                <polygon points="68,42 146,24 182,98 112,118" fill="rgba(251,191,36,0.85)" stroke="#ffffff" strokeWidth="2.5" />
                <text x="68" y="102" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">Alas Δ</text>
                <text x="152" y="126" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800">t prisma</text>
            </svg>
        )
    }
    if (levelId === 4) {
        return (
            <svg viewBox="0 0 185 150" className="w-40 h-36 shrink-0">
                <polygon points="94,18 32,116 108,132" fill="rgba(244,114,182,0.82)" stroke="#ffffff" strokeWidth="2.5" />
                <polygon points="94,18 108,132 156,96" fill="rgba(219,39,119,0.75)" stroke="#ffffff" strokeWidth="2.5" />
                <line x1="32" y1="116" x2="156" y2="96" stroke="#fde047" strokeWidth="2" strokeDasharray="5 4" />
                <circle cx="94" cy="18" r="5" fill="#fde047" />
                <text x="94" y="146" textAnchor="middle" fill="#fbcfe8" fontSize="13" fontWeight="800">T (Puncak)</text>
            </svg>
        )
    }
    if (levelId === 5) {
        return (
            <svg viewBox="0 0 190 150" className="w-40 h-36 shrink-0">
                <polygon points="96,18 28,116 112,130" fill="rgba(167,139,250,0.85)" stroke="#ffffff" strokeWidth="2.5" />
                <polygon points="96,18 112,130 162,98" fill="rgba(124,58,237,0.82)" stroke="#ffffff" strokeWidth="2.5" />
                <line x1="96" y1="18" x2="96" y2="108" stroke="#22d3ee" strokeWidth="3.5" strokeDasharray="5 3" />
                <circle cx="96" cy="18" r="5" fill="#fde047" />
                <text x="96" y="145" textAnchor="middle" fill="#ddd6fe" fontSize="13" fontWeight="800">t limas (biru)</text>
            </svg>
        )
    }
    return (
        <svg viewBox="0 0 210 140" className="w-48 h-32 shrink-0">
            <rect x="18" y="54" width="46" height="46" fill="#38bdf8" stroke="#fff" strokeWidth="2.2" />
            <rect x="76" y="60" width="60" height="40" fill="#10b981" stroke="#fff" strokeWidth="2.2" />
            <polygon points="148,100 174,38 200,100" fill="#a78bfa" stroke="#fff" strokeWidth="2.2" />
            <text x="41" y="120" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="800">Kubus</text>
            <text x="106" y="120" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="800">Balok</text>
            <text x="174" y="120" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="800">Limas</text>
        </svg>
    )
}

const REFLECT_SUMMARIES = {
    1: {
        title: 'Rangkuman Kubus',
        accent: 'border-sky-400/60 bg-sky-500/10',
        points: [
            'Kubus punya 6 sisi persegi yang sama besar, 12 rusuk sama panjang, dan 8 titik sudut.',
            'Luas permukaan = 6 × s × s (banyak bahan untuk menutup seluruh sisi).',
            'Volume = s × s × s (banyak isi yang bisa ditampung).',
            'Contoh di sekitar kita: dadu, rubik, kotak kado kubus.',
        ],
    },
    2: {
        title: 'Rangkuman Balok',
        accent: 'border-emerald-400/60 bg-emerald-500/10',
        points: [
            'Balok punya 6 sisi persegi panjang (3 pasang berhadapan sama besar), 12 rusuk (p, l, t), dan 8 titik sudut.',
            'Luas permukaan = 2 × (p·l + p·t + l·t) (menutup ketiga pasang sisi luar).',
            'Volume = p × l × t (ingat: 1 liter = 1.000 cm³).',
            'Contoh di sekitar kita: akuarium, kardus sepatu, peti, lemari.',
        ],
    },
    3: {
        title: 'Rangkuman Prisma Segitiga',
        accent: 'border-amber-400/60 bg-amber-500/10',
        points: [
            'Prisma segitiga punya 5 sisi (2 segitiga alas & tutup yang kongruen serta sejajar + 3 persegi panjang sisi tegak), 9 rusuk, dan 6 titik sudut.',
            'Luas permukaan = (2 × L alas) + (K alas × t).',
            'Volume = L alas × t (posisi rebah tidak mengubah alas maupun tinggi prisma).',
            'Contoh di sekitar kita: tenda segitiga, atap pelana, kemasan cokelat segitiga.',
        ],
    },
    4: {
        title: 'Rangkuman Limas Segitiga',
        accent: 'border-pink-400/60 bg-pink-500/10',
        points: [
            'Limas segitiga punya 4 sisi segitiga (1 alas + 3 sisi tegak menuju satu puncak), 6 rusuk (3 alas + 3 tegak), dan 4 titik sudut.',
            'Luas permukaan = L alas + jumlah L sisi tegak.',
            'Volume = 1/3 × L alas × t (3 kali tuangan limas memenuhi 1 prisma beralas & bertinggi sama).',
            'Contoh di sekitar kita: lampion segitiga, kemasan limas segitiga, miniatur piramida segitiga.',
        ],
    },
    5: {
        title: 'Rangkuman Limas Segiempat',
        accent: 'border-violet-400/60 bg-violet-500/10',
        points: [
            'Limas segiempat punya 5 sisi (1 alas segiempat + 4 sisi tegak segitiga menuju satu puncak), 8 rusuk (4 alas + 4 tegak), dan 5 titik sudut.',
            'Luas permukaan = L alas + jumlah L sisi tegak (pakai tinggi sisi tegak/miring).',
            'Volume = 1/3 × L alas × t (pakai tinggi limas tegak lurus di dalam bangun).',
            'Contoh di sekitar kita: atap limas balai desa, piramida Mesir.',
        ],
    },
    6: {
        title: 'Rangkuman Gabungan Bangun Ruang Sisi Datar',
        accent: 'border-rose-400/60 bg-rose-500/10',
        points: [
            'Kubus & Balok termasuk prisma segiempat: V = L alas × t.',
            'Prisma Segitiga selalu punya alas dan tutup segitiga yang kongruen & sejajar.',
            'Semua Limas punya satu titik puncak sehingga V = 1/3 × L alas × t.',
            'Luas permukaan menghitung total luas seluruh sisi yang tertutup saja (perhatikan sisi yang terbuka).',
        ],
    },
}

export default function ReflectSummaryCard({ levelId = 1 }) {
    const data = REFLECT_SUMMARIES[levelId] || REFLECT_SUMMARIES[1]

    return (
        <div className={`rounded-2xl border-2 p-4 flex flex-row items-center gap-5 ${data.accent}`}>
            <div className="rounded-xl bg-slate-950/55 border border-white/15 p-2 flex items-center justify-center shrink-0">
                <ShapeSummarySvg levelId={levelId} />
            </div>

            <div className="flex-1 min-w-0 space-y-2">
                <div className="inline-flex items-center gap-2 text-2xl font-extrabold text-amber-300">
                    <Sparkles className="w-6 h-6 shrink-0" />
                    <span>{data.title}</span>
                </div>
                <ul className="space-y-1.5">
                    {data.points.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-lg font-bold text-white/95 leading-snug">
                            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-1" />
                            <span>{pt}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}