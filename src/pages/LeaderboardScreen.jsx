import { useState } from 'react'
import { Trophy, PlusCircle, Trash2, CheckCircle2, AlertCircle } from 'lucide-react'
import { sortLeaderboard } from '../utils/scoreCode'

export default function LeaderboardScreen({
    entries = [],
    onImportCode,
    onClearAll,
    onBack,
}) {
    const [codeInput, setCodeInput] = useState('')
    const [feedback, setFeedback] = useState(null) // { ok: boolean, message: string }
    const [confirmClear, setConfirmClear] = useState(false)

    const sorted = sortLeaderboard(entries)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!codeInput.trim()) {
            setFeedback({ ok: false, message: 'Masukkan Kode Skor terlebih dahulu.' })
            return
        }
        const res = onImportCode(codeInput)
        if (res.valid) {
            setFeedback({
                ok: true,
                message: res.updated
                    ? `Data ${res.entry.name} berhasil diperbarui.`
                    : `${res.entry.name} ditambahkan ke papan peringkat.`,
            })
            setCodeInput('')
        } else {
            setFeedback({ ok: false, message: res.error })
        }
    }

    const handleConfirmClear = () => {
        onClearAll()
        setConfirmClear(false)
        setFeedback({ ok: true, message: 'Papan peringkat berhasil dikosongkan.' })
    }

    return (
        <div className="w-full h-full flex flex-col gap-3">
            <div className="flex items-center justify-between bg-black/40 px-4 py-2 rounded-xl shrink-0">
                <div className="flex items-center gap-2.5 font-extrabold text-xl text-amber-300">
                    <Trophy className="w-6 h-6" />
                    <span>Papan Peringkat Kelas</span>
                </div>
                <button
                    type="button"
                    onClick={onBack}
                    className="min-h-[48px] px-5 rounded-xl bg-white/20 text-white font-bold text-lg active:scale-95"
                >
                    Kembali
                </button>
            </div>

            {/* Form Input Kode Skor */}
            <form
                onSubmit={handleSubmit}
                className="bg-slate-950/65 border border-white/20 rounded-2xl p-4 space-y-3 shrink-0"
            >
                <div className="flex items-center gap-3">
                    <input
                        type="text"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                        placeholder="Tempel Kode Skor (contoh: DINA.30.120.7.XXXX)"
                        className="flex-1 min-h-[50px] px-4 rounded-xl bg-white/10 border-2 border-white/25 text-white text-lg font-bold tracking-wide focus:outline-none focus:border-amber-400"
                    />
                    <button
                        type="submit"
                        className="min-h-[50px] px-6 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg flex items-center gap-2 shrink-0 active:scale-95"
                    >
                        <PlusCircle className="w-5 h-5" />
                        <span>Masukkan</span>
                    </button>
                </div>

                {feedback && (
                    <div
                        className={`rounded-xl px-4 py-2.5 text-lg font-bold flex items-center gap-2 ${
                            feedback.ok
                                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-100'
                                : 'bg-rose-500/20 border border-rose-400/50 text-rose-100'
                        }`}
                    >
                        {feedback.ok ? (
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                        ) : (
                            <AlertCircle className="w-5 h-5 shrink-0" />
                        )}
                        <span>{feedback.message}</span>
                    </div>
                )}
            </form>

            {/* Tabel Peringkat */}
            <div className="flex-1 min-h-0 overflow-y-auto bg-slate-950/65 border border-white/20 rounded-2xl p-4">
                {sorted.length === 0 ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center text-white/75 space-y-2">
                        <Trophy className="w-12 h-12 text-amber-300/60" />
                        <p className="text-xl font-extrabold">Belum ada data peringkat.</p>
                        <p className="text-lg">
                            Masukkan Kode Skor dari layar hasil akhir untuk mengisi papan kelas.
                        </p>
                    </div>
                ) : (
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-white/20 text-amber-300 text-lg">
                                <th className="py-2.5 px-3 w-24">Peringkat</th>
                                <th className="py-2.5 px-3">Nama</th>
                                <th className="py-2.5 px-3 text-center">Skor Evaluasi</th>
                                <th className="py-2.5 px-3 text-center">Poin</th>
                                <th className="py-2.5 px-3 text-center">Lencana</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sorted.map((item, idx) => (
                                <tr
                                    key={item.name}
                                    className={`border-b border-white/10 text-xl font-bold ${
                                        idx === 0
                                            ? 'bg-amber-400/15 text-amber-200'
                                            : idx % 2 === 0
                                                ? 'bg-white/5 text-white'
                                                : 'text-white/90'
                                    }`}
                                >
                                    <td className="py-3 px-3 font-extrabold">#{idx + 1}</td>
                                    <td className="py-3 px-3 font-extrabold">{item.name}</td>
                                    <td className="py-3 px-3 text-center text-emerald-300 font-extrabold">
                                        {item.evalScore}
                                    </td>
                                    <td className="py-3 px-3 text-center text-amber-300">
                                        {item.score}
                                    </td>
                                    <td className="py-3 px-3 text-center text-sky-300">
                                        {item.badgeCount}/8
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Footer Hapus Papan Peringkat dengan Konfirmasi */}
            <div className="flex items-center justify-between gap-3 shrink-0">
                <p className="text-base font-semibold text-white/75">
                    Urutan: Skor Evaluasi → Poin → Jumlah Lencana. Tersimpan di perangkat ini.
                </p>

                {sorted.length > 0 && (
                    !confirmClear ? (
                        <button
                            type="button"
                            onClick={() => setConfirmClear(true)}
                            className="min-h-[48px] px-5 rounded-xl bg-rose-500/25 border border-rose-400/60 text-rose-200 font-extrabold text-lg flex items-center gap-2 active:scale-95"
                        >
                            <Trash2 className="w-5 h-5" />
                            <span>Hapus Papan Peringkat</span>
                        </button>
                    ) : (
                        <div className="flex items-center gap-2.5 bg-rose-950/80 border border-rose-400/60 px-4 py-1.5 rounded-xl">
                            <span className="text-lg font-bold text-rose-100">
                                Yakin hapus semua?
                            </span>
                            <button
                                type="button"
                                onClick={handleConfirmClear}
                                className="min-h-[48px] px-4 rounded-xl bg-rose-500 text-white font-extrabold text-lg active:scale-95"
                            >
                                Ya, Hapus
                            </button>
                            <button
                                type="button"
                                onClick={() => setConfirmClear(false)}
                                className="min-h-[48px] px-4 rounded-xl bg-white/15 text-white font-bold text-lg active:scale-95"
                            >
                                Batal
                            </button>
                        </div>
                    )
                )}
            </div>
        </div>
    )
}