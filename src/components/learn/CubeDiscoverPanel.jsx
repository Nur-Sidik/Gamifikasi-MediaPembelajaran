import { useEffect, useState } from 'react'
import { CheckCircle2, Box, Lock, Sparkles } from 'lucide-react'
import { playSound } from '../../utils/sound'

function LpStepVisual({ visual }) {
    if (visual === 'six_faces') {
        const cells = [
            [1, 0, '1'],
            [0, 1, '2'],
            [1, 1, '3'],
            [2, 1, '4'],
            [3, 1, '5'],
            [1, 2, '6'],
        ]
        return (
            <svg viewBox="0 0 260 190" className="w-full max-w-[270px] h-auto">
                {cells.map(([c, r, num]) => (
                    <g key={num}>
                        <rect
                            x={24 + c * 52}
                            y={14 + r * 52}
                            width="48"
                            height="48"
                            rx="6"
                            fill="rgba(56,189,248,0.8)"
                            stroke="#ffffff"
                            strokeWidth="2.5"
                        />
                        <text
                            x={48 + c * 52}
                            y={45 + r * 52}
                            textAnchor="middle"
                            fill="#0f172a"
                            fontSize="20"
                            fontWeight="800"
                        >
                            {num}
                        </text>
                    </g>
                ))}
            </svg>
        )
    }

    if (visual === 'square_shape') {
        return (
            <svg viewBox="0 0 220 190" className="w-full max-w-[230px] h-auto">
                <rect
                    x="55"
                    y="35"
                    width="110"
                    height="110"
                    rx="8"
                    fill="rgba(56,189,248,0.75)"
                    stroke="#ffffff"
                    strokeWidth="3"
                />
                {/* Tanda sama panjang di keempat rusuk */}
                <line x1="110" y1="27" x2="110" y2="43" stroke="#fde047" strokeWidth="3.5" />
                <line x1="110" y1="137" x2="110" y2="153" stroke="#fde047" strokeWidth="3.5" />
                <line x1="47" y1="90" x2="63" y2="90" stroke="#fde047" strokeWidth="3.5" />
                <line x1="157" y1="90" x2="173" y2="90" stroke="#fde047" strokeWidth="3.5" />
                <text x="110" y="22" textAnchor="middle" fill="#fde047" fontSize="18" fontWeight="800">s</text>
                <text x="184" y="96" textAnchor="middle" fill="#fde047" fontSize="18" fontWeight="800">s</text>
            </svg>
        )
    }

    if (visual === 'area_10') {
        return (
            <svg viewBox="0 0 240 190" className="w-full max-w-[240px] h-auto">
                <rect
                    x="60"
                    y="32"
                    width="116"
                    height="116"
                    rx="8"
                    fill="rgba(56,189,248,0.72)"
                    stroke="#ffffff"
                    strokeWidth="3"
                />
                <text x="118" y="24" textAnchor="middle" fill="#fde047" fontSize="18" fontWeight="800">10 cm</text>
                <text x="206" y="96" textAnchor="middle" fill="#fde047" fontSize="18" fontWeight="800">10 cm</text>
                <text x="118" y="97" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">? cm²</text>
            </svg>
        )
    }

    const label = visual === 'area_600' ? '100' : 's × s'
    return (
        <svg viewBox="0 0 270 180" className="w-full max-w-[270px] h-auto">
            {[0, 1, 2, 3, 4, 5].map((i) => {
                const col = i % 3
                const row = Math.floor(i / 3)
                return (
                    <g key={i}>
                        <rect
                            x={22 + col * 78}
                            y={18 + row * 78}
                            width="68"
                            height="68"
                            rx="8"
                            fill="rgba(56,189,248,0.8)"
                            stroke="#ffffff"
                            strokeWidth="2.5"
                        />
                        <text
                            x={56 + col * 78}
                            y={58 + row * 78}
                            textAnchor="middle"
                            fill="#0f172a"
                            fontSize="17"
                            fontWeight="800"
                        >
                            {label}
                        </text>
                    </g>
                )
            })}
        </svg>
    )
}

