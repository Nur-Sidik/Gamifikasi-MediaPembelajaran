import { useEffect, useState } from 'react'
import { CheckCircle2, Lock, Sparkles, Droplets, Box } from 'lucide-react'
import { playSound } from '../../utils/sound'

// ==================== VISUAL LANGKAH LUAS/RANGKA ====================
function StepVisualSvg({ visual }) {
    if (visual === 'balok_pairs' || visual === 'balok_dims') {
        return (
            <svg viewBox="0 0 280 185" className="w-full max-w-[280px] h-auto">
                <rect x="85" y="12" width="84" height="38" rx="4" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                <rect x="34" y="54" width="46" height="58" rx="4" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                <rect x="85" y="54" width="84" height="58" rx="4" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
                <rect x="174" y="54" width="46" height="58" rx="4" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                <rect x="225" y="54" width="48" height="58" rx="4" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
                <rect x="85" y="116" width="84" height="38" rx="4" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                <text x="127" y="88" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">p×l</text>
                <text x="127" y="36" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800">p×t</text>
                <text x="57" y="88" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800">l×t</text>
            </svg>
        )
    }

    if (visual === 'prisma_base') {
        return (
            <svg viewBox="0 0 260 175" className="w-full max-w-[260px] h-auto">
                <polygon points="35,140 85,55 135,140" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                <polygon points="85,55 180,38 228,122 135,140" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                <text x="85" y="122" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">Alas Δ</text>
            </svg>
        )
    }

    if (visual === 'prisma_strip' || visual === 'prisma_lp') {
        return (
            <svg viewBox="0 0 290 185" className="w-full max-w-[285px] h-auto">
                <polygon points="110,48 180,48 145,10" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                <rect x="40" y="52" width="70" height="82" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                <rect x="110" y="52" width="70" height="82" fill="#fbbf24" stroke="#fff" strokeWidth="2.5" />
                <rect x="180" y="52" width="70" height="82" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                <polygon points="110,138 180,138 145,176" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                <text x="145" y="99" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">K alas × t</text>
            </svg>
        )
    }

    if (visual === 'limas3_edges' || visual === 'limas3_wire' || visual === 'limas3_faces') {
        return (
            <svg viewBox="0 0 260 190" className="w-full max-w-[250px] h-auto">
                <polygon points="130,22 50,152 155,172" fill="rgba(244,114,182,0.3)" />
                <polygon points="130,22 155,172 218,125" fill="rgba(244,114,182,0.2)" />
                <line x1="50" y1="152" x2="155" y2="172" stroke="#34d399" strokeWidth="6" />
                <line x1="155" y1="172" x2="218" y2="125" stroke="#34d399" strokeWidth="6" />
                <line x1="50" y1="152" x2="218" y2="125" stroke="#34d399" strokeWidth="4" strokeDasharray="6 5" />
                <line x1="130" y1="22" x2="50" y2="152" stroke="#fbbf24" strokeWidth="6" />
                <line x1="130" y1="22" x2="155" y2="172" stroke="#fbbf24" strokeWidth="6" />
                <line x1="130" y1="22" x2="218" y2="125" stroke="#fbbf24" strokeWidth="6" />
                <text x="130" y="188" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="800">3 alas (hijau) + 3 tegak (kuning)</text>
            </svg>
        )
    }

    if (visual === 'limas4_slant') {
        return (
            <svg viewBox="0 0 250 185" className="w-full max-w-[240px] h-auto">
                <polygon points="45,155 205,155 125,25" fill="rgba(167,139,250,0.75)" stroke="#fff" strokeWidth="3" />
                <line x1="125" y1="25" x2="125" y2="155" stroke="#fde047" strokeWidth="4" strokeDasharray="6 4" />
                <text x="125" y="176" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">alas</text>
                <text x="172" y="102" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="800">t sisi tegak</text>
            </svg>
        )
    }

    return (
        <svg viewBox="0 0 260 205" className="w-full max-w-[240px] h-auto">
            <rect x="92" y="65" width="76" height="76" fill="rgba(124,58,237,0.45)" stroke="#fff" strokeWidth="2.5" />
            <polygon points="92,65 168,65 130,12" fill="#a78bfa" stroke="#fff" strokeWidth="2.5" />
            <polygon points="92,141 168,141 130,194" fill="#a78bfa" stroke="#fff" strokeWidth="2.5" />
            <polygon points="92,65 92,141 36,103" fill="#c4b5fd" stroke="#fff" strokeWidth="2.5" />
            <polygon points="168,65 168,141 224,103" fill="#c4b5fd" stroke="#fff" strokeWidth="2.5" />
            <text x="130" y="108" textAnchor="middle" fill="#e9d5ff" fontSize="14" fontWeight="800">Alas</text>
        </svg>
    )
}

