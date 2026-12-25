import { useEffect, useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'
import { playSound } from '../../utils/sound'

export default function MultiQuestionBoard({
    questions = [],
    onCheckResult,
    onContinue,
    isBoss = false,
    muted = false,
    continueLabel = 'Lanjut ke Refleksi',
}) {
    const [selected, setSelected] = useState({})
    const [lockedCorrect, setLockedCorrect] = useState({})
    const [attemptCount, setAttemptCount] = useState(0)
    const [checked, setChecked] = useState(false)

    // Reset saat pindah level/paket soal
    useEffect(() => {
        setSelected({})
        setLockedCorrect({})
        setAttemptCount(0)
        setChecked(false)
    }, [questions])

    const allAnswered =
        questions.length > 0 && questions.every((q) => selected[q.id] !== undefined)

    const handleSelect = (questionId, optionIndex) => {
        if (checked || lockedCorrect[questionId]) return
        setSelected((prev) => ({
            ...prev,
            [questionId]: optionIndex,
        }))
        playSound('click', muted)
    }

    const handleCheck = () => {
        if (!allAnswered || checked) return
        const nextAttempt = attemptCount + 1
        let correctCount = 0
        const nextLocked = { ...lockedCorrect }

        questions.forEach((q) => {
            if (selected[q.id] === q.answerIndex) {
                correctCount += 1
                nextLocked[q.id] = true
            }
        })

        const wrongCount = questions.length - correctCount
        setAttemptCount(nextAttempt)
        setLockedCorrect(nextLocked)
        setChecked(true)

        playSound(wrongCount === 0 ? 'success' : 'wrong', muted)

        if (onCheckResult) {
            onCheckResult({
                correctCount,
                wrongCount,
                total: questions.length,
                attempt: nextAttempt,
                isFirstAttempt: nextAttempt === 1,
                recoveredAfterRetry: nextAttempt > 1 && wrongCount === 0,
            })
        }
    }

    const handleRetry = () => {
        // Pertahankan soal yang sudah benar, kosongkan yang salah untuk dicoba lagi
        const nextSelected = {}
        questions.forEach((q) => {
            if (lockedCorrect[q.id]) {
                nextSelected[q.id] = selected[q.id]
            }
        })
        setSelected(nextSelected)
        setChecked(false)
        playSound('click', muted)
    }

    const correctTotal = questions.filter((q) => selected[q.id] === q.answerIndex).length
    const showAnswerKey = checked && attemptCount >= 2

    return (
        <div className="w-full h-full flex flex-col gap-3 min-h-0">
            <div className="flex-1 min-h-0 overflow-y-auto space-y-3 pr-1">
                {questions.map((q, idx) => {
                    const userAns = selected[q.id]
                    const isCorrect = userAns === q.answerIndex
                    const isLocked = lockedCorrect[q.id] === true

                    return (
                        <div
                            key={q.id}
                            className="bg-slate-950/65 border border-white/20 rounded-2xl p-4 space-y-3"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <p className="text-lg font-extrabold text-white leading-snug">
                                    {idx + 1}. {q.prompt}
                                </p>
                                {(checked || isLocked) && (
                                    <span className="shrink-0">
                                        {isCorrect ? (
                                            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                                        ) : (
                                            <XCircle className="w-7 h-7 text-rose-400" />
                                        )}
                                    </span>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {q.options.map((opt, optIdx) => {
                                    const isPicked = userAns === optIdx
                                    let style = 'bg-white/10 text-white border-white/20'

                                    if (!checked && !isLocked && isPicked) {
                                        style = 'bg-amber-400 text-slate-950 border-white font-extrabold'
                                    } else if (isLocked && optIdx === q.answerIndex) {
                                        style = 'bg-emerald-500 text-slate-950 border-emerald-200 font-extrabold'
                                    } else if (checked) {
                                        if (isPicked && isCorrect) {
                                            style = 'bg-emerald-500 text-slate-950 border-emerald-200 font-extrabold'
                                        } else if (isPicked && !isCorrect) {
                                            style = 'bg-rose-500 text-white border-rose-200 font-extrabold'
                                        } else if (showAnswerKey && optIdx === q.answerIndex) {
                                            style = 'bg-emerald-500/85 text-slate-950 border-emerald-200 font-extrabold'
                                        } else {
                                            style = 'bg-white/5 text-white/55 border-white/10'
                                        }
                                    }

                                    return (
                                        <button
                                            key={optIdx}
                                            type="button"
                                            disabled={checked || isLocked}
                                            onClick={() => handleSelect(q.id, optIdx)}
                                            className={`min-h-[48px] text-left text-lg px-4 py-2.5 rounded-xl border-2 transition-transform active:scale-95 ${style}`}
                                        >
                                            {String.fromCharCode(65 + optIdx)}. {opt}
                                        </button>
                                    )
                                })}
                            </div>

                            {checked && !isCorrect && (
                                <div className="text-lg bg-amber-500/20 border border-amber-400/50 text-amber-100 rounded-xl px-4 py-2.5">
                                    {isBoss && !showAnswerKey ? (
                                        <span>Belum tepat. Periksa kembali langkah perhitunganmu, lalu coba lagi!</span>
                                    ) : (
                                        <>
                                            <span className="font-extrabold">Petunjuk Peri Lila: </span>
                                            {q.hint}
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 shrink-0">
                {!checked ? (
                    <button
                        type="button"
                        disabled={!allAnswered}
                        onClick={handleCheck}
                        className={`w-full min-h-[52px] rounded-xl font-extrabold text-xl transition-all ${
                            allAnswered
                                ? 'bg-amber-400 text-slate-950 active:scale-95 cursor-pointer'
                                : 'bg-white/15 text-white/45 cursor-not-allowed'
                        }`}
                    >
                        {allAnswered
                            ? attemptCount === 0
                                ? 'Cek Jawabanmu!'
                                : 'Cek Percobaan Kedua'
                            : `Jawab Semua Soal (${Object.keys(selected).length}/${questions.length})`}
                    </button>
                ) : (
                    <>
                        <div className="text-lg font-extrabold text-white">
                            Benar: {correctTotal}/{questions.length}
                            {attemptCount === 1 && correctTotal < questions.length
                                ? ' — Coba lagi tanpa mengurangi poin!'
                                : showAnswerKey && correctTotal < questions.length
                                    ? ' — Kunci jawaban ditampilkan hijau.'
                                    : ''}
                        </div>
                        <div className="flex gap-3">
                            {correctTotal < questions.length && (
                                <button
                                    type="button"
                                    onClick={handleRetry}
                                    className="min-h-[48px] px-5 rounded-xl bg-white/20 text-white font-extrabold text-lg active:scale-95"
                                >
                                    Coba Lagi
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={onContinue}
                                className="min-h-[48px] px-6 rounded-xl bg-emerald-400 text-slate-950 font-extrabold text-lg active:scale-95"
                            >
                                {continueLabel}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}