function UnitCubeStackSvg({ layers = 1 }) {
    const size = 3
    const cubes = []
    for (let z = 0; z < layers; z += 1) {
        for (let y = 0; y < size; y += 1) {
            for (let x = 0; x < size; x += 1) {
                const isoX = 140 + (x - y) * 26
                const isoY = 148 + (x + y) * 13 - z * 26
                cubes.push({ key: `${x}-${y}-${z}`, isoX, isoY })
            }
        }
    }

    return (
        <svg viewBox="0 0 280 215" className="w-full max-w-[275px] h-auto">
            {cubes.map((c) => {
                const top = `${c.isoX},${c.isoY - 13} ${c.isoX + 26},${c.isoY} ${c.isoX},${c.isoY + 13} ${c.isoX - 26},${c.isoY}`
                const left = `${c.isoX - 26},${c.isoY} ${c.isoX},${c.isoY + 13} ${c.isoX},${c.isoY + 39} ${c.isoX - 26},${c.isoY + 26}`
                const right = `${c.isoX + 26},${c.isoY} ${c.isoX},${c.isoY + 13} ${c.isoX},${c.isoY + 39} ${c.isoX + 26},${c.isoY + 26}`
                return (
                    <g key={c.key}>
                        <polygon points={top} fill="#7dd3fc" stroke="#0f172a" strokeWidth="1.4" />
                        <polygon points={left} fill="#38bdf8" stroke="#0f172a" strokeWidth="1.4" />
                        <polygon points={right} fill="#0284c7" stroke="#0f172a" strokeWidth="1.4" />
                    </g>
                )
            })}
        </svg>
    )
}

function ObjectMiniSvg({ icon }) {
    if (icon === 'dadu') {
        return (
            <svg viewBox="0 0 96 86" className="w-20 h-18 shrink-0">
                <polygon points="24,26 60,26 76,14 40,14" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="24" y="26" width="36" height="36" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />
                <polygon points="60,26 76,14 76,50 60,62" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.5" />
                <circle cx="34" cy="36" r="3.2" fill="#0f172a" />
                <circle cx="50" cy="36" r="3.2" fill="#0f172a" />
                <circle cx="42" cy="44" r="3.2" fill="#0f172a" />
                <circle cx="34" cy="52" r="3.2" fill="#0f172a" />
                <circle cx="50" cy="52" r="3.2" fill="#0f172a" />
            </svg>
        )
    }
    if (icon === 'rubik') {
        return (
            <svg viewBox="0 0 96 86" className="w-20 h-18 shrink-0">
                <polygon points="24,26 60,26 76,14 40,14" fill="#fde047" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="24" y="26" width="36" height="36" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" />
                <polygon points="60,26 76,14 76,50 60,62" fill="#fb7185" stroke="#0f172a" strokeWidth="2.5" />
                <line x1="36" y1="26" x2="36" y2="62" stroke="#0f172a" strokeWidth="2" />
                <line x1="48" y1="26" x2="48" y2="62" stroke="#0f172a" strokeWidth="2" />
                <line x1="24" y1="38" x2="60" y2="38" stroke="#0f172a" strokeWidth="2" />
                <line x1="24" y1="50" x2="60" y2="50" stroke="#0f172a" strokeWidth="2" />
            </svg>
        )
    }
    if (icon === 'sepatu') {
        return (
            <svg viewBox="0 0 108 86" className="w-20 h-18 shrink-0">
                <polygon points="14,34 74,34 94,20 34,20" fill="#fdba74" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="14" y="34" width="60" height="30" fill="#fb923c" stroke="#0f172a" strokeWidth="2.5" />
                <polygon points="74,34 94,20 94,50 74,64" fill="#ea580c" stroke="#0f172a" strokeWidth="2.5" />
            </svg>
        )
    }
    return (
        <svg viewBox="0 0 96 86" className="w-20 h-18 shrink-0">
            <rect x="30" y="20" width="36" height="44" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.5" />
            <ellipse cx="48" cy="20" rx="18" ry="7" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />
            <ellipse cx="48" cy="64" rx="18" ry="7" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
        </svg>
    )
}

