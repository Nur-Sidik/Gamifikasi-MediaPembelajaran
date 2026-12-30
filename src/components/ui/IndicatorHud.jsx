import { PK_INDICATORS } from '../../data/indicators'

export default function IndicatorHud({
    activePkId = 1,
    completedPkIds = [],
    selectedPkId = null,
    onSelectIndicator,
    rmePhase = 'Use of Context',
}) {
    return (
        <div className="flex flex-col items-center gap-1.5 min-w-0">
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-amber-300/40 bg-slate-950/60 px-2.5 py-1.5 backdrop-blur-md shadow-lg">
                {PK_INDICATORS.map((item) => {
                    const isDone = completedPkIds.includes(item.id)
                    const isActive = item.id === activePkId
                    const isSelected = item.id === selectedPkId

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelectIndicator?.(item)}
                            title={`Klik untuk penjelasan: ${item.full}`}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all active:scale-95 cursor-pointer ${
                                isSelected
                                    ? 'bg-cyan-400 text-slate-950 ring-2 ring-white shadow-md scale-105'
                                    : isActive
                                        ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 ring-2 ring-amber-200 shadow-md'
                                        : isDone
                                            ? 'bg-emerald-500/85 text-white hover:bg-emerald-400 hover:text-slate-950'
                                            : 'bg-slate-800/75 text-slate-200 border border-white/20 hover:border-cyan-300/70 hover:bg-slate-700/80'
                            }`}
                        >
                            {isDone ? '✓ ' : `${item.id}. `}
                            {item.short}
                        </button>
                    )
                })}
            </div>

            <div className="rounded-full border border-teal-300/50 bg-teal-900/75 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-teal-100 backdrop-blur-sm">
                PENDEKATAN RME: {rmePhase}
            </div>
        </div>
    )
}