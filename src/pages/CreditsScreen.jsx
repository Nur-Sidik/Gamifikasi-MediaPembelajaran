import { ShieldCheck } from 'lucide-react'
import { APP_META } from '../data/meta'

export default function CreditsScreen({ onBack }) {
    return (
        <div className="w-full h-full flex flex-col gap-3">
            <div className="flex items-center justify-between bg-black/30 px-4 py-2 rounded-xl">
                <div className="flex items-center gap-2 font-extrabold text-sm text-sky-300">
                    <ShieldCheck className="w-4 h-4" />
                    Referensi, Kredit & Lisensi
                </div>
                <button
                    onClick={onBack}
                    className="px-3 py-1 rounded-lg bg-white/20 text-xs font-bold active:scale-95"
                >
                    Kembali
                </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto bg-black/30 border border-white/10 rounded-2xl p-5 space-y-5">
                <div className="space-y-2">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                        Referensi Materi
                    </h3>
                    {APP_META.references.map((ref, idx) => (
                        <div key={idx} className="text-sm bg-white/10 rounded-xl px-4 py-2.5 text-white/90">
                            {ref}
                        </div>
                    ))}
                </div>

                <div className="space-y-2">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                        Atribusi Aset & Lisensi
                    </h3>
                    {APP_META.credits.map((c, idx) => (
                        <div
                            key={idx}
                            className="flex flex-wrap items-center justify-between gap-2 text-sm bg-white/10 rounded-xl px-4 py-2.5"
                        >
                            <span className="font-bold text-white">{c.item}</span>
                            <span className="text-xs text-white/75">{c.license}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}