// ==================== SIMULASI VOLUME KHUSUS TIAP WILAYAH ====================
function VolumeSimulation({ levelId, layers, setLayers, pours, setPours, muted }) {
    if (levelId === 2) {
        // Balok: susun kubus satuan 4 × 3 × layers
        const cubes = []
        for (let z = 0; z < layers; z += 1) {
            for (let y = 0; y < 3; y += 1) {
                for (let x = 0; x < 4; x += 1) {
                    const isoX = 128 + (x - y) * 22
                    const isoY = 148 + (x + y) * 11 - z * 22
                    cubes.push({ key: `${x}-${y}-${z}`, isoX, isoY })
                }
            }
        }
        return (
            <div className="w-5/12 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col items-center justify-between">
                <div className="inline-flex items-center gap-2 text-lg font-extrabold text-emerald-300">
                    <Box className="w-5 h-5" />
                    {layers} lapis (4×3) = <span className="text-amber-300">{layers * 12} kubus</span>
                </div>
                <svg viewBox="0 0 280 205" className="w-full max-w-[270px] h-auto">
                    {cubes.map((c) => (
                        <g key={c.key}>
                            <polygon points={`${c.isoX},${c.isoY - 11} ${c.isoX + 22},${c.isoY} ${c.isoX},${c.isoY + 11} ${c.isoX - 22},${c.isoY}`} fill="#6ee7b7" stroke="#0f172a" strokeWidth="1.2" />
                            <polygon points={`${c.isoX - 22},${c.isoY} ${c.isoX},${c.isoY + 11} ${c.isoX},${c.isoY + 33} ${c.isoX - 22},${c.isoY + 22}`} fill="#10b981" stroke="#0f172a" strokeWidth="1.2" />
                            <polygon points={`${c.isoX + 22},${c.isoY} ${c.isoX},${c.isoY + 11} ${c.isoX},${c.isoY + 33} ${c.isoX + 22},${c.isoY + 22}`} fill="#059669" stroke="#0f172a" strokeWidth="1.2" />
                        </g>
                    ))}
                </svg>
                <div className="grid grid-cols-3 gap-2 w-full">
                    {[1, 2, 3].map((n) => (
                        <button
                            key={n}
                            type="button"
                            onClick={() => { setLayers(n); playSound('click', muted) }}
                            className={`min-h-[48px] rounded-xl font-extrabold text-lg border-2 active:scale-95 ${layers === n ? 'bg-emerald-400 text-slate-950 border-white' : 'bg-white/10 text-white border-white/20'
                                }`}
                        >
                            {n} Lapis
                        </button>
                    ))}
                </div>
            </div>
        )
    }

    if (levelId === 3) {
        // Prisma: tumpuk lapisan segitiga setinggi t
        return (
            <div className="w-5/12 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col items-center justify-between">
                <div className="text-lg font-extrabold text-amber-300">
                    Tumpukan Alas Segitiga: t = {layers} lapis
                </div>
                <svg viewBox="0 0 260 205" className="w-full max-w-[250px] h-auto">
                    {Array.from({ length: layers }).map((_, idx) => {
                        const offsetY = 148 - idx * 34
                        return (
                            <g key={idx}>
                                <polygon points={`50,${offsetY} 210,${offsetY} 130,${offsetY - 38}`} fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
                                <rect x="50" y={offsetY} width="160" height="24" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
                            </g>
                        )
                    })}
                </svg>
                <div className="grid grid-cols-3 gap-2 w-full">
                    {[1, 2, 3].map((n) => (
                        <button
                            key={n}
                            type="button"
                            onClick={() => { setLayers(n); playSound('click', muted) }}
                            className={`min-h-[48px] rounded-xl font-extrabold text-lg border-2 active:scale-95 ${layers === n ? 'bg-amber-400 text-slate-950 border-white' : 'bg-white/10 text-white border-white/20'
                                }`}
                        >
                            t = {n}
                        </button>
                    ))}
                </div>
            </div>
        )
    }

    if (levelId === 4) {
        // Limas Segitiga: animasi menuang isi limas ke prisma (3 kali sampai penuh!)
        const fillH = Math.round((pours / 3) * 108)
        return (
            <div className="w-5/12 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col items-center justify-between">
                <div className="inline-flex items-center gap-2 text-lg font-extrabold text-pink-300">
                    <Droplets className="w-5 h-5" />
                    Tuangan ke Prisma: <span className="text-amber-300">{pours} / 3</span>
                </div>
                <svg viewBox="0 0 300 190" className="w-full max-w-[290px] h-auto">
                    {/* Wadah Limas di Kiri */}
                    <polygon points="65,42 22,155 108,155" fill="rgba(244,114,182,0.8)" stroke="#fff" strokeWidth="3" />
                    <text x="65" y="178" textAnchor="middle" fill="#fbcfe8" fontSize="15" fontWeight="800">Limas</text>

                    {/* Panah tuang */}
                    <line x1="112" y1="88" x2="156" y2="88" stroke="#fde047" strokeWidth="4" strokeDasharray="6 4" />
                    <polygon points="164,88 152,80 152,96" fill="#fde047" />

                    {/* Wadah Prisma di Kanan (alas & tinggi sama) */}
                    <rect x="176" y="45" width="96" height="108" fill="rgba(255,255,255,0.1)" stroke="#fff" strokeWidth="3" />
                    {/* Air terisi */}
                    <rect
                        x="179"
                        y={153 - fillH}
                        width="90"
                        height={fillH}
                        fill="#38bdf8"
                        style={{ transition: 'all 0.4s ease' }}
                    />
                    <line x1="176" y1="117" x2="272" y2="117" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
                    <line x1="176" y1="81" x2="272" y2="81" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
                    <text x="224" y="178" textAnchor="middle" fill="#7dd3fc" fontSize="15" fontWeight="800">
                        Prisma ({Math.round((pours / 3) * 100)}%)
                    </text>
                </svg>
                <div className="grid grid-cols-2 gap-2.5 w-full">
                    <button
                        type="button"
                        onClick={() => {
                            const next = pours >= 3 ? 3 : pours + 1
                            setPours(next)
                            playSound(next === 3 ? 'success' : 'correct', muted)
                        }}
                        className="min-h-[48px] rounded-xl bg-sky-400 text-slate-950 font-extrabold text-lg active:scale-95"
                    >
                        {pours >= 3 ? 'Sudah Penuh!' : 'Tuang ke Prisma'}
                    </button>
                    <button
                        type="button"
                        onClick={() => { setPours(0); playSound('click', muted) }}
                        className="min-h-[48px] rounded-xl bg-white/15 text-white font-bold text-lg active:scale-95"
                    >
                        Kosongkan
                    </button>
                </div>
            </div>
        )
    }

    // Limas Segiempat: visual 2 tinggi
    return (
        <div className="w-5/12 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col items-center justify-center gap-3">
            <p className="text-lg font-extrabold text-violet-300">Tinggi Limas (Biru) vs Miring (Kuning)</p>
            <svg viewBox="0 0 280 200" className="w-full max-w-[270px] h-auto">
                <polygon points="50,165 190,165 235,125 95,125" fill="rgba(124,58,237,0.35)" stroke="#c4b5fd" strokeWidth="2.5" />
                <line x1="142" y1="22" x2="50" y2="165" stroke="#fff" strokeWidth="2.5" />
                <line x1="142" y1="22" x2="190" y2="165" stroke="#fff" strokeWidth="2.5" />
                <line x1="142" y1="22" x2="235" y2="125" stroke="#fff" strokeWidth="2.5" />
                <line x1="142" y1="22" x2="142" y2="145" stroke="#22d3ee" strokeWidth="5" strokeDasharray="6 4" />
                <line x1="142" y1="22" x2="212" y2="145" stroke="#facc15" strokeWidth="5" />
                <text x="98" y="102" textAnchor="middle" fill="#67e8f9" fontSize="14" fontWeight="800">t (Volume)</text>
                <text x="220" y="92" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="800">t tegak</text>
            </svg>
        </div>
    )
}

