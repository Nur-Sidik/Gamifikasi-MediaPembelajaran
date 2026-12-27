import { useEffect, useState } from 'react'
import { CheckCircle2, XCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { playSound } from '../../utils/sound'

export default function MultiQuestionBoard({
    questions = [],
    scoredMap = {},
    onCheckResult,
    onContinue,
    isBoss = false,
    muted = false,
    continueLabel = 'Lanjut ke Refleksi',
}) {
    const [activeIdx, setActiveIdx] = useState(0)
    const [selected, setSelected] = useState({})
    const [lockedCorrect, setLockedCorrect] = useState({})
    const [attemptCount, setAttemptCount] = useState(0)
    const [checked, setChecked] = useState(false)

    useEffect(() => {
        setActiveIdx(0)
        setSelected({})
        setLockedCorrect({})
        setAttemptCount(0)
        setChecked(false)
    }, [questions])

    const q = questions[activeIdx]
    const allAnswered =
        questions.length > 0 && questions.every((item) => selected[item.id] !== undefined)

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
        let newlyCorrectCount = 0
        let earnedPoints = 0
        const nextLocked = { ...lockedCorrect }
        const newlyScoredIds = []

        const tierPoints = nextAttempt === 1 ? 10 : nextAttempt === 2 ? 5 : 0

        questions.forEach((item) => {
            if (selected[item.id] === item.answerIndex) {
                correctCount += 1
                nextLocked[item.id] = true

                const prevTier = scoredMap[item.id] || 0
                if (tierPoints > prevTier) {
                    newlyCorrectCount += 1
                    earnedPoints += tierPoints - prevTier
                    newlyScoredIds.push({ id: item.id, tier: tierPoints })
                }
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
                newlyCorrectCount,
                earnedPoints,
                newlyScoredIds,
                total: questions.length,
                attempt: nextAttempt,
                isFirstAttempt: nextAttempt === 1,
                recoveredAfterRetry: nextAttempt > 1 && wrongCount === 0,
            })
        }
    }

    const handleRetry = () => {
        const nextSelected = {}
        let firstWrongIdx = 0
        let foundWrong = false

        questions.forEach((item, idx) => {
            if (lockedCorrect[item.id]) {
                nextSelected[item.id] = selected[item.id]
            } else if (!foundWrong) {
                firstWrongIdx = idx
                foundWrong = true
            }
        })

        setSelected(nextSelected)
        setChecked(false)
        setActiveIdx(firstWrongIdx)
        playSound('click', muted)
    }

    if (!q) return null

    const userAns = selected[q.id]
    const isCorrect = userAns === q.answerIndex
    const isLocked = lockedCorrect[q.id] === true
    const correctTotal = questions.filter((item) => selected[item.id] === item.answerIndex).length
    const showAnswerKey = checked && attemptCount >= 2

    return (
        <div className="w-full h-full flex flex-col gap-3 min-h-0">
            <div className="grid grid-cols-3 gap-2.5 shrink-0">
                {questions.map((item, idx) => {
                    const answered = selected[item.id] !== undefined
                    const right = selected[item.id] === item.answerIndex
                    const locked = lockedCorrect[item.id] === true

                    let badgeStyle = 'bg-slate-950/60 text-white/80 border-white/20'
                    if (activeIdx === idx) {
                        badgeStyle = 'bg-amber-400 text-slate-950 border-white'
                    } else if ((checked || locked) && right) {
                        badgeStyle = 'bg-emerald-500/25 text-emerald-200 border-emerald-400/60'
                    } else if (checked && !right) {
                        badgeStyle = 'bg-rose-500/25 text-rose-200 border-rose-400/60'
                    } else if (answered) {
                        badgeStyle = 'bg-sky-500/25 text-sky-200 border-sky-400/60'
                    }

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                                setActiveIdx(idx)
                                playSound('click', muted)
                            }}
                            className={`min-h-[48px] px-4 rounded-xl border-2 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 ${badgeStyle}`}
                        >
                            <span>Soal {idx + 1}</span>
                            {(checked || locked) && (
                                right ? (
                                    <CheckCircle2 className="w-5 h-5" />
                                ) : (
                                    <XCircle className="w-5 h-5" />
                                )
                            )}
                        </button>
                    )
                })}
            </div>

            <div className="flex-1 min-h-0 bg-slate-950/65 border border-white/20 rounded-2xl p-5 flex flex-col justify-between gap-3 overflow-y-auto">
                <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                        <p className="text-xl font-extrabold text-white leading-snug">
                            {activeIdx + 1}. {q.prompt}
                        </p>
                        {(checked || isLocked) && (
                            <span className="shrink-0">
                                {isCorrect ? (
                                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                                ) : (
                                    <XCircle className="w-8 h-8 text-rose-400" />
                                )}
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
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
                                    className={`min-h-[56px] text-left text-lg px-4 py-3 rounded-xl border-2 transition-transform active:scale-95 ${style}`}
                                >
                                    {String.fromCharCode(65 + optIdx)}. {opt}
                                </button>
                            )
                        })}
                    </div>

                    {checked && !isCorrect && (
                        <div className="text-lg bg-amber-500/20 border border-amber-400/50 text-amber-100 rounded-xl px-4 py-3">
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

                <div className="flex items-center justify-between pt-2">
                    <button
                        type="button"
                        disabled={activeIdx === 0}
                        onClick={() => setActiveIdx((prev) => Math.max(0, prev - 1))}
                        className={`min-h-[48px] px-4 rounded-xl font-bold text-lg flex items-center gap-1 active:scale-95 ${
                            activeIdx === 0
                                ? 'bg-white/5 text-white/30 cursor-not-allowed'
                                : 'bg-white/15 text-white'
                        }`}
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Soal Sebelumnya
                    </button>

                    <span className="text-lg font-bold text-white/75">
                        Terjawab: {Object.keys(selected).length}/{questions.length}
                    </span>

                    <button
                        type="button"
                        disabled={activeIdx === questions.length - 1}
                        onClick={() =>
                            setActiveIdx((prev) => Math.min(questions.length - 1, prev + 1))
                        }
                        className={`min-h-[48px] px-4 rounded-xl font-bold text-lg flex items-center gap-1 active:scale-95 ${
                            activeIdx === questions.length - 1
                                ? 'bg-white/5 text-white/30 cursor-not-allowed'
                                : 'bg-white/15 text-white'
                        }`}
                    >
                        Soal Berikutnya
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 shrink-0">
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
                                ? ' — Percobaan 2: benar +5 poin/soal!'
                                : showAnswerKey && correctTotal < questions.length
                                    ? ' — Kunci ditandai hijau.'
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