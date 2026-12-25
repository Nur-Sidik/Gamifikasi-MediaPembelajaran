import { useEffect, useState } from 'react'
import { CheckCircle2, Box, Sparkles } from 'lucide-react'
import { playSound } from '../../utils/sound'

function UnitCubeStackSvg({ layers = 1 }) {
    const size = 3
    const cubes = []
    for (let z = 0; z < layers; z += 1) {
        for (let y = 0; y < size; y += 1) {
            for (let x = 0; x < size; x += 1) {
                const isoX = 140 + (x - y) * 26
                const isoY = 148 + (x + y) * 13 - z * 26
                cubes.push({ key: `${x}-${y}-${z}`, isoX, isoY, z })
            }
        }
    }

    return (
        <svg viewBox="0 0 280 215" className="w-full max-w-[280px] h-auto">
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

export default function CubeDiscoverPanel({
    material,
    alreadyDone = false,
    muted = false,
    onAllComplete,
}) {
    const lpSteps = material.discover.lpSteps
    const volSteps = material.discover.volumeSteps
    const sortItems = material.discover.examplesSort

    const [section, setSection] = useState(0) // 0: LP, 1: Volume, 2: Contoh/Bukan Contoh
    const [lpIndex, setLpIndex] = useState(alreadyDone ? lpSteps.length : 0)
    const [volIndex, setVolIndex] = useState(alreadyDone ? volSteps.length : 0)
    const [inputVal, setInputVal] = useState('')
    const [hintMsg, setHintMsg] = useState('')
    const [layers, setLayers] = useState(1)
    const [sortedMap, setSortedMap] = useState(() =>
        alreadyDone
            ? Object.fromEntries(sortItems.map((i) => [i.id, true]))
            : {}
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
            setSortedMap((prev) => ({ ...prev, [item.id]: true }))
            setSortFeedback(`Benar! ${item.reason}`)
            playSound('correct', muted)
        } else {
            setSortFeedback(`Coba lagi untuk ${item.name}: ${item.reason}`)
            playSound('wrong', muted)
        }
    }

    const tabs = [
        { id: 0, label: '1. Luas Permukaan', done: lpDone },
        { id: 1, label: '2. Volume Kubus', done: volDone },
        { id: 2, label: '3. Contoh & Bukan Contoh', done: sortDone },
    ]

    return (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
            {/* Sub-tab penemuan konsep */}
            <div className="grid grid-cols-3 gap-3 shrink-0">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                            setSection(tab.id)
                            setHintMsg('')
                            setInputVal('')
                            playSound('click', muted)
                        }}
                        className={`min-h-[48px] px-4 rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${
                            section === tab.id
                                ? 'bg-amber-400 text-slate-950 border-white'
                                : tab.done
                                    ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/60'
                                    : 'bg-slate-950/60 text-white/85 border-white/20'
                        }`}
                    >
                        {tab.done && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* BAGIAN 1: PENEMUAN LUAS PERMUKAAN */}
            {section === 0 && (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-5 flex flex-col justify-between gap-4 overflow-y-auto">
                    {!lpDone ? (
                        <>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-extrabold text-sky-300">
                                        Penyelidikan Luas Permukaan ({lpIndex + 1}/{lpSteps.length})
                                    </span>
                                    <span className="text-lg font-semibold text-white/75">
                                        Salah tidak mengurangi poin atau nyawa
                                    </span>
                                </div>

                                <p className="text-2xl font-extrabold text-white leading-snug">
                                    {lpSteps[lpIndex].question}
                                </p>

                                {lpSteps[lpIndex].type === 'number' ? (
                                    <div className="flex items-center gap-3 pt-1">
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
                                            placeholder="Ketik angka..."
                                            className="w-56 min-h-[52px] px-4 rounded-xl bg-white/10 border-2 border-white/30 text-white text-xl font-extrabold focus:outline-none focus:border-amber-400"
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
                                            Periksa
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-3 gap-3 pt-1">
                                        {lpSteps[lpIndex].options.map((opt, idx) => (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() =>
                                                    checkChoiceStep(lpSteps[lpIndex], idx, () => setLpIndex((p) => p + 1))
                                                }
                                                className="min-h-[56px] px-4 rounded-xl bg-white/10 border-2 border-white/25 text-white font-extrabold text-lg active:scale-95"
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {hintMsg && (
                                    <div className="rounded-xl bg-amber-500/20 border border-amber-400/50 px-4 py-3 text-lg text-amber-100 font-semibold">
                                        Petunjuk Peri Lila: {hintMsg}
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                            <Sparkles className="w-12 h-12 text-emerald-300" />
                            <h3 className="text-2xl font-extrabold text-emerald-300">
                                Hebat! Kamu menemukan aturan Luas Permukaan Kubus!
                            </h3>
                            <p className="text-xl font-bold text-white bg-emerald-500/20 border border-emerald-400/50 px-6 py-3 rounded-xl">
                                6 sisi persegi kongruen → Luas Permukaan = 6 × s × s = 6s²
                            </p>
                            <button
                                type="button"
                                onClick={() => setSection(1)}
                                className="min-h-[52px] px-7 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                            >
                                Lanjut ke Bagian 2: Volume Kubus
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* BAGIAN 2: PENEMUAN VOLUME (KUBUS SATUAN) */}
            {section === 1 && (
                <div className="flex-1 min-h-0 flex flex-row gap-4">
                    <div className="w-5/12 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col items-center justify-between">
                        <div className="text-center">
                            <div className="inline-flex items-center gap-2 text-lg font-extrabold text-sky-300">
                                <Box className="w-5 h-5" />
                                Susun Lapisan Kubus Satuan (3×3×3)
                            </div>
                            <p className="text-lg text-white/85 mt-0.5">
                                {layers} lapis × (3 × 3) = <strong className="text-amber-300">{layers * 9} kubus satuan</strong>
                            </p>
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

                    <div className="w-7/12 rounded-2xl bg-slate-950/65 border border-white/20 p-5 flex flex-col justify-between gap-4">
                        {!volDone ? (
                            <div className="space-y-4">
                                <span className="text-lg font-extrabold text-sky-300">
                                    Penyelidikan Volume ({volIndex + 1}/{volSteps.length})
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
                                        Petunjuk Peri Lila: {hintMsg}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                                <Sparkles className="w-12 h-12 text-emerald-300" />
                                <h3 className="text-2xl font-extrabold text-emerald-300">
                                    Kamu menemukan aturan Volume Kubus!
                                </h3>
                                <p className="text-xl font-bold text-white bg-emerald-500/20 border border-emerald-400/50 px-6 py-3 rounded-xl">
                                    Satu lapis (s × s) ditumpuk s lapis → Volume = s × s × s = s³
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSection(2)}
                                    className="min-h-[52px] px-7 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                >
                                    Lanjut ke Bagian 3: Pilah Contoh
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* BAGIAN 3: PILAH CONTOH & BUKAN CONTOH */}
            {section === 2 && (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col justify-between gap-3">
                    <div className="grid grid-cols-2 gap-3">
                        {sortItems.map((item) => {
                            const done = sortedMap[item.id] === true
                            return (
                                <div
                                    key={item.id}
                                    className={`rounded-xl border-2 p-3.5 flex flex-col justify-between gap-2.5 ${
                                        done
                                            ? 'bg-emerald-500/20 border-emerald-400/70'
                                            : 'bg-white/10 border-white/20'
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xl font-extrabold text-white">
                                                {item.name}
                                            </span>
                                            {done && (
                                                <span className="inline-flex items-center gap-1 text-base font-extrabold text-emerald-300">
                                                    <CheckCircle2 className="w-5 h-5" />
                                                    {item.isExample ? 'Contoh' : 'Bukan Contoh'}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-lg text-white/80 leading-snug mt-0.5">
                                            {item.desc}
                                        </p>
                                    </div>

                                    {!done && (
                                        <div className="grid grid-cols-2 gap-2.5">
                                            <button
                                                type="button"
                                                onClick={() => handleSortPick(item, true)}
                                                className="min-h-[48px] rounded-xl bg-sky-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                            >
                                                Contoh Kubus
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleSortPick(item, false)}
                                                className="min-h-[48px] rounded-xl bg-white/20 text-white font-extrabold text-lg active:scale-95"
                                            >
                                                Bukan Kubus
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>

                    <div className="rounded-xl bg-black/35 border border-white/15 px-4 py-3 text-lg font-semibold text-amber-100">
                        {allDone
                            ? 'Semua penyelidikan selesai! Kamu sekarang boleh menekan tombol Lanjut ke Rangkuman.'
                            : sortFeedback || 'Pilah keempat benda di atas: mana yang termasuk kubus dan mana yang bukan?'}
                    </div>
                </div>
            )}
        </div>
    )
}