// ==================== IKON BENDA CONTOH / BUKAN CONTOH ====================
function MiniObjIcon({ icon }) {
    if (icon === 'akuarium' || icon === 'sepatu') {
        return (
            <svg viewBox="0 0 100 80" className="w-20 h-16 shrink-0">
                <polygon points="12,30 68,30 88,16 32,16" fill={icon === 'akuarium' ? '#67e8f9' : '#fdba74'} stroke="#0f172a" strokeWidth="2.2" />
                <rect x="12" y="30" width="56" height="32" fill={icon === 'akuarium' ? '#22d3ee' : '#fb923c'} stroke="#0f172a" strokeWidth="2.2" />
                <polygon points="68,30 88,16 88,48 68,62" fill={icon === 'akuarium' ? '#0891b2' : '#ea580c'} stroke="#0f172a" strokeWidth="2.2" />
            </svg>
        )
    }
    if (icon === 'lemari') {
        return (
            <svg viewBox="0 0 90 84" className="w-20 h-16 shrink-0">
                <rect x="22" y="12" width="38" height="62" fill="#d97706" stroke="#0f172a" strokeWidth="2.2" />
                <polygon points="60,12 74,4 74,66 60,74" fill="#92400e" stroke="#0f172a" strokeWidth="2.2" />
                <line x1="41" y1="12" x2="41" y2="74" stroke="#0f172a" strokeWidth="2" />
            </svg>
        )
    }
    if (icon === 'tenda' || icon === 'pelana' || icon === 'kemasan3') {
        return (
            <svg viewBox="0 0 100 80" className="w-20 h-16 shrink-0">
                <polygon points="14,62 42,20 70,62" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.2" />
                <polygon points="42,20 74,14 94,54 70,62" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.2" />
            </svg>
        )
    }
    if (icon === 'bola') {
        return (
            <svg viewBox="0 0 84 84" className="w-20 h-16 shrink-0">
                <circle cx="42" cy="42" r="28" fill="#fb7185" stroke="#0f172a" strokeWidth="2.5" />
                <ellipse cx="42" cy="42" rx="28" ry="10" fill="none" stroke="#fff" strokeWidth="2" />
            </svg>
        )
    }
    if (icon === 'kerucut') {
        return (
            <svg viewBox="0 0 88 84" className="w-20 h-16 shrink-0">
                <polygon points="44,10 18,64 70,64" fill="#fb923c" stroke="#0f172a" strokeWidth="2.2" />
                <ellipse cx="44" cy="64" rx="26" ry="8" fill="#ea580c" stroke="#0f172a" strokeWidth="2.2" />
            </svg>
        )
    }
    return (
        <svg viewBox="0 0 96 84" className="w-20 h-16 shrink-0">
            <polygon points="48,10 16,64 52,74" fill="#c084fc" stroke="#0f172a" strokeWidth="2.2" />
            <polygon points="48,10 52,74 82,58" fill="#9333ea" stroke="#0f172a" strokeWidth="2.2" />
        </svg>
    )
}

