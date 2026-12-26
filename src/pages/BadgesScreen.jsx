import {
    Award,
    Box,
    Package,
    Tent,
    Triangle,
    Pyramid,
    Lightbulb,
    Flame,
    Crown,
    Lock,
    CheckCircle2,
} from 'lucide-react'
import { BADGES } from '../data/badges'

const ICON_MAP = {
    Box,
    Package,
    Tent,
    Triangle,
    Pyramid,
    Lightbulb,
    Flame,
    Crown,
}

export default function BadgesScreen({ earnedBadges = [], onBack }) {
    return (
        <div className="w-full h-full flex flex-col gap-3">
            <div className="flex items-center justify-between bg-black/40 px-4 py-2 rounded-xl shrink-0">
                <div className="flex items-center gap-2.5 font-extrabold text-xl text-amber-300">
                    <Award className="w-6 h-6" />
                    <span>Koleksi Lencana ({earnedBadges.length}/{BADGES.length})</span>
                </div>
                <button
                    type="button"
                    onClick={onBack}
                    className="min-h-[48px] px-5 rounded-xl bg-white/20 text-white font-bold text-lg active:scale-95"
                >
                    Kembali
                </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto bg-slate-950/60 border border-white/15 rounded-2xl p-5">
                <div className="grid grid-cols-4 gap-4">
                    {BADGES.map((badge) => {
                        const unlocked = earnedBadges.includes(badge.id)
                        const IconComp = ICON_MAP[badge.icon] || Award

                        return (
                            <div
                                key={badge.id}
                                className={`rounded-2xl border-2 p-4 flex flex-col items-center text-center justify-between gap-3 min-h-[210px] transition-all ${
                                    unlocked
                                        ? `${badge.color} shadow-lg`
                                        : 'bg-slate-900/80 border-slate-700 text-slate-400 grayscale opacity-70'
                                }`}
                            >
                                <div
                                    className={`w-16 h-16 rounded-full border-2 flex items-center justify-center ${
                                        unlocked
                                            ? 'bg-slate-950/40 border-current'
                                            : 'bg-slate-800 border-slate-600'
                                    }`}
                                >
                                    {unlocked ? (
                                        <IconComp className="w-9 h-9" />
                                    ) : (
                                        <Lock className="w-8 h-8 text-slate-400" />
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <h3
                                        className={`text-xl font-extrabold leading-snug ${
                                            unlocked ? 'text-white' : 'text-slate-300'
                                        }`}
                                    >
                                        {badge.name}
                                    </h3>
                                    <p className="text-base leading-snug opacity-90">
                                        {badge.desc}
                                    </p>
                                </div>

                                <span
                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-base font-extrabold ${
                                        unlocked
                                            ? 'bg-emerald-500/25 text-emerald-200'
                                            : 'bg-slate-800 text-slate-400'
                                    }`}
                                >
                                    {unlocked ? (
                                        <>
                                            <CheckCircle2 className="w-4 h-4" />
                                            <span>Diperoleh</span>
                                        </>
                                    ) : (
                                        <span>Terkunci</span>
                                    )}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}