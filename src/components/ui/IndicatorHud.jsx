import { PK_INDICATORS } from '../../data/indicators';

export default function IndicatorHud({ activePkId = 1, completedPkIds = [], rmePhase = 'Use of Context' }) {
    return (
        <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5 rounded-2xl border border-amber-300/40 bg-slate-900/80 px-2.5 py-1.5 backdrop-blur-md shadow-lg">
                {PK_INDICATORS.map((item) => {
                    const isDone = completedPkIds.includes(item.id);
                    const isActive = item.id === activePkId;

                    return (
                        <div
                            key={item.id}
                            title={item.full}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${isActive
                                    ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 ring-2 ring-amber-200 shadow-md scale-105'
                                    : isDone
                                        ? 'bg-emerald-500/80 text-white'
                                        : 'bg-slate-800/70 text-slate-300 border border-slate-700'
                                }`}
                        >
                            {isDone ? '✓ ' : `${item.id}. `}
                            {item.short}
                        </div>
                    );
                })}
            </div>

            <div className="rounded-full border border-teal-300/50 bg-teal-900/80 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-teal-100 backdrop-blur-sm">
                PENDEKATAN RME: {rmePhase}
            </div>
        </div>
    );
}