// ==================== KARTU RANGKUMAN BERGAMBAR (WILAYAH 2-5) ====================
function RelationDiagram({ type }) {
    if (type === 'kubus_balok') {
        return (
            <svg viewBox="0 0 360 125" className="w-full max-w-[350px] h-auto">
                <rect x="26" y="42" width="52" height="52" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                <text x="52" y="112" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">Kubus (s=s=s)</text>
                <line x1="100" y1="68" x2="175" y2="68" stroke="#fde047" strokeWidth="4" strokeDasharray="6 4" />
                <polygon points="184,68 172,60 172,76" fill="#fde047" />
                <rect x="200" y="48" width="118" height="46" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
                <text x="259" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="800">Balok (p, l, t)</text>
            </svg>
        )
    }
    if (type === 'prisma_kubus') {
        return (
            <svg viewBox="0 0 360 125" className="w-full max-w-[350px] h-auto">
                <rect x="24" y="38" width="60" height="56" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
                <text x="54" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="800">Prisma □ (Balok)</text>
                <text x="148" y="72" textAnchor="middle" fill="#fde047" fontSize="18" fontWeight="800">↔</text>
                <polygon points="215,92 255,34 295,92" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                <text x="255" y="112" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800">Prisma Δ (Segitiga)</text>
            </svg>
        )
    }
    if (type === 'limas_prisma') {
        return (
            <svg viewBox="0 0 360 125" className="w-full max-w-[350px] h-auto">
                <polygon points="75,24 30,94 120,94" fill="#f472b6" stroke="#fff" strokeWidth="2.5" />
                <circle cx="75" cy="24" r="5" fill="#fde047" />
                <text x="75" y="113" textAnchor="middle" fill="#fbcfe8" fontSize="14" fontWeight="800">Limas (1 Puncak)</text>
                <text x="175" y="68" textAnchor="middle" fill="#fde047" fontSize="16" fontWeight="800">× 3 =</text>
                <rect x="225" y="28" width="82" height="66" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                <text x="266" y="113" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">Prisma (Alas+Tutup)</text>
            </svg>
        )
    }
    return (
        <svg viewBox="0 0 360 125" className="w-full max-w-[350px] h-auto">
            <polygon points="78,24 32,94 124,94" fill="#f472b6" stroke="#fff" strokeWidth="2.5" />
            <text x="78" y="113" textAnchor="middle" fill="#fbcfe8" fontSize="13" fontWeight="800">Alas Δ → Limas Δ</text>
            <text x="176" y="68" textAnchor="middle" fill="#fde047" fontSize="18" fontWeight="800">vs</text>
            <polygon points="274,22 224,84 274,98 324,84" fill="#a78bfa" stroke="#fff" strokeWidth="2.5" />
            <text x="274" y="113" textAnchor="middle" fill="#ddd6fe" fontSize="13" fontWeight="800">Alas □ → Limas □</text>
        </svg>
    )
}

