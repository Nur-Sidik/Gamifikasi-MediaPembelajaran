import { useState } from 'react'
import { CheckCircle2, XCircle, Layers, Grid2X2, RotateCcw } from 'lucide-react'
import ShapeViewer3D from '../../game/ShapeViewer3D'
import { playSound } from '../../utils/sound'

function NetMiniSvg({ cells = [], highlight = 'default' }) {
    const fill =
        highlight === 'valid'
            ? 'rgba(52, 211, 153, 0.88)'
            : highlight === 'invalid'
                ? 'rgba(251, 113, 133, 0.85)'
                : 'rgba(56, 189, 248, 0.85)'

    return (
        <svg viewBox="0 0 186 102" className="w-full h-28">
            {cells.map(([col, row], idx) => (
                <rect
                    key={idx}
                    x={12 + col * 27}
                    y={10 + row * 27}
                    width="25"
                    height="25"
                    rx="4"
                    fill={fill}
                    stroke="#ffffff"
                    strokeWidth="2.2"
                />
            ))}
        </svg>
    )
}

export default function CubeExplorePanel({
    material,
    color,
    savedState = {},
    onUpdateState,
    muted = false,
}) {
    const [task, setTaskState] = useState(typeof savedState.task === 'number' ? savedState.task : 0)
    const [unfold, setUnfoldState] = useState(typeof savedState.unfold === 'number' ? savedState.unfold : 0)
    const [testedMap, setTestedMap] = useState(savedState.testedMap || {})
    const [lastFeedback, setLastFeedback] = useState(null)

    const candidates = material?.explore?.netCandidates || []

    const setTask = (next) => {
        setTaskState(next)
        onUpdateState?.({ task: next })
    }

    const setUnfold = (next) => {
        setUnfoldState(next)
        onUpdateState?.({ unfold: next })
    }

    const handleTestNet = (item) => {
        const nextMap = { ...testedMap, [item.id]: item.isValid }
        setTestedMap(nextMap)
        setLastFeedback(item)
        onUpdateState?.({ testedMap: nextMap })
        playSound(item.isValid ? 'correct' : 'wrong', muted)
    }

    const handleRetryNets = () => {
        setTestedMap({})
        setLastFeedback(null)
        onUpdateState?.({ testedMap: {} })
        playSound('click', muted)
    }

    return (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3 shrink-0">
                <button
                    type="button"
                    onClick={() => {
                        setTask(0)
                        playSound('click', muted)
                    }}
                    className={`min-h-[48px] px-4 rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${
                        task === 0
                            ? 'bg-sky-400 text-slate-950 border-white'
                            : 'bg-slate-950/60 text-white/85 border-white/20'
                    }`}
                >
                    <Layers className="w-5 h-5" />
                    <span>1. Buka Jaring-Jaring 3D</span>
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setTask(1)
                        playSound('click', muted)
                    }}
                    className={`min-h-[48px] px-4 rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${
                        task === 1
                            ? 'bg-amber-400 text-slate-950 border-white'
                            : 'bg-slate-950/60 text-white/85 border-white/20'
                    }`}
                >
                    <Grid2X2 className="w-5 h-5" />
                    <span>2. Tebak Pola Lipatan</span>
                </button>
            </div>

            {task === 0 && (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-4">
                        <p className="text-xl font-extrabold text-white">
                            {material.explore.unfoldInstruction}
                        </p>
                        <span className="px-4 py-1.5 rounded-xl bg-sky-400/20 border border-sky-300/40 text-sky-200 text-lg font-extrabold shrink-0">
                            {Math.round(unfold * 100)}% terbuka
                        </span>
                    </div>

                    <div className="flex-1 min-h-0 rounded-2xl bg-black/35 border border-white/10 overflow-hidden">
                        <ShapeViewer3D
                            shape="kubus"
                            color={color}
                            autoRotate={unfold === 0}
                            unfoldProgress={unfold}
                        />
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                        <button
                            type="button"
                            onClick={() => {
                                setUnfold(0)
                                playSound('click', muted)
                            }}
                            className="min-h-[48px] px-5 rounded-xl bg-white/15 text-white font-extrabold text-lg shrink-0 active:scale-95"
                        >
                            Lipat
                        </button>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={Math.round(unfold * 100)}
                            onChange={(e) => setUnfold(Number(e.target.value) / 100)}
                            aria-label="Pengatur buka tutup jaring-jaring kubus"
                            className="flex-1 h-3.5 accent-amber-400 cursor-pointer"
                        />
                        <button
                            type="button"
                            onClick={() => {
                                setUnfold(1)
                                playSound('click', muted)
                            }}
                            className="min-h-[48px] px-5 rounded-xl bg-sky-400 text-slate-950 font-extrabold text-lg shrink-0 active:scale-95"
                        >
                            Buka Penuh
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setTask(1)
                                playSound('click', muted)
                            }}
                            className="min-h-[48px] px-5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg shrink-0 active:scale-95"
                        >
                            Uji Pola →
                        </button>
                    </div>
                </div>
            )}

            {task === 1 && (
                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-4 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-xl font-extrabold text-white">
                            {material.explore.netInstruction}
                        </p>
                        {Object.keys(testedMap).length > 0 && (
                            <button
                                type="button"
                                onClick={handleRetryNets}
                                className="min-h-[48px] px-4 rounded-xl bg-sky-500/25 border border-sky-400/50 text-sky-100 font-extrabold text-lg flex items-center gap-1.5 shrink-0 active:scale-95"
                            >
                                <RotateCcw className="w-5 h-5" />
                                <span>Coba Lagi dari Awal</span>
                            </button>
                        )}
                    </div>

                    <div className="flex-1 min-h-0 grid grid-cols-4 gap-3 items-center">
                        {candidates.map((item) => {
                            const status = testedMap[item.id]
                            const highlight =
                                status === true ? 'valid' : status === false ? 'invalid' : 'default'
                            const borderClass =
                                status === true
                                    ? 'border-emerald-400 bg-emerald-500/20'
                                    : status === false
                                        ? 'border-rose-400 bg-rose-500/20'
                                        : 'border-white/20 bg-white/10'

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleTestNet(item)}
                                    className={`h-full max-h-[240px] rounded-2xl border-2 p-3 flex flex-col items-center justify-between transition-transform active:scale-95 ${borderClass}`}
                                >
                                    <NetMiniSvg cells={item.cells} highlight={highlight} />
                                    <div className="w-full flex items-center justify-between px-1">
                                        <span className="text-xl font-extrabold text-white">
                                            {item.title}
                                        </span>
                                        {status === true && (
                                            <CheckCircle2 className="w-7 h-7 text-emerald-300" />
                                        )}
                                        {status === false && (
                                            <XCircle className="w-7 h-7 text-rose-300" />
                                        )}
                                    </div>
                                </button>
                            )
                        })}
                    </div>

                    <div
                        className={`rounded-xl border px-4 py-3 text-lg font-bold ${
                            lastFeedback
                                ? lastFeedback.isValid
                                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-100'
                                    : 'bg-amber-500/20 border-amber-400/50 text-amber-100'
                                : 'bg-white/5 border-white/15 text-white/75'
                        }`}
                    >
                        {lastFeedback ? (
                            <>
                                <span className="font-extrabold">{lastFeedback.title}: </span>
                                {lastFeedback.feedback}
                            </>
                        ) : (
                            'Ketuk salah satu gambar pola di atas untuk melihat hasilnya.'
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}