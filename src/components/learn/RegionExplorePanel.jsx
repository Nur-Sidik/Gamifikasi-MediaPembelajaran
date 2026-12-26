import { useState } from 'react'
import { Layers, Palette, RotateCw, CheckCircle2, Ruler, Sparkles } from 'lucide-react'
import ShapeViewer3D from '../../game/ShapeViewer3D'
import { playSound } from '../../utils/sound'

// ==================== WILAYAH 2: BALOK ====================
function BalokExplore({ color, muted }) {
    const [task, setTask] = useState(0)
    const [unfold, setUnfold] = useState(0)
    const [activeBrush, setActiveBrush] = useState('green')
    const [painted, setPainted] = useState({})
    const [feedback, setFeedback] = useState('Pilih warna kuas, lalu ketuk pasangan sisi yang ukurannya sama!')

    const faces = [
        { id: 'depan', label: 'p × t', x: 180, y: 20, w: 120, h: 55, pair: 'amber' },
        { id: 'kiri', label: 'l × t', x: 95, y: 80, w: 80, h: 85, pair: 'sky' },
        { id: 'alas', label: 'p × l', x: 180, y: 80, w: 120, h: 85, pair: 'green' },
        { id: 'kanan', label: 'l × t', x: 305, y: 80, w: 80, h: 85, pair: 'sky' },
        { id: 'tutup', label: 'p × l', x: 390, y: 80, w: 120, h: 85, pair: 'green' },
        { id: 'belakang', label: 'p × t', x: 180, y: 170, w: 120, h: 55, pair: 'amber' },
    ]

    const brushes = [
        { id: 'green', label: 'Hijau (p × l)', fill: '#10b981', btn: 'bg-emerald-500 text-slate-950' },
        { id: 'amber', label: 'Kuning (p × t)', fill: '#f59e0b', btn: 'bg-amber-400 text-slate-950' },
        { id: 'sky', label: 'Biru (l × t)', fill: '#38bdf8', btn: 'bg-sky-400 text-slate-950' },
    ]

    const handlePaint = (f) => {
        if (f.pair === activeBrush) {
            setPainted((prev) => ({ ...prev, [f.id]: activeBrush }))
            setFeedback(`Pas! Sisi ${f.label} cocok dengan warna ini.`)
            playSound('correct', muted)
        } else {
            setFeedback(`Ukuran sisi itu ${f.label}. Pilih kuas warna yang sesuai!`)
            playSound('wrong', muted)
        }
    }

    const doneCount = faces.filter((f) => painted[f.id] === f.pair).length

    return (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3 shrink-0">
                <button
                    type="button"
                    onClick={() => { setTask(0); playSound('click', muted) }}
                    className={`min-h-[48px] rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${task === 0 ? 'bg-emerald-400 text-slate-950 border-white' : 'bg-slate-950/60 text-white/85 border-white/20'
                        }`}
                >
                    <Layers className="w-5 h-5" />
                    <span>1. Buka Jaring-Jaring Balok</span>
                </button>
                <button
                    type="button"
                    onClick={() => { setTask(1); playSound('click', muted) }}
                    className={`min-h-[48px] rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${task === 1 ? 'bg-amber-400 text-slate-950 border-white' : 'bg-slate-950/60 text-white/85 border-white/20'
                        }`}
                >
                    <Palette className="w-5 h-5" />
                    <span>2. Warnai Pasangan Sisi ({doneCount}/6)</span>
                </button>
            </div>

            {task === 0 ? (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-xl font-extrabold text-white">
                            Buka balok dan perhatikan 3 warna pasangan sisi yang kongruen.
                        </p>
                        <span className="px-4 py-1.5 rounded-xl bg-emerald-400/20 text-emerald-200 text-lg font-extrabold shrink-0">
                            {Math.round(unfold * 100)}% terbuka
                        </span>
                    </div>
                    <div className="flex-1 min-h-0 rounded-2xl bg-black/35 border border-white/10 overflow-hidden">
                        <ShapeViewer3D shape="balok" color={color} autoRotate={unfold === 0} unfoldProgress={unfold} />
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                        <button type="button" onClick={() => setUnfold(0)} className="min-h-[48px] px-5 rounded-xl bg-white/15 text-white font-extrabold text-lg active:scale-95">Lipat</button>
                        <input type="range" min="0" max="100" value={Math.round(unfold * 100)} onChange={(e) => setUnfold(Number(e.target.value) / 100)} className="flex-1 h-3.5 accent-amber-400 cursor-pointer" />
                        <button type="button" onClick={() => setUnfold(1)} className="min-h-[48px] px-5 rounded-xl bg-emerald-400 text-slate-950 font-extrabold text-lg active:scale-95">Buka Penuh</button>
                        <button type="button" onClick={() => setTask(1)} className="min-h-[48px] px-5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95">Warnai Sisi →</button>
                    </div>
                </div>
            ) : (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-xl font-extrabold text-white">Pilih kuas, lalu ketuk sisi yang ukurannya sama!</p>
                        <div className="flex gap-2">
                            {brushes.map((b) => (
                                <button
                                    key={b.id}
                                    type="button"
                                    onClick={() => { setActiveBrush(b.id); playSound('click', muted) }}
                                    className={`min-h-[48px] px-4 rounded-xl font-extrabold text-lg border-2 active:scale-95 ${activeBrush === b.id ? `${b.btn} border-white scale-105` : 'bg-white/10 text-white border-white/20'
                                        }`}
                                >
                                    {b.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 min-h-0 flex items-center justify-center">
                        <svg viewBox="0 0 600 245" className="w-full max-w-[660px] h-full max-h-[260px]">
                            {faces.map((f) => {
                                const col = painted[f.id]
                                const fill = col ? brushes.find((b) => b.id === col).fill : 'rgba(255,255,255,0.14)'
                                return (
                                    <g key={f.id} onClick={() => handlePaint(f)} className="cursor-pointer">
                                        <rect x={f.x} y={f.y} width={f.w} height={f.h} rx="8" fill={fill} stroke="#ffffff" strokeWidth="3" />
                                        <text x={f.x + f.w / 2} y={f.y + f.h / 2 + 7} textAnchor="middle" fill={col ? '#0f172a' : '#ffffff'} fontSize="20" fontWeight="800">
                                            {f.label}
                                        </text>
                                    </g>
                                )
                            })}
                        </svg>
                    </div>

                    <div className="rounded-xl bg-black/35 border border-white/15 px-4 py-2.5 text-lg font-bold text-amber-100">
                        {doneCount === 6 ? 'Sempurna! Balok punya 3 pasang sisi persegi panjang yang kongruen.' : feedback}
                    </div>
                </div>
            )}
        </div>
    )
}

// ==================== WILAYAH 3: PRISMA SEGITIGA ====================
function PrismaExplore({ color, muted }) {
    const [task, setTask] = useState(0)
    const [unfold, setUnfold] = useState(0)
    const [orientation, setOrientation] = useState('rebah')
    const [pickedBase, setPickedBase] = useState(null)

    return (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3 shrink-0">
                <button
                    type="button"
                    onClick={() => { setTask(0); playSound('click', muted) }}
                    className={`min-h-[48px] rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${task === 0 ? 'bg-amber-400 text-slate-950 border-white' : 'bg-slate-950/60 text-white/85 border-white/20'
                        }`}
                >
                    <Layers className="w-5 h-5" />
                    <span>1. Buka &amp; Putar Rebah/Tegak</span>
                </button>
                <button
                    type="button"
                    onClick={() => { setTask(1); playSound('click', muted) }}
                    className={`min-h-[48px] rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${task === 1 ? 'bg-sky-400 text-slate-950 border-white' : 'bg-slate-950/60 text-white/85 border-white/20'
                        }`}
                >
                    <RotateCw className="w-5 h-5" />
                    <span>2. Cek Alas Saat Rebah</span>
                </button>
            </div>

            {task === 0 ? (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-xl font-extrabold text-white">
                            Buka prisma jadi 2 segitiga &amp; 3 persegi panjang, atau putar Rebah/Tegak.
                        </p>
                        <div className="flex gap-2 shrink-0">
                            <button
                                type="button"
                                onClick={() => { setUnfold(0); setOrientation('rebah'); playSound('click', muted) }}
                                className={`min-h-[48px] px-4 rounded-xl font-extrabold text-lg border-2 active:scale-95 ${orientation === 'rebah' && unfold === 0 ? 'bg-sky-400 text-slate-950 border-white' : 'bg-white/15 text-white border-white/20'
                                    }`}
                            >
                                Posisi Rebah
                            </button>
                            <button
                                type="button"
                                onClick={() => { setUnfold(0); setOrientation('tegak'); playSound('click', muted) }}
                                className={`min-h-[48px] px-4 rounded-xl font-extrabold text-lg border-2 active:scale-95 ${orientation === 'tegak' && unfold === 0 ? 'bg-sky-400 text-slate-950 border-white' : 'bg-white/15 text-white border-white/20'
                                    }`}
                            >
                                Posisi Tegak
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 min-h-0 rounded-2xl bg-black/35 border border-white/10 overflow-hidden">
                        <ShapeViewer3D shape="prisma" color={color} autoRotate={unfold === 0} unfoldProgress={unfold} orientation={orientation} />
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                        <button type="button" onClick={() => setUnfold(0)} className="min-h-[48px] px-5 rounded-xl bg-white/15 text-white font-extrabold text-lg active:scale-95">Lipat</button>
                        <input type="range" min="0" max="100" value={Math.round(unfold * 100)} onChange={(e) => setUnfold(Number(e.target.value) / 100)} className="flex-1 h-3.5 accent-amber-400 cursor-pointer" />
                        <button type="button" onClick={() => setUnfold(1)} className="min-h-[48px] px-5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95">Buka Penuh</button>
                        <button type="button" onClick={() => setTask(1)} className="min-h-[48px] px-5 rounded-xl bg-sky-400 text-slate-950 font-extrabold text-lg active:scale-95">Cek Alas →</button>
                    </div>
                </div>
            ) : (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-5 flex flex-row items-center gap-6">
                    <div className="w-1/2 h-full rounded-2xl bg-black/35 border border-white/15 flex items-center justify-center p-4">
                        <svg viewBox="0 0 320 200" className="w-full max-w-[320px] h-auto">
                            <polygon points="35,155 100,52 165,155" fill="#38bdf8" stroke="#fff" strokeWidth="3" />
                            <polygon points="100,52 215,32 275,132 165,155" fill="#f59e0b" stroke="#fff" strokeWidth="3" />
                            <line x1="165" y1="155" x2="275" y2="132" stroke="#fde047" strokeWidth="4" />
                            <text x="100" y="132" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800">Segitiga (Biru)</text>
                            <text x="200" y="102" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">Persegi Panjang</text>
                        </svg>
                    </div>
                    <div className="w-1/2 flex flex-col gap-4">
                        <p className="text-2xl font-extrabold text-white leading-snug">
                            Meski tenda rebah menyentuh tanah, sisi mana yang menjadi ALAS prisma?
                        </p>
                        <div className="grid grid-cols-1 gap-3">
                            {[
                                { id: 'tri', label: 'Sisi Segitiga (Biru)', ok: true, msg: 'Tepat! Alas & tutup prisma selalu dua sisi yang kongruen dan sejajar, bukan yang menyentuh lantai.' },
                                { id: 'rect', label: 'Sisi Persegi Panjang di Bawah', ok: false, msg: 'Bukan! Persegi panjang adalah sisi tegak. Posisi rebah tidak mengubah alas prisma.' },
                            ].map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => { setPickedBase(opt); playSound(opt.ok ? 'correct' : 'wrong', muted) }}
                                    className={`min-h-[56px] px-5 rounded-xl border-2 text-left text-xl font-extrabold active:scale-95 ${pickedBase?.id === opt.id
                                            ? opt.ok ? 'bg-emerald-400 text-slate-950 border-white' : 'bg-rose-500 text-white border-white'
                                            : 'bg-white/10 text-white border-white/25'
                                        }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                        {pickedBase && (
                            <div className={`rounded-xl border px-4 py-3 text-lg font-bold ${pickedBase.ok ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-100' : 'bg-amber-500/20 border-amber-400/50 text-amber-100'}`}>
                                {pickedBase.msg}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

// ==================== WILAYAH 4: LIMAS SEGITIGA ====================
function Limas3Explore({ color, muted }) {
    const [tapped, setTapped] = useState({})

    const edges = [
        { id: 'a1', kind: 'alas', x1: 75, y1: 185, x2: 245, y2: 205 },
        { id: 'a2', kind: 'alas', x1: 245, y1: 205, x2: 310, y2: 145 },
        { id: 'a3', kind: 'alas', x1: 75, y1: 185, x2: 310, y2: 145, dashed: true },
        { id: 't1', kind: 'tegak', x1: 190, y1: 30, x2: 75, y2: 185 },
        { id: 't2', kind: 'tegak', x1: 190, y1: 30, x2: 245, y2: 205 },
        { id: 't3', kind: 'tegak', x1: 190, y1: 30, x2: 310, y2: 145 },
    ]

    const alasCount = edges.filter((e) => e.kind === 'alas' && tapped[e.id]).length
    const tegakCount = edges.filter((e) => e.kind === 'tegak' && tapped[e.id]).length
    const total = alasCount + tegakCount

    const handleTapEdge = (edge) => {
        setTapped((prev) => ({ ...prev, [edge.id]: true }))
        playSound('correct', muted)
    }

    return (
        <div className="flex-1 min-h-0 flex flex-row gap-4">
            {/* Kiri: Model 3D */}
            <div className="w-5/12 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col gap-2">
                <p className="text-lg font-extrabold text-pink-300">Model 3D Limas Segitiga</p>
                <div className="flex-1 min-h-0 rounded-xl bg-black/35 border border-white/10 overflow-hidden">
                    <ShapeViewer3D shape="limas-segitiga" color={color} />
                </div>
                <p className="text-base text-white/80 text-center font-bold">Putar dengan jari atau mouse</p>
            </div>

            {/* Kanan: Ketuk tiap rusuk untuk menghitung */}
            <div className="w-7/12 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                    <p className="text-xl font-extrabold text-white">
                        Ketuk setiap garis rusuk rangka lampion untuk menghitungnya!
                    </p>
                    <button
                        type="button"
                        onClick={() => { setTapped({}); playSound('click', muted) }}
                        className="min-h-[48px] px-4 rounded-xl bg-white/15 text-white font-bold text-lg shrink-0 active:scale-95"
                    >
                        Reset
                    </button>
                </div>

                <div className="flex-1 min-h-0 flex items-center justify-center">
                    <svg viewBox="0 0 385 235" className="w-full max-w-[440px] h-full max-h-[250px]">
                        {edges.map((e) => {
                            const done = tapped[e.id]
                            const stroke = done
                                ? e.kind === 'alas' ? '#34d399' : '#fbbf24'
                                : 'rgba(255,255,255,0.45)'
                            return (
                                <g key={e.id} onClick={() => handleTapEdge(e)} className="cursor-pointer">
                                    {/* Area sentuh lebar biar mudah diketuk di HP */}
                                    <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="transparent" strokeWidth="26" />
                                    <line
                                        x1={e.x1}
                                        y1={e.y1}
                                        x2={e.x2}
                                        y2={e.y2}
                                        stroke={stroke}
                                        strokeWidth={done ? '8' : '5'}
                                        strokeDasharray={e.dashed && !done ? '8 6' : undefined}
                                        strokeLinecap="round"
                                    />
                                </g>
                            )
                        })}
                        {/* 4 Titik Sudut */}
                        {[[190, 30, 'Puncak'], [75, 185, ''], [245, 205, ''], [310, 145, '']].map(([cx, cy, lbl], idx) => (
                            <g key={idx}>
                                <circle cx={cx} cy={cy} r="7" fill="#f472b6" stroke="#fff" strokeWidth="2.5" />
                                {lbl && <text x={cx} y={cy - 12} textAnchor="middle" fill="#fbcfe8" fontSize="15" fontWeight="800">{lbl}</text>}
                            </g>
                        ))}
                    </svg>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/50 px-3 py-2 text-center text-lg font-extrabold text-emerald-200">
                        Rusuk Alas: {alasCount}/3
                    </div>
                    <div className="rounded-xl bg-amber-500/20 border border-amber-400/50 px-3 py-2 text-center text-lg font-extrabold text-amber-200">
                        Rusuk Tegak: {tegakCount}/3
                    </div>
                    <div className="rounded-xl bg-pink-500/20 border border-pink-400/50 px-3 py-2 text-center text-lg font-extrabold text-pink-100 flex items-center justify-center gap-1.5">
                        {total === 6 && <CheckCircle2 className="w-5 h-5 text-emerald-300" />}
                        <span>Total: {total}/6</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

// ==================== WILAYAH 5: LIMAS SEGIEMPAT ====================
function Limas4Explore({ color, muted }) {
    const [task, setTask] = useState(0)
    const [unfold, setUnfold] = useState(0)
    const [focusHeight, setFocusHeight] = useState('both') // 'both' | 'limas' | 'tegak'

    return (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3 shrink-0">
                <button
                    type="button"
                    onClick={() => { setTask(0); playSound('click', muted) }}
                    className={`min-h-[48px] rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${task === 0 ? 'bg-violet-400 text-slate-950 border-white' : 'bg-slate-950/60 text-white/85 border-white/20'
                        }`}
                >
                    <Layers className="w-5 h-5" />
                    <span>1. Buka Jaring-Jaring Limas</span>
                </button>
                <button
                    type="button"
                    onClick={() => { setTask(1); playSound('click', muted) }}
                    className={`min-h-[48px] rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${task === 1 ? 'bg-amber-400 text-slate-950 border-white' : 'bg-slate-950/60 text-white/85 border-white/20'
                        }`}
                >
                    <Ruler className="w-5 h-5" />
                    <span>2. Bedakan 2 Jenis Tinggi</span>
                </button>
            </div>

            {task === 0 ? (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-xl font-extrabold text-white">
                            Buka limas menjadi 1 persegi alas dan 4 segitiga sisi tegak.
                        </p>
                        <span className="px-4 py-1.5 rounded-xl bg-violet-400/20 text-violet-200 text-lg font-extrabold shrink-0">
                            {Math.round(unfold * 100)}% terbuka
                        </span>
                    </div>
                    <div className="flex-1 min-h-0 rounded-2xl bg-black/35 border border-white/10 overflow-hidden">
                        <ShapeViewer3D shape="limas-segiempat" color={color} autoRotate={unfold === 0} unfoldProgress={unfold} />
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                        <button type="button" onClick={() => setUnfold(0)} className="min-h-[48px] px-5 rounded-xl bg-white/15 text-white font-extrabold text-lg active:scale-95">Lipat</button>
                        <input type="range" min="0" max="100" value={Math.round(unfold * 100)} onChange={(e) => setUnfold(Number(e.target.value) / 100)} className="flex-1 h-3.5 accent-amber-400 cursor-pointer" />
                        <button type="button" onClick={() => setUnfold(1)} className="min-h-[48px] px-5 rounded-xl bg-violet-400 text-slate-950 font-extrabold text-lg active:scale-95">Buka Penuh</button>
                        <button type="button" onClick={() => setTask(1)} className="min-h-[48px] px-5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95">Cek Tinggi →</button>
                    </div>
                </div>
            ) : (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-5 flex flex-row items-center gap-6">
                    <div className="w-1/2 h-full rounded-2xl bg-black/35 border border-white/15 flex items-center justify-center p-3">
                        <svg viewBox="0 0 320 230" className="w-full max-w-[320px] h-auto">
                            {/* Alas segiempat */}
                            <polygon points="60,185 215,185 270,140 115,140" fill="rgba(124,58,237,0.35)" stroke="#c4b5fd" strokeWidth="2.5" />
                            {/* Rusuk luar limas */}
                            <line x1="165" y1="28" x2="60" y2="185" stroke="#ffffff" strokeWidth="2.5" />
                            <line x1="165" y1="28" x2="215" y2="185" stroke="#ffffff" strokeWidth="2.5" />
                            <line x1="165" y1="28" x2="270" y2="140" stroke="#ffffff" strokeWidth="2.5" />
                            <line x1="165" y1="28" x2="115" y2="140" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeDasharray="6 4" />

                            {/* Garis Tinggi Limas (DI DALAM — CYAN) */}
                            <g opacity={focusHeight === 'tegak' ? 0.25 : 1}>
                                <line x1="165" y1="28" x2="165" y2="162" stroke="#22d3ee" strokeWidth="6" strokeDasharray="8 5" />
                                <rect x="165" y="148" width="14" height="14" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
                                <circle cx="165" cy="162" r="5" fill="#22d3ee" />
                                <text x="115" y="112" textAnchor="middle" fill="#67e8f9" fontSize="15" fontWeight="800">Tinggi Limas</text>
                            </g>

                            {/* Garis Tinggi Sisi Tegak (DI PERMUKAAN MIRING — KUNING) */}
                            <g opacity={focusHeight === 'limas' ? 0.25 : 1}>
                                <line x1="165" y1="28" x2="242" y2="162" stroke="#facc15" strokeWidth="6" />
                                <circle cx="242" cy="162" r="5" fill="#facc15" />
                                <text x="255" y="102" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="800">Tinggi Sisi Tegak</text>
                            </g>

                            <circle cx="165" cy="28" r="6" fill="#fb7185" stroke="#fff" strokeWidth="2" />
                        </svg>
                    </div>

                    <div className="w-1/2 flex flex-col gap-4">
                        <p className="text-2xl font-extrabold text-white leading-snug">
                            Ketuk tombol di bawah untuk membedakan dua tinggi pada limas!
                        </p>
                        <div className="grid grid-cols-1 gap-3">
                            <button
                                type="button"
                                onClick={() => { setFocusHeight('limas'); playSound('click', muted) }}
                                className={`min-h-[56px] px-5 rounded-xl border-2 text-left text-lg font-extrabold active:scale-95 ${focusHeight === 'limas' ? 'bg-cyan-400 text-slate-950 border-white' : 'bg-cyan-500/20 text-cyan-100 border-cyan-300/50'
                                    }`}
                            >
                                Tinggi Limas (Biru — di dalam): dipakai untuk VOLUME
                            </button>
                            <button
                                type="button"
                                onClick={() => { setFocusHeight('tegak'); playSound('click', muted) }}
                                className={`min-h-[56px] px-5 rounded-xl border-2 text-left text-lg font-extrabold active:scale-95 ${focusHeight === 'tegak' ? 'bg-amber-400 text-slate-950 border-white' : 'bg-amber-500/20 text-amber-100 border-amber-300/50'
                                    }`}
                            >
                                Tinggi Sisi Tegak (Kuning — miring): dipakai untuk LUAS ATAP
                            </button>
                        </div>
                        <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-lg font-bold text-white/90 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
                            <span>Genteng dipasang di permukaan miring, jadi pakai tinggi sisi tegak!</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default function RegionExplorePanel({ levelId, color, muted = false }) {
    if (levelId === 2) return <BalokExplore color={color} muted={muted} />
    if (levelId === 3) return <PrismaExplore color={color} muted={muted} />
    if (levelId === 4) return <Limas3Explore color={color} muted={muted} />
    if (levelId === 5) return <Limas4Explore color={color} muted={muted} />
    return null
}