function CubeSummaryCard({ currentGuess, answerLabel }) {
    return (
        <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/75 border-2 border-emerald-400/50 p-4 flex flex-col justify-between gap-3">
            {/* Baris atas: judul + perbandingan dugaan awal */}
            <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-2xl font-extrabold text-emerald-300">
                    <Sparkles className="w-6 h-6" />
                    Kartu Rangkuman Kubus
                </div>
                <div className="px-4 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300/60 text-lg font-extrabold text-amber-200">
                    Dugaanmu: &ldquo;{currentGuess || '-'}&rdquo; → Aslinya {answerLabel}
                </div>
            </div>

            {/* Isi kartu 2 kolom bergambar */}
            <div className="flex-1 min-h-0 grid grid-cols-2 gap-4">
                {/* Kolom Kiri: Visual Kubus + Unsur + Rumus Bungkus vs Isi */}
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 flex flex-col justify-between gap-2">
                    <div className="flex items-center gap-3">
                        <svg viewBox="0 0 150 125" className="w-36 h-28 shrink-0">
                            <polygon points="34,42 94,42 120,20 60,20" fill="rgba(125,211,252,0.9)" stroke="#ffffff" strokeWidth="2.5" />
                            <rect x="34" y="42" width="60" height="60" fill="rgba(56,189,248,0.82)" stroke="#ffffff" strokeWidth="2.5" />
                            <polygon points="94,42 120,20 120,80 94,102" fill="rgba(2,132,199,0.88)" stroke="#ffffff" strokeWidth="2.5" />
                            <circle cx="34" cy="42" r="4" fill="#fde047" />
                            <circle cx="94" cy="42" r="4" fill="#fde047" />
                            <circle cx="94" cy="102" r="4" fill="#fde047" />
                            <circle cx="34" cy="102" r="4" fill="#fde047" />
                            <text x="64" y="118" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="800">rusuk = s</text>
                        </svg>
                        <div className="space-y-1.5 text-lg font-extrabold">
                            <div className="px-3 py-1 rounded-lg bg-sky-400/20 text-sky-200">6 Sisi Persegi</div>
                            <div className="px-3 py-1 rounded-lg bg-amber-400/20 text-amber-200">12 Rusuk Sama</div>
                            <div className="px-3 py-1 rounded-lg bg-emerald-400/20 text-emerald-200">8 Titik Sudut</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl bg-sky-500/20 border border-sky-300/40 p-2.5 text-center">
                            <div className="text-base font-bold text-sky-200">Bungkus Luar</div>
                            <div className="text-2xl font-extrabold text-white">LP = 6 × s²</div>
                        </div>
                        <div className="rounded-xl bg-emerald-500/20 border border-emerald-300/40 p-2.5 text-center">
                            <div className="text-base font-bold text-emerald-200">Isi Dalam</div>
                            <div className="text-2xl font-extrabold text-white">V = s³</div>
                        </div>
                    </div>
                </div>

                {/* Kolom Kanan: Visual Hubungan Kubus & Balok */}
                <div className="rounded-2xl bg-indigo-500/15 border border-indigo-300/40 p-3.5 flex flex-col justify-between items-center text-center">
                    <span className="px-3.5 py-1 rounded-full bg-indigo-400/25 text-indigo-100 text-lg font-extrabold">
                        Hubungan Kubus &amp; Balok
                    </span>

                    <svg viewBox="0 0 380 140" className="w-full max-w-[380px] h-auto">
                        {/* KUBUS */}
                        <polygon points="30,48 86,48 110,28 54,28" fill="rgba(125,211,252,0.88)" stroke="#38bdf8" strokeWidth="3" />
                        <rect x="30" y="48" width="56" height="56" fill="rgba(56,189,248,0.72)" stroke="#38bdf8" strokeWidth="3" />
                        <polygon points="86,48 110,28 110,84 86,104" fill="rgba(2,132,199,0.8)" stroke="#38bdf8" strokeWidth="3" />
                        <text x="58" y="122" textAnchor="middle" fill="#7dd3fc" fontSize="15" fontWeight="800">s = s = s</text>
                        <text x="70" y="18" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">KUBUS</text>

                        {/* PANAH TRANSFORMASI */}
                        <line x1="132" y1="68" x2="188" y2="68" stroke="#fde047" strokeWidth="4" strokeDasharray="6 4" />
                        <polygon points="196,68 184,60 184,76" fill="#fde047" />
                        <text x="162" y="54" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800">tarik rusuk</text>

                        {/* BALOK */}
                        <polygon points="212,56 322,56 350,34 240,34" fill="rgba(110,231,183,0.85)" stroke="#ffffff" strokeWidth="2.5" />
                        <rect x="212" y="56" width="110" height="48" fill="rgba(16,185,129,0.75)" stroke="#ffffff" strokeWidth="2.5" />
                        <polygon points="322,56 350,34 350,82 322,104" fill="rgba(5,150,105,0.82)" stroke="#ffffff" strokeWidth="2.5" />
                        {/* Highlight p, l, t beda warna */}
                        <line x1="212" y1="104" x2="322" y2="104" stroke="#fde047" strokeWidth="4" />
                        <line x1="322" y1="104" x2="350" y2="82" stroke="#34d399" strokeWidth="4" />
                        <line x1="350" y1="34" x2="350" y2="82" stroke="#f472b6" strokeWidth="4" />
                        <text x="267" y="123" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="800">p</text>
                        <text x="348" y="106" textAnchor="middle" fill="#6ee7b7" fontSize="15" fontWeight="800">l</text>
                        <text x="364" y="63" textAnchor="middle" fill="#f9a8d4" fontSize="15" fontWeight="800">t</text>
                        <text x="282" y="22" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">BALOK</text>
                    </svg>

                    <p className="text-lg font-extrabold text-white leading-snug">
                        Kubus adalah <span className="text-amber-300">balok khusus</span> yang semua rusuknya sama panjang (p = l = t).
                    </p>
                </div>
            </div>
        </div>
    )
}

