import { Target } from 'lucide-react'
import { APP_META } from '../data/meta'

export default function ObjectivesScreen({ onBack }) {
    return (
        <div className="w-full h-full flex flex-col gap-3">
            <div className="flex items-center justify-between bg-black/30 px-4 py-2 rounded-xl">
                <div className="flex items-center gap-2 font-extrabold text-sm text-emerald-300">
                    <Target className="w-4 h-4" />
                    Tujuan Pembelajaran
                </div>
                <button
                    onClick={onBack}
                    className="px-3 py-1 rounded-lg bg-white/20 text-xs font-bold active:scale-95"
                >
                    Kembali
                </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto bg-black/30 border border-white/10 rounded-2xl p-5 space-y-3">
                <p className="text-sm text-white/80 mb-2">
                    Setelah menyelesaikan petualangan {APP_META.title}, kamu diharapkan mampu:
                </p>
                {APP_META.objectives.map((obj, idx) => (
                    <div
                        key={idx}
                        className="flex items-start gap-3 bg-white/10 rounded-xl px-4 py-3 text-sm"
                    >
                        <span className="w-6 h-6 shrink-0 rounded-full bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center">
                            {idx + 1}
                        </span>
                        <p className="text-white/90 leading-relaxed">{obj}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}