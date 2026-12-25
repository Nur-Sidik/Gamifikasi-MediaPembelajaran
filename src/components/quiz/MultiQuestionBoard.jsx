import { useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'

export default function MultiQuestionBoard({
    questions = [],
    onCheckResult,
    onContinue,
    isBoss = false,
}) {
    const [selected, setSelected] = useState({})
    const [checked, setChecked] = useState(false)

    const allAnswered =
        questions.length > 0 && questions.every((q) => selected[q.id] !== undefined)

    const handleSelect = (questionId, optionIndex) => {
        if (checked) return
        setSelected((prev) => ({
            ...prev,
            [questionId]: optionIndex,
        }))
    }

    const handleCheck = () => {
        if (!allAnswered || checked) return
        let correctCount = 0
        questions.forEach((q) => {
            if (selected[q.id] === q.answerIndex) correctCount += 1
        })
        const wrongCount = questions.length - correctCount
        setChecked(true)
        if (onCheckResult) {
            onCheckResult({ correctCount, wrongCount, total: questions.length })
        }
    }

    const handleRetry = () => {
        setSelected({})
        setChecked(false)
    }

    const correctTotal = questions.filter((q) => selected[q.id] === q.answerIndex).length

    return (
        <div className="w-full h-full flex flex-col gap-3 min-h-0">
            <div className="flex-1 min-h-0 overflow-y-auto space-y-3 pr-1">
                {questions.map((q, idx) => {
                    const userAns = selected[q.id]
                    const isCorrect = userAns === q.answerIndex

                    return (
                        <div
                            key={q.id}
                            className="bg-black/35 border border-white/15 rounded-xl p-3 space-y-2"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                                    {idx + 1}. {q.prompt}
                                </p>
                                {checked && (
                                    <span className="shrink-0">
                                        {isCorrect ? (
                                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                        ) : (
                                            <XCircle className="w-5 h-5 text-rose-400" />
                                        )}
                                    </span>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {q.options.map((opt, optIdx) => {
                                    const isPicked = userAns === optIdx
                                    let style = 'bg-white/10 text-white border-white/15'

                                    if (!checked && isPicked) {
                                        style = 'bg-amber-400 text-slate-950 border-white font-extrabold'
                                    } else if (checked) {
                                        if (optIdx === q.answerIndex) {
                                            style = 'bg-emerald-500 text-slate-950 border-emerald-200 font-extrabold'
                                        } else if (isPicked && !isCorrect) {
                                            style = 'bg-rose-500 text-white border-rose-200 font-bold'
                                        } else {
                                            style = 'bg-white/5 text-white/50 border-white/10'
                                        }
                                    }

                                    return (
                                        <button
                                            key={optIdx}
                                            type="button"
                                            disabled={checked}
                                            onClick={() => handleSelect(q.id, optIdx)}
                                            className={`text-left text-xs px-3 py-2.5 rounded-lg border transition-transform active:scale-95 ${style}`}
                                        >
                                            {String.fromCharCode(65 + optIdx)}. {opt}
                                        </button>
                                    )
                                })}
                            </div>

                            {checked && !isCorrect && (
                                <div className="text-xs bg-amber-500/20 border border-amber-400/40 text-amber-200 rounded-lg px-3 py-2">
                                    <span className="font-bold">Petunjuk Peri Penyelamat: </span>
                                    {q.hint}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {!checked ? (
                    <button
                        type="button"
                        disabled={!allAnswered}
                        onClick={handleCheck}
                        className={`w-full py-3 rounded-xl font-extrabold text-sm transition-all ${allAnswered
                                ? 'bg-amber-400 text-slate-950 active:scale-95 cursor-pointer'
                                : 'bg-white/15 text-white/40 cursor-not-allowed'
                            }`}
                    >
                        {allAnswered
                            ? 'Cek Jawabanmu!'
                            : `Jawab Semua Soal (${Object.keys(selected).length}/${questions.length})`}
                    </button>
                ) : (
                    <>
                        <div className="text-xs font-bold text-white/90">
                            Benar: {correctTotal}/{questions.length}
                        </div>
                        <div className="flex gap-2">
                            {correctTotal < questions.length && (
                                <button
                                    type="button"
                                    onClick={handleRetry}
                                    className="px-4 py-2.5 rounded-xl bg-white/20 text-white font-bold text-xs active:scale-95"
                                >
                                    Coba Lagi
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={onContinue}
                                className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs active:scale-95"
                            >
                                {isBoss ? 'Lihat Hasil Evaluasi' : 'Lanjut ke Peta'}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}