function RegionSummaryCard({ material, currentGuess }) {
    const s = material.discover.summary
    return (
        <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/75 border-2 border-emerald-400/50 p-4 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-2xl font-extrabold text-emerald-300">
                    <Sparkles className="w-6 h-6" />
                    Kartu Rangkuman {material.name}
                </div>
                <div className="px-4 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300/60 text-lg font-extrabold text-amber-200">
                    Dugaanmu: &ldquo;{currentGuess || '-'}&rdquo; → Kunci: {material.guessPrompt.answerLabel}
                </div>
            </div>

            <div className="flex-1 min-h-0 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 flex flex-col justify-between gap-3">
                    <div className="grid grid-cols-3 gap-2 text-center">
                        {s.elements.map((el) => (
                            <div key={el} className="rounded-xl bg-sky-400/20 px-2 py-2 text-lg font-extrabold text-sky-100">
                                {el}
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-amber-500/20 border border-amber-300/40 p-3 text-center">
                            <div className="text-base font-bold text-amber-200">{s.lpNote}</div>
                            <div className="text-xl font-extrabold text-white mt-0.5">{s.lpFormula}</div>
                        </div>
                        <div className="rounded-xl bg-emerald-500/20 border border-emerald-300/40 p-3 text-center">
                            <div className="text-base font-bold text-emerald-200">{s.volNote}</div>
                            <div className="text-xl font-extrabold text-white mt-0.5">{s.volFormula}</div>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl bg-indigo-500/15 border border-indigo-300/40 p-4 flex flex-col justify-between items-center text-center">
                    <span className="px-3.5 py-1 rounded-full bg-indigo-400/25 text-indigo-100 text-lg font-extrabold">
                        {s.relationTitle}
                    </span>
                    <RelationDiagram type={s.relationVisual} />
                    <p className="text-lg font-extrabold text-white leading-snug">{s.relationText}</p>
                </div>
            </div>
        </div>
    )
}

// ==================== KOMPONEN UTAMA DISCOVER WILAYAH 2-5 ====================
export default function RegionDiscoverPanel({
    levelId,
    material,
    currentGuess = '',
    alreadyDone = false,
    muted = false,
    onAllComplete,
}) {
    const lpSteps = material.discover.lpSteps
    const volSteps = material.discover.volumeSteps
    const sortItems = material.discover.examplesSort

    const [section, setSection] = useState(alreadyDone ? 3 : 0)
    const [lpIndex, setLpIndex] = useState(alreadyDone ? lpSteps.length : 0)
    const [volIndex, setVolIndex] = useState(alreadyDone ? volSteps.length : 0)
    const [inputVal, setInputVal] = useState('')
    const [hintMsg, setHintMsg] = useState('')
    const [layers, setLayers] = useState(1)
    const [pours, setPours] = useState(0)
    const [sortedMap, setSortedMap] = useState(() => {
        const init = {}
        if (alreadyDone) {
            sortItems.forEach((it) => { init[it.id] = true })
        }
        return init
    })
    const [sortFeedback, setSortFeedback] = useState('')

    // Reset saat pindah wilayah
    useEffect(() => {
        setSection(alreadyDone ? 3 : 0)
        setLpIndex(alreadyDone ? lpSteps.length : 0)
        setVolIndex(alreadyDone ? volSteps.length : 0)
        setInputVal('')
        setHintMsg('')
        setLayers(1)
        setPours(0)
        const nextMap = {}
        if (alreadyDone) {
            sortItems.forEach((it) => { nextMap[it.id] = true })
        }
        setSortedMap(nextMap)
        setSortFeedback('')
    }, [levelId])

    const lpDone = lpIndex >= lpSteps.length
    const volDone = volIndex >= volSteps.length
    const sortDone = sortItems.every((item) => sortedMap[item.id] === true)
    const allDone = lpDone && volDone && sortDone

    useEffect(() => {
        if (allDone) {
            onAllComplete?.()
        }
    }, [allDone, onAllComplete])

    const checkNumberStep = (step, onPass) => {
        const cleaned = inputVal.trim().replace(/[^0-9]/g, '')
        if (cleaned === step.answer) {
            setHintMsg('')
            setInputVal('')
            playSound('correct', muted)
            onPass()
        } else {
            setHintMsg(step.hint)
            playSound('wrong', muted)
        }
    }

    const checkChoiceStep = (step, idx, onPass) => {
        if (idx === step.answerIndex) {
            setHintMsg('')
            playSound('correct', muted)
            onPass()
        } else {
            setHintMsg(step.hint)
            playSound('wrong', muted)
        }
    }

    const handleSortPick = (item, pickedIsExample) => {
        if (pickedIsExample === item.isExample) {
            const nextMap = { ...sortedMap, [item.id]: true }
            setSortedMap(nextMap)
            setSortFeedback(`Benar! ${item.name}: ${item.reason}`)
            playSound('correct', muted)
            const nextSortDone = sortItems.every((it) => nextMap[it.id] === true)
            if (lpDone && volDone && nextSortDone) {
                setTimeout(() => setSection(3), 550)
            }
        } else {
            setSortFeedback(`Belum tepat. ${item.name}: ${item.reason}`)
            playSound('wrong', muted)
        }
    }

    const tabs = [
        { id: 0, label: material.discover.tab1Label, done: lpDone, locked: false },
        { id: 1, label: material.discover.tab2Label, done: volDone, locked: false },
        { id: 2, label: '3. Pilah Contoh', done: sortDone, locked: false },
        { id: 3, label: '4. Kartu Rangkuman', done: allDone, locked: !allDone },
    ]

    return (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
            <div className="grid grid-cols-4 gap-2.5 shrink-0">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        disabled={tab.locked}
                        onClick={() => {
                            setSection(tab.id)
                            setHintMsg('')
                            setInputVal('')
                            playSound('click', muted)
                        }}
                        className={`min-h-[48px] px-3 rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${section === tab.id
                                ? 'bg-amber-400 text-slate-950 border-white'
                                : tab.locked
                                    ? 'bg-white/5 text-white/40 border-white/10 cursor-not-allowed'
                                    : tab.done
                                        ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/60'
                                        : 'bg-slate-950/60 text-white/85 border-white/20'
                            }`}
                    >
                        {tab.locked ? <Lock className="w-5 h-5 shrink-0" /> : tab.done ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : null}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* SUB-TUGAS 1: LUAS / RANGKA */}
            {section === 0 && (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-5 flex flex-row items-center gap-6">
                    {!lpDone ? (
                        <>
                            <div className="w-5/12 h-full rounded-2xl bg-black/30 border border-white/15 flex items-center justify-center p-4">
                                <StepVisualSvg visual={lpSteps[lpIndex].visual} />
                            </div>
                            <div className="w-7/12 flex flex-col justify-center gap-4">
                                <span className="text-lg font-extrabold text-sky-300">
                                    Langkah {lpIndex + 1} dari {lpSteps.length}
                                </span>
                                <p className="text-2xl font-extrabold text-white leading-snug">
                                    {lpSteps[lpIndex].question}
                                </p>

                                {lpSteps[lpIndex].type === 'number' ? (
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="text"
                                            inputMode="numeric"
                                            value={inputVal}
                                            onChange={(e) => setInputVal(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    checkNumberStep(lpSteps[lpIndex], () => setLpIndex((p) => p + 1))
                                                }
                                            }}
                                            placeholder="Angka..."
                                            className="w-48 min-h-[52px] px-4 rounded-xl bg-white/10 border-2 border-white/30 text-white text-xl font-extrabold focus:outline-none focus:border-amber-400"
                                        />
                                        <span className="text-xl font-bold text-white/85">{lpSteps[lpIndex].unit}</span>
                                        <button
                                            type="button"
                                            onClick={() => checkNumberStep(lpSteps[lpIndex], () => setLpIndex((p) => p + 1))}
                                            className="min-h-[52px] px-6 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                        >
                                            Cek
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-2.5">
                                        {lpSteps[lpIndex].options.map((opt, idx) => (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() => checkChoiceStep(lpSteps[lpIndex], idx, () => setLpIndex((p) => p + 1))}
                                                className="min-h-[52px] px-5 rounded-xl bg-white/10 border-2 border-white/25 text-left text-white font-extrabold text-lg active:scale-95"
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {hintMsg && (
                                    <div className="rounded-xl bg-amber-500/20 border border-amber-400/50 px-4 py-3 text-lg text-amber-100 font-semibold">
                                        Petunjuk: {hintMsg}
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="w-full flex flex-col items-center justify-center text-center gap-4">
                            <Sparkles className="w-12 h-12 text-emerald-300" />
                            <h3 className="text-2xl font-extrabold text-emerald-300">
                                Bagian 1 Tuntas! ({material.discover.summary.lpFormula})
                            </h3>
                            <button
                                type="button"
                                onClick={() => setSection(1)}
                                className="min-h-[52px] px-7 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                            >
                                Lanjut ke {material.discover.tab2Label} →
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* SUB-TUGAS 2: VOLUME + SIMULASI */}
            {section === 1 && (
                <div className="flex-1 min-h-0 flex flex-row gap-4">
                    <VolumeSimulation
                        levelId={levelId}
                        layers={layers}
                        setLayers={setLayers}
                        pours={pours}
                        setPours={setPours}
                        muted={muted}
                    />
                    <div className="w-7/12 rounded-2xl bg-slate-950/65 border border-white/20 p-5 flex flex-col justify-center gap-4">
                        {!volDone ? (
                            <>
                                <span className="text-lg font-extrabold text-sky-300">
                                    Langkah {volIndex + 1} dari {volSteps.length}
                                </span>
                                <p className="text-2xl font-extrabold text-white leading-snug">
                                    {volSteps[volIndex].question}
                                </p>

                                {volSteps[volIndex].type === 'number' ? (
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="text"
                                            inputMode="numeric"
                                            value={inputVal}
                                            onChange={(e) => setInputVal(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    checkNumberStep(volSteps[volIndex], () => setVolIndex((p) => p + 1))
                                                }
                                            }}
                                            placeholder="Angka..."
                                            className="w-48 min-h-[52px] px-4 rounded-xl bg-white/10 border-2 border-white/30 text-white text-xl font-extrabold focus:outline-none focus:border-amber-400"
                                        />
                                        <span className="text-xl font-bold text-white/85">{volSteps[volIndex].unit}</span>
                                        <button
                                            type="button"
                                            onClick={() => checkNumberStep(volSteps[volIndex], () => setVolIndex((p) => p + 1))}
                                            className="min-h-[52px] px-6 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                        >
                                            Cek
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-2.5">
                                        {volSteps[volIndex].options.map((opt, idx) => (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() => checkChoiceStep(volSteps[volIndex], idx, () => setVolIndex((p) => p + 1))}
                                                className="min-h-[52px] px-5 rounded-xl bg-white/10 border-2 border-white/25 text-left text-white font-extrabold text-lg active:scale-95"
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {hintMsg && (
                                    <div className="rounded-xl bg-amber-500/20 border border-amber-400/50 px-4 py-3 text-lg text-amber-100 font-semibold">
                                        Petunjuk: {hintMsg}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center text-center gap-4">
                                <Sparkles className="w-12 h-12 text-emerald-300" />
                                <h3 className="text-2xl font-extrabold text-emerald-300">
                                    Ketemu! {material.discover.summary.volFormula}
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setSection(2)}
                                    className="min-h-[52px] px-7 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                >
                                    Lanjut ke Pilah Contoh →
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* SUB-TUGAS 3: PILAH CONTOH & BUKAN CONTOH */}
            {section === 2 && (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col justify-between gap-3">
                    <p className="text-xl font-extrabold text-white">
                        Kelompokkan benda berikut: termasuk {material.name.toLowerCase()} atau bukan?
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                        {sortItems.map((item) => {
                            const done = sortedMap[item.id] === true
                            return (
                                <div
                                    key={item.id}
                                    className={`rounded-xl border-2 p-3 flex items-center justify-between gap-3 ${done ? 'bg-emerald-500/20 border-emerald-400/70' : 'bg-white/10 border-white/20'
                                        }`}
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <MiniObjIcon icon={item.icon} />
                                        <span className="text-xl font-extrabold text-white truncate">{item.name}</span>
                                    </div>

                                    {done ? (
                                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-400/25 text-emerald-200 text-lg font-extrabold shrink-0">
                                            <CheckCircle2 className="w-5 h-5" />
                                            {item.isExample ? 'Contoh' : 'Bukan'}
                                        </span>
                                    ) : (
                                        <div className="flex gap-2 shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => handleSortPick(item, true)}
                                                className="min-h-[48px] px-4 rounded-xl bg-sky-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                            >
                                                Contoh
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleSortPick(item, false)}
                                                className="min-h-[48px] px-4 rounded-xl bg-white/20 text-white font-extrabold text-lg active:scale-95"
                                            >
                                                Bukan
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-xl bg-black/35 border border-white/15 px-4 py-2.5">
                        <span className="text-lg font-semibold text-amber-100">
                            {sortFeedback || 'Pilih "Contoh" atau "Bukan" pada keempat benda di atas.'}
                        </span>
                        {allDone && (
                            <button
                                type="button"
                                onClick={() => setSection(3)}
                                className="min-h-[48px] px-5 rounded-xl bg-emerald-400 text-slate-950 font-extrabold text-lg shrink-0 active:scale-95"
                            >
                                Lihat Kartu Rangkuman →
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* SUB-TUGAS 4: KARTU RANGKUMAN BERGAMBAR */}
            {section === 3 && allDone && (
                <RegionSummaryCard material={material} currentGuess={currentGuess} />
            )}
        </div>
    )
}