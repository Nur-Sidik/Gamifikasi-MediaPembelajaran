import { useState } from 'react'
import { CheckCircle2, XCircle, Layers } from 'lucide-react'
import ShapeViewer3D from '../../game/ShapeViewer3D'
import { playSound } from '../../utils/sound'

function NetMiniSvg({ cells = [] }) {
    return (
        <svg viewBox="0 0 180 96" className="w-full h-24">
            {cells.map(([col, row], idx) => (
                <rect
                    key={idx}
                    x={12 + col * 26}
                    y={10 + row * 26}
                    width="24"
                    height="24"
                    rx="3"
                    fill="rgba(56, 189, 248, 0.85)"
                    stroke="#ffffff"
                    strokeWidth="2"
                />
            ))}
        </svg>
    )
}

export default function CubeExplorePanel({ material, color, muted = false }) {
    const [unfold, setUnfold] = useState(0)
    const [testedMap, setTestedMap] = useState({})
    const [lastFeedback, setLastFeedback] = useState(null)

    const candidates = material?.explore?.netCandidates || []

    const handleTestNet = (item) => {
        setTestedMap((prev) => ({ ...prev, [item.id]: item.isValid }))
        setLastFeedback(item)
        playSound(item.isValid ? 'correct' : 'wrong', muted)
    }

    return (
        <div className="flex-1 min-h-0 flex flex-row gap-4">
            {/* Kiri: Model 3D Kubus yang bisa dibuka menjadi jaring-jaring */}
            <div className="w-1/2 h-full rounded-2xl bg-slate-950/60 border border-white/20 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-lg font-extrabold text-sky-300">
                        <Layers className="w-5 h-5" />
                        Model 3D &amp; Jaring-Jaring Kubus
                    </span>
                    <span className="text-lg font-bold text-white/80">
                        {Math.round(unfold * 100)}% terbuka
                    </span>
                </div>

                <div className="flex-1 min-h-0 rounded-xl bg-black/35 border border-white/10 overflow-hidden">
                    <ShapeViewer3D
                        shape="kubus"
                        color={color}
                        autoRotate={unfold === 0}
                        unfoldProgress={unfold}
                    />
                </div>

                <div className="space-y-2.5 shrink-0">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={Math.round(unfold * 100)}
                        onChange={(e) => setUnfold(Number(e.target.value) / 100)}
                        aria-label="Pengatur buka tutup jaring-jaring kubus"
                        className="w-full h-3 accent-amber-400 cursor-pointer"
                    />
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                setUnfold(0)
                                playSound('click', muted)
                            }}
                            className="min-h-[48px] px-4 rounded-xl bg-white/15 text-white font-bold text-lg active:scale-95"
                        >
                            Lipat Jadi Kubus
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setUnfold(1)
                                playSound('click', muted)
                            }}
                            className="min-h-[48px] px-4 rounded-xl bg-sky-400 text-slate-950 font-extrabold text-lg active:scale-95"
                        >
                            Buka Jaring-Jaring
                        </button>
                    </div>
                </div>
            </div>

            {/* Kanan: Menebak susunan 6 persegi yang bisa dilipat menjadi kubus */}
            <div className="w-1/2 h-full rounded-2xl bg-slate-950/60 border border-white/20 p-4 flex flex-col gap-3 min-h-0">
                <div>
                    <h3 className="text-xl font-extrabold text-amber-300">
                        Uji Susunan 6 Persegi
                    </h3>
                    <p className="text-lg text-white/90 leading-snug mt-1">
                        Ketuk setiap pola untuk menebak mana yang bisa dilipat menjadi kubus utuh.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {candidates.map((item) => {
                        const status = testedMap[item.id]
                        let borderClass = 'border-white/20 bg-white/10'
                        if (status === true) borderClass = 'border-emerald-400 bg-emerald-500/20'
                        if (status === false) borderClass = 'border-rose-400 bg-rose-500/20'

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleTestNet(item)}
                                className={`min-h-[48px] rounded-xl border-2 p-2.5 flex flex-col items-center justify-between transition-transform active:scale-95 ${borderClass}`}
                            >
                                <NetMiniSvg cells={item.cells} />
                                <div className="w-full flex items-center justify-between px-1 mt-1">
                                    <span className="text-lg font-extrabold text-white">
                                        {item.title}
                                    </span>
                                    {status === true && <CheckCircle2 className="w-6 h-6 text-emerald-300" />}
                                    {status === false && <XCircle className="w-6 h-6 text-rose-300" />}
                                </div>
                            </button>
                        )
                    })}
                </div>

                <div className="flex-1 min-h-0 flex items-center">
                    {lastFeedback ? (
                        <div
                            className={`w-full rounded-xl border px-4 py-3 text-lg font-semibold leading-snug ${
                                lastFeedback.isValid
                                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-100'
                                    : 'bg-amber-500/20 border-amber-400/50 text-amber-100'
                            }`}
                        >
                            <span className="font-extrabold">{lastFeedback.title}: </span>
                            {lastFeedback.feedback}
                        </div>
                    ) : (
                        <div className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-lg text-white/75">
                            Coba geser model 3D di kiri, lalu ketuk keempat pola di atas untuk melihat hasilnya.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}