export default function CubeDiscoverPanel({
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
    const [sortedMap, setSortedMap] = useState(() =>
        alreadyDone ? Object.fromEntries(sortItems.map((i) => [i.id, true])) : {}
    )
    const [sortFeedback, setSortFeedback] = useState('')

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

            // Jika semua 3 tugas tuntas, otomatis arahkan ke Kartu Rangkuman Bergambar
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
        { id: 0, label: '1. Luas', done: lpDone, locked: false },
        { id: 1, label: '2. Volume', done: volDone, locked: false },
        { id: 2, label: '3. Pilah Contoh', done: sortDone, locked: false },
        { id: 3, label: '4. Kartu Rangkuman', done: allDone, locked: !allDone },
    ]

    return (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
            {/* Bar Progres 4 Sub-Tugas (Rumus terkunci sampai 1-3 selesai) */}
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
                        className={`min-h-[48px] px-3 rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${
                            section === tab.id
                                ? 'bg-amber-400 text-slate-950 border-white'
                                : tab.locked
                                    ? 'bg-white/5 text-white/40 border-white/10 cursor-not-allowed'
                                    : tab.done
                                        ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/60'
                                        : 'bg-slate-950/60 text-white/85 border-white/20'
                        }`}
                    >
                        {tab.locked ? (
                            <Lock className="w-5 h-5 shrink-0" />
                        ) : tab.done ? (
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                        ) : null}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* SUB-TUGAS 1: LUAS PERMUKAAN BERGAMBAR */}
            {section === 0 && (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-5 flex flex-row items-center gap-6">
                    {!lpDone ? (
                        <>
                            <div className="w-5/12 h-full rounded-2xl bg-black/30 border border-white/15 flex items-center justify-center p-4">
                                <LpStepVisual visual={lpSteps[lpIndex].visual} />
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
                                        <span className="text-xl font-bold text-white/85">
                                            {lpSteps[lpIndex].unit}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                checkNumberStep(lpSteps[lpIndex], () => setLpIndex((p) => p + 1))
                                            }
                                            className="min-h-[52px] px-6 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                        >
                                            Cek
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-3 gap-3">
                                        {lpSteps[lpIndex].options.map((opt, idx) => (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() =>
                                                    checkChoiceStep(lpSteps[lpIndex], idx, () => setLpIndex((p) => p + 1))
                                                }
                                                className="min-h-[54px] px-4 rounded-xl bg-white/10 border-2 border-white/25 text-white font-extrabold text-lg active:scale-95"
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
                                Ketemu! Luas Permukaan Kubus = 6 × s²
                            </h3>
                            <button
                                type="button"
                                onClick={() => setSection(1)}
                                className="min-h-[52px] px-7 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                            >
                                Lanjut ke Volume →
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* SUB-TUGAS 2: VOLUME (TUMPUKAN KUBUS SATUAN) */}
            {section === 1 && (
                <div className="flex-1 min-h-0 flex flex-row gap-4">
                    <div className="w-5/12 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col items-center justify-between">
                        <div className="inline-flex items-center gap-2 text-lg font-extrabold text-sky-300">
                            <Box className="w-5 h-5" />
                            {layers} lapis = <span className="text-amber-300">{layers * 9} kubus satuan</span>
                        </div>

                        <UnitCubeStackSvg layers={layers} />

                        <div className="grid grid-cols-3 gap-2.5 w-full">
                            {[1, 2, 3].map((n) => (
                                <button
                                    key={n}
                                    type="button"
                                    onClick={() => {
                                        setLayers(n)
                                        playSound('click', muted)
                                    }}
                                    className={`min-h-[48px] rounded-xl font-extrabold text-lg border-2 active:scale-95 ${
                                        layers === n
                                            ? 'bg-sky-400 text-slate-950 border-white'
                                            : 'bg-white/10 text-white border-white/20'
                                    }`}
                                >
                                    {n} Lapis
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="w-7/12 rounded-2xl bg-slate-950/65 border border-white/20 p-5 flex flex-col justify-center gap-4">
                        {!volDone ? (
                            <>
                                <span className="text-lg font-extrabold text-sky-300">
                                    Langkah {volIndex + 1} dari {volSteps.length}
                                </span>
                                <p className="text-2xl font-extrabold text-white leading-snug">
                                    {volSteps[volIndex].question}
                                </p>
                                <div className="grid grid-cols-3 gap-3">
                                    {volSteps[volIndex].options.map((opt, idx) => (
                                        <button
                                            key={opt}
                                            type="button"
                                            onClick={() =>
                                                checkChoiceStep(volSteps[volIndex], idx, () => setVolIndex((p) => p + 1))
                                            }
                                            className="min-h-[56px] px-4 rounded-xl bg-white/10 border-2 border-white/25 text-white font-extrabold text-xl active:scale-95"
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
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
                                    Ketemu! Volume Kubus = s × s × s = s³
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

            {/* SUB-TUGAS 3: PILAH CONTOH BERGAMBAR */}
            {section === 2 && (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col justify-between gap-3">
                    <p className="text-xl font-extrabold text-white">
                        Kelompokkan benda berikut: kubus atau bukan kubus?
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                        {sortItems.map((item) => {
                            const done = sortedMap[item.id] === true
                            return (
                                <div
                                    key={item.id}
                                    className={`rounded-xl border-2 p-3 flex items-center justify-between gap-3 ${
                                        done
                                            ? 'bg-emerald-500/20 border-emerald-400/70'
                                            : 'bg-white/10 border-white/20'
                                    }`}
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <ObjectMiniSvg icon={item.icon} />
                                        <span className="text-xl font-extrabold text-white truncate">
                                            {item.name}
                                        </span>
                                    </div>

                                    {done ? (
                                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-400/25 text-emerald-200 text-lg font-extrabold shrink-0">
                                            <CheckCircle2 className="w-5 h-5" />
                                            {item.isExample ? 'Kubus' : 'Bukan'}
                                        </span>
                                    ) : (
                                        <div className="flex gap-2 shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => handleSortPick(item, true)}
                                                className="min-h-[48px] px-4 rounded-xl bg-sky-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                            >
                                                Kubus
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
                            {sortFeedback || 'Pilih "Kubus" atau "Bukan" pada keempat benda di atas.'}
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

            {/* SUB-TUGAS 4: SATU KARTU RANGKUMAN BERGAMBAR */}
            {section === 3 && allDone && (
                <CubeSummaryCard
                    currentGuess={currentGuess}
                    answerLabel={material.guessPrompt?.answerLabel || '600 cm²'}
                />
            )}
        </div>
    )
}