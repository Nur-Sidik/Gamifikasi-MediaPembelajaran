import { useEffect, useState } from 'react'
import {
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    MessageCircle,
    Sparkles,
    RotateCcw,
    XCircle,
    X,
} from 'lucide-react'
import ShapeElementsDiagram from './ShapeElementsDiagram'
import CubeExplorePanel from './CubeExplorePanel'
import CubeDiscoverPanel from './CubeDiscoverPanel'
import RegionExplorePanel from './RegionExplorePanel'
import RegionDiscoverPanel from './RegionDiscoverPanel'
import { playSound } from '../../utils/sound'

const BASE = import.meta.env.BASE_URL

function RealObjectSvg({ id }) {
    if (id === 'dadu') {
        return (
            <svg viewBox="0 0 110 95" className="w-24 h-20 shrink-0">
                <polygon points="26,28 68,28 86,14 44,14" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="26" y="28" width="42" height="42" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />
                <polygon points="68,28 86,14 86,56 68,70" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.5" />
                <circle cx="38" cy="40" r="3.5" fill="#0f172a" />
                <circle cx="56" cy="40" r="3.5" fill="#0f172a" />
                <circle cx="47" cy="49" r="3.5" fill="#0f172a" />
                <circle cx="38" cy="58" r="3.5" fill="#0f172a" />
                <circle cx="56" cy="58" r="3.5" fill="#0f172a" />
            </svg>
        )
    }
    if (id === 'kotak') {
        return (
            <svg viewBox="0 0 110 95" className="w-24 h-20 shrink-0">
                <polygon points="22,30 70,30 90,16 42,16" fill="#7dd3fc" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="22" y="30" width="48" height="46" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" />
                <polygon points="70,30 90,16 90,62 70,76" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="42" y="30" width="8" height="46" fill="#f43f5e" />
            </svg>
        )
    }
    if (id === 'bangunan') {
        return (
            <svg viewBox="0 0 110 95" className="w-24 h-20 shrink-0">
                <polygon points="24,28 70,28 88,14 42,14" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="24" y="28" width="46" height="48" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.5" />
                <polygon points="70,28 88,14 88,62 70,76" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="33" y="38" width="10" height="10" fill="#fde047" stroke="#0f172a" strokeWidth="1.5" />
                <rect x="51" y="38" width="10" height="10" fill="#fde047" stroke="#0f172a" strokeWidth="1.5" />
                <rect x="33" y="55" width="10" height="10" fill="#fde047" stroke="#0f172a" strokeWidth="1.5" />
                <rect x="51" y="55" width="10" height="10" fill="#fde047" stroke="#0f172a" strokeWidth="1.5" />
            </svg>
        )
    }
    if (id === 'rubik') {
        return (
            <svg viewBox="0 0 96 86" className="w-20 h-16 shrink-0">
                <polygon points="24,26 60,26 76,14 40,14" fill="#fde047" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="24" y="26" width="36" height="36" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" />
                <polygon points="60,26 76,14 76,50 60,62" fill="#fb7185" stroke="#0f172a" strokeWidth="2.5" />
                <line x1="36" y1="26" x2="36" y2="62" stroke="#0f172a" strokeWidth="2" />
                <line x1="48" y1="26" x2="48" y2="62" stroke="#0f172a" strokeWidth="2" />
                <line x1="24" y1="38" x2="60" y2="38" stroke="#0f172a" strokeWidth="2" />
                <line x1="24" y1="50" x2="60" y2="50" stroke="#0f172a" strokeWidth="2" />
            </svg>
        )
    }
    if (id === 'sepatu' || id === 'akuarium') {
        return (
            <svg viewBox="0 0 108 86" className="w-24 h-18 shrink-0">
                <polygon points="14,34 74,34 94,20 34,20" fill={id === 'akuarium' ? '#67e8f9' : '#fdba74'} stroke="#0f172a" strokeWidth="2.5" />
                <rect x="14" y="34" width="60" height="30" fill={id === 'akuarium' ? '#22d3ee' : '#fb923c'} stroke="#0f172a" strokeWidth="2.5" />
                <polygon points="74,34 94,20 94,50 74,64" fill={id === 'akuarium' ? '#0891b2' : '#ea580c'} stroke="#0f172a" strokeWidth="2.5" />
            </svg>
        )
    }
    if (id === 'lemari') {
        return (
            <svg viewBox="0 0 90 84" className="w-20 h-16 shrink-0">
                <rect x="22" y="12" width="38" height="62" fill="#d97706" stroke="#0f172a" strokeWidth="2.2" />
                <polygon points="60,12 74,4 74,66 60,74" fill="#92400e" stroke="#0f172a" strokeWidth="2.2" />
                <line x1="41" y1="12" x2="41" y2="74" stroke="#0f172a" strokeWidth="2" />
            </svg>
        )
    }
    if (id === 'tenda' || id === 'pelana' || id === 'kemasan3') {
        return (
            <svg viewBox="0 0 104 82" className="w-24 h-18 shrink-0">
                <polygon points="14,64 44,20 74,64" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.2" />
                <polygon points="44,20 76,14 96,56 74,64" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.2" />
            </svg>
        )
    }
    if (id === 'bola') {
        return (
            <svg viewBox="0 0 84 84" className="w-20 h-16 shrink-0">
                <circle cx="42" cy="42" r="28" fill="#fb7185" stroke="#0f172a" strokeWidth="2.5" />
                <ellipse cx="42" cy="42" rx="28" ry="10" fill="none" stroke="#fff" strokeWidth="2" />
            </svg>
        )
    }
    if (id === 'kerucut') {
        return (
            <svg viewBox="0 0 88 84" className="w-20 h-16 shrink-0">
                <polygon points="44,10 18,64 70,64" fill="#fb923c" stroke="#0f172a" strokeWidth="2.2" />
                <ellipse cx="44" cy="64" rx="26" ry="8" fill="#ea580c" stroke="#0f172a" strokeWidth="2.2" />
            </svg>
        )
    }
    if (id === 'kaleng') {
        return (
            <svg viewBox="0 0 96 86" className="w-20 h-16 shrink-0">
                <rect x="30" y="20" width="36" height="44" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.5" />
                <ellipse cx="48" cy="20" rx="18" ry="7" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />
                <ellipse cx="48" cy="64" rx="18" ry="7" fill="#64748b" stroke="#0f172a" strokeWidth="2.5" />
            </svg>
        )
    }
    return (
        <svg viewBox="0 0 100 86" className="w-24 h-20 shrink-0">
            <polygon points="50,10 16,66 54,76" fill="#c084fc" stroke="#0f172a" strokeWidth="2.2" />
            <polygon points="50,10 54,76 86,60" fill="#9333ea" stroke="#0f172a" strokeWidth="2.2" />
        </svg>
    )
}

export default function MateriPanel({
    levelId = 1,
    material,
    color,
    currentGuess = '',
    onSaveGuess,
    alreadyDiscovered = false,
    onDiscoverComplete,
    savedState = {},
    onUpdateState,
    onStartQuiz,
    onBackToStory,
    muted = false,
    isModal = false,
}) {
    const m = material.materi
    const [step, setStepState] = useState(
        typeof savedState.step === 'number' ? savedState.step : 1
    )
    const [activeElId, setActiveElIdState] = useState(savedState.activeElId || 'sisi')
    const [sortedMap, setSortedMapState] = useState(savedState.step4Sorted || {})
    const [sortFeedback, setSortFeedback] = useState('')
    const [showStep1Popup, setShowStep1Popup] = useState(false)

    const [discoverSection, setDiscoverSectionState] = useState(
        typeof savedState.discover?.section === 'number'
            ? savedState.discover.section
            : alreadyDiscovered
                ? 3
                : 0
    )

    const [step7Vals, setStep7Vals] = useState(savedState.step7 || {})

    useEffect(() => {
        setStepState(typeof savedState.step === 'number' ? savedState.step : 1)
        setActiveElIdState(savedState.activeElId || 'sisi')
        setSortedMapState(savedState.step4Sorted || {})
        setSortFeedback('')
        setShowStep1Popup(false)
        setDiscoverSectionState(
            typeof savedState.discover?.section === 'number'
                ? savedState.discover.section
                : alreadyDiscovered
                    ? 3
                    : 0
        )
        setStep7Vals(savedState.step7 || {})
    }, [levelId])

    const activeEl = m.step3.elements.find((e) => e.id === activeElId) || m.step3.elements[0]
    const step7Fields = m.step7.fields || []
    const hasStep7Input = step7Fields.some((f) => String(step7Vals[f.key] || '').trim().length > 0)
    const showSolution = Boolean(step7Vals.showSolution)

    const step1Options =
        m.step1.quickAnswerDetails ||
        m.step1.quickAnswers.map((label) => ({
            label,
            isCorrect: false,
            explanation: '',
        }))
    const selectedStep1Detail =
        step1Options.find((opt) => opt.label === currentGuess) || null

    const setStep = (nextStep) => {
        setStepState(nextStep)
        setShowStep1Popup(false)
        onUpdateState?.({ step: nextStep })
    }

    const setActiveElId = (id) => {
        setActiveElIdState(id)
        onUpdateState?.({ activeElId: id })
    }

    const setDiscoverSection = (nextSec) => {
        setDiscoverSectionState(nextSec)
        onUpdateState?.((prev) => ({
            ...prev,
            discover: { ...(prev.discover || {}), section: nextSec },
        }))
    }

    const handleDiscoverUpdate = (patch) => {
        onUpdateState?.((prev) => ({
            ...prev,
            discover: { ...(prev.discover || {}), ...patch },
        }))
    }

    const handleExploreUpdate = (patch) => {
        onUpdateState?.((prev) => ({
            ...prev,
            explore: { ...(prev.explore || {}), ...patch },
        }))
    }

    const handleStep1Pick = (opt) => {
        onSaveGuess?.(opt.label)
        setShowStep1Popup(true)
        playSound(opt.isCorrect ? 'correct' : 'wrong', muted)
    }

    const handleSortPick = (item, pickedIsExample) => {
        if (pickedIsExample === item.isExample) {
            const nextMap = { ...sortedMap, [item.id]: true }
            setSortedMapState(nextMap)
            setSortFeedback(`Benar! ${item.name}: ${item.reason}`)
            playSound('correct', muted)
            onUpdateState?.({ step4Sorted: nextMap })
        } else {
            setSortFeedback(`Coba lagi! ${item.name}: ${item.reason}`)
            playSound('wrong', muted)
        }
    }

    const handleRetryStep4 = () => {
        setSortedMapState({})
        setSortFeedback('Ulangi memilah benda di atas.')
        playSound('click', muted)
        onUpdateState?.({ step4Sorted: {} })
    }

    const handleStep7Change = (field, value) => {
        const next = { ...step7Vals, [field]: value }
        setStep7Vals(next)
        onUpdateState?.((prev) => ({
            ...prev,
            step7: { ...(prev.step7 || {}), [field]: value },
        }))
    }

    const handleRetryStep7 = () => {
        setStep7Vals({})
        playSound('click', muted)
        onUpdateState?.({ step7: {} })
    }

    const handlePrev = () => {
        if (step === 6 && discoverSection > 0) {
            setDiscoverSection(discoverSection - 1)
            playSound('click', muted)
            return
        }
        if (step > 1) {
            setStep(step - 1)
            playSound('click', muted)
        } else if (onBackToStory) {
            onBackToStory()
        }
    }

    const handleNext = () => {
        if (step < 7) {
            setStep(step + 1)
            playSound('click', muted)
        } else {
            onStartQuiz?.()
        }
    }

    const stepTitles = [
        'Apersepsi & Konteks',
        'Pengertian',
        'Unsur-Unsur',
        'Sifat-Sifat',
        'Jaring-Jaring',
        'Luas Permukaan & Volume',
        'Contoh Masalah Nyata',
    ]

    return (
        <div className="materi-glass-stage relative flex-1 min-h-0 flex flex-col gap-3 overflow-hidden rounded-2xl p-2.5 border border-white/25 shadow-2xl">
            {/* Background Peta Pulau Jawa + lapisan gelap tipis agar teks tetap kontras */}
            <img
                src={`${BASE}maps/java-map.webp`}
                alt=""
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-105 brightness-75 saturate-105 select-none"
            />
            <div className="pointer-events-none absolute inset-0 bg-slate-950/55 backdrop-blur-[2px]" />

            {/* Indikator Langkah x dari 7 (Glassmorphism) */}
            <div className="relative z-10 flex items-center justify-between gap-3 bg-slate-950/45 backdrop-blur-md border border-white/25 px-4 py-2 rounded-xl shadow-lg shrink-0">
                <span className="text-xl font-extrabold text-amber-300">
                    Langkah {step} dari 7: {stepTitles[step - 1]}
                </span>
                <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                        <button
                            key={n}
                            type="button"
                            onClick={() => {
                                setStep(n)
                                playSound('click', muted)
                            }}
                            className={`min-h-[36px] min-w-[36px] rounded-lg font-extrabold text-lg transition-all active:scale-95 border ${step === n
                                    ? 'bg-amber-400 text-slate-950 border-white shadow-md'
                                    : n < step
                                        ? 'bg-emerald-500/35 text-emerald-100 border-emerald-300/60 backdrop-blur-sm'
                                        : 'bg-white/10 text-white/75 border-white/20 backdrop-blur-sm hover:bg-white/20'
                                }`}
                        >
                            {n}
                        </button>
                    ))}
                </div>
            </div>

            {/* Wrapper Konten Utama di atas background */}
            <div className="relative z-10 flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
                {/* LANGKAH 1: APERSEPSI & KONTEKS */}
                {step === 1 && (
                    <div className="relative flex-1 min-h-0 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-xl p-4 flex flex-col justify-between gap-3 overflow-hidden">
                        <div className="flex items-center justify-between gap-3 flex-wrap shrink-0">
                            <div className="flex items-center gap-2.5 flex-wrap">
                                <span className="px-3 py-1 rounded-full bg-purple-600/80 backdrop-blur-sm border border-purple-300/50 text-sm font-extrabold text-purple-50 shadow">
                                    PK: Menyatakan Ulang Konsep
                                </span>
                                <p className="text-xl font-extrabold text-amber-200 drop-shadow">
                                    Ayo amati gambar berikut! {m.step1.contextNote}
                                </p>
                            </div>
                            {currentGuess && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        onSaveGuess?.('')
                                        setShowStep1Popup(false)
                                        playSound('click', muted)
                                    }}
                                    className="min-h-[42px] px-3.5 rounded-lg bg-sky-500/30 backdrop-blur-sm border border-sky-300/55 text-sky-100 text-base font-extrabold flex items-center gap-1.5 shrink-0 active:scale-95"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    <span>Pilih Ulang</span>
                                </button>
                            )}
                        </div>

                        <div
                            className={`grid gap-3 flex-1 min-h-0 items-center ${m.step1.objects.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                                }`}
                        >
                            {m.step1.objects.map((obj) => (
                                <div
                                    key={obj.id}
                                    className="h-full max-h-[180px] rounded-2xl bg-white/10 backdrop-blur-md border border-white/25 shadow-lg p-3 flex flex-col items-center justify-center gap-1.5"
                                >
                                    <RealObjectSvg id={obj.id} />
                                    <span className="text-xl font-extrabold text-white">{obj.name}</span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 text-base font-extrabold text-sky-100 shrink-0">
                            {m.step1.questions.map((q) => (
                                <div
                                    key={q}
                                    className="rounded-xl bg-sky-500/20 backdrop-blur-sm border border-sky-300/40 px-3.5 py-2 leading-snug shadow"
                                >
                                    {q}
                                </div>
                            ))}
                        </div>

                        <div className="space-y-2 shrink-0">
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-lg font-extrabold text-white drop-shadow">
                                    Yuk pilih jawaban yang paling pas (kamu boleh coba ulang!):
                                </p>
                                {selectedStep1Detail && selectedStep1Detail.explanation && !showStep1Popup && (
                                    <button
                                        type="button"
                                        onClick={() => setShowStep1Popup(true)}
                                        className="px-3 py-1 rounded-lg border border-amber-300/60 bg-amber-500/25 backdrop-blur-sm text-amber-200 text-sm font-extrabold active:scale-95"
                                    >
                                        Lihat Penjelasan
                                    </button>
                                )}
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                {step1Options.map((opt) => {
                                    const isPicked = currentGuess === opt.label
                                    let btnStyle = 'bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 hover:border-amber-300/75'
                                    if (isPicked && opt.isCorrect) {
                                        btnStyle = 'bg-emerald-500/90 text-slate-950 border-emerald-200 shadow-lg'
                                    } else if (isPicked && !opt.isCorrect) {
                                        btnStyle = 'bg-rose-500/90 text-white border-rose-200 shadow-lg'
                                    }

                                    return (
                                        <button
                                            key={opt.label}
                                            type="button"
                                            onClick={() => handleStep1Pick(opt)}
                                            className={`min-h-[54px] px-4 py-2 rounded-xl border-2 text-lg font-extrabold flex items-center justify-center gap-2 text-center leading-tight active:scale-95 transition-all shadow-md ${btnStyle}`}
                                        >
                                            {isPicked && (
                                                opt.isCorrect
                                                    ? <CheckCircle2 className="w-5 h-5 shrink-0" />
                                                    : <XCircle className="w-5 h-5 shrink-0" />
                                            )}
                                            <span>{opt.label}</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Popup Penjelasan Melayang Glassmorphism Langkah 1 */}
                        {showStep1Popup && selectedStep1Detail && selectedStep1Detail.explanation && (
                            <div
                                role="dialog"
                                aria-label="Penjelasan jawaban"
                                className={`absolute bottom-[88px] left-1/2 z-30 w-[92%] max-w-[780px] -translate-x-1/2 rounded-2xl border-2 p-4 backdrop-blur-xl shadow-2xl ${selectedStep1Detail.isCorrect
                                        ? 'bg-emerald-950/85 border-emerald-300/80 text-emerald-50'
                                        : 'bg-amber-950/88 border-amber-300/80 text-amber-50'
                                    }`}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-start gap-3 min-w-0">
                                        {selectedStep1Detail.isCorrect ? (
                                            <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0 mt-0.5" />
                                        ) : (
                                            <XCircle className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
                                        )}
                                        <div className="max-h-[150px] overflow-y-auto pr-1 text-lg font-bold leading-snug">
                                            {selectedStep1Detail.explanation}
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setShowStep1Popup(false)}
                                        aria-label="Tutup penjelasan"
                                        className="rounded-lg border border-white/25 bg-white/10 p-1.5 text-white hover:bg-white/20 shrink-0 active:scale-95"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* LANGKAH 2: PENGERTIAN */}
                {step === 2 && (
                    <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-xl p-6 flex flex-row items-center gap-6 overflow-hidden">
                        <div className="w-1/2 h-full rounded-2xl bg-slate-950/40 backdrop-blur-sm border border-white/20 flex flex-col items-center justify-center p-4 shadow-inner">
                            <ShapeElementsDiagram levelId={levelId} activeElement="sisi" />
                            <span className="text-xl font-extrabold text-sky-300 mt-1">
                                {material.name} {m.codeName}
                            </span>
                        </div>
                        <div className="w-1/2 space-y-4 overflow-y-auto max-h-full pr-1">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-400/25 backdrop-blur-sm border border-sky-300/50 text-sky-100 text-lg font-extrabold shadow">
                                Pengertian {material.name}
                            </span>
                            <p className="text-2xl font-extrabold text-white leading-snug">
                                {m.step2.definition}
                            </p>
                            <p className="text-lg text-white/90 font-semibold">{m.step2.note}</p>
                        </div>
                    </div>
                )}

                {/* LANGKAH 3: UNSUR-UNSUR */}
                {step === 3 && (
                    <div className="flex-1 min-h-0 flex flex-row gap-4 overflow-hidden">
                        <div className="w-5/12 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-xl p-4 flex flex-col items-center justify-center">
                            <ShapeElementsDiagram levelId={levelId} activeElement={activeElId} />
                            <span className="text-lg font-extrabold text-amber-200 mt-1">
                                {material.name} {m.codeName}
                            </span>
                        </div>

                        <div className="w-7/12 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-xl p-5 flex flex-col justify-between gap-4 overflow-hidden">
                            <div className="grid grid-cols-3 gap-2.5 shrink-0">
                                {m.step3.elements.map((el) => (
                                    <button
                                        key={el.id}
                                        type="button"
                                        onClick={() => {
                                            setActiveElId(el.id)
                                            playSound('click', muted)
                                        }}
                                        className={`min-h-[48px] px-3 rounded-xl border-2 font-extrabold text-lg active:scale-95 transition ${activeElId === el.id
                                                ? 'bg-amber-400 text-slate-950 border-white shadow-md'
                                                : 'bg-white/10 backdrop-blur-sm text-white border-white/25 hover:bg-white/20'
                                            }`}
                                    >
                                        {el.label} ({el.count})
                                    </button>
                                ))}
                            </div>

                            <div className="flex-1 min-h-0 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/25 shadow-lg p-4 flex flex-col justify-center gap-3 overflow-y-auto">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-2xl font-extrabold text-amber-300">{activeEl.label}</h3>
                                    <span className="px-4 py-1 rounded-full bg-sky-400/25 border border-sky-300/45 text-sky-100 text-lg font-extrabold">
                                        Jumlah: {activeEl.count}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {activeEl.list.map((item) => (
                                        <span
                                            key={item}
                                            className="px-3 py-1 rounded-lg bg-slate-950/55 backdrop-blur-sm border border-white/25 text-lg font-extrabold text-white"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>

                                <p className="text-lg font-semibold text-white/95">{activeEl.desc}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* LANGKAH 4: SIFAT-SIFAT + PEMBANDING + PILAH CONTOH */}
                {step === 4 && (
                    <div className="flex-1 min-h-0 flex flex-row gap-4 overflow-hidden">
                        <div className="w-5/12 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-xl p-4 flex flex-col justify-between gap-3 overflow-y-auto">
                            <div className="space-y-2.5">
                                <h3 className="text-2xl font-extrabold text-sky-300">
                                    Sifat-Sifat {material.name}
                                </h3>
                                {m.step4.properties.map((prop) => (
                                    <div
                                        key={prop}
                                        className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2.5 text-lg font-bold text-white flex items-center gap-2 shadow"
                                    >
                                        <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                                        <span>{prop}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="rounded-xl bg-indigo-500/25 backdrop-blur-sm border border-indigo-300/50 px-4 py-3 text-lg font-extrabold text-indigo-100 shadow">
                                {m.step4.comparison}
                            </div>
                        </div>

                        <div className="w-7/12 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-xl p-4 flex flex-col justify-between gap-3 overflow-hidden">
                            <div className="flex items-center justify-between gap-2 shrink-0">
                                <h3 className="text-xl font-extrabold text-amber-300">
                                    Pilah: {material.name} atau Bukan?
                                </h3>
                                {Object.keys(sortedMap).length > 0 && (
                                    <button
                                        type="button"
                                        onClick={handleRetryStep4}
                                        className="min-h-[42px] px-3.5 rounded-xl bg-sky-500/30 backdrop-blur-sm border border-sky-300/55 text-sky-100 font-extrabold text-base flex items-center gap-1.5 active:scale-95"
                                    >
                                        <RotateCcw className="w-4 h-4" />
                                        <span>Coba Lagi dari Awal</span>
                                    </button>
                                )}
                            </div>
                            <div className="grid grid-cols-2 gap-3 flex-1 min-h-0 overflow-y-auto pr-0.5">
                                {m.step4.examplesSort.map((item) => {
                                    const done = sortedMap[item.id] === true
                                    return (
                                        <div
                                            key={item.id}
                                            className={`rounded-xl border-2 p-3 flex flex-col justify-between gap-2 backdrop-blur-sm shadow ${done
                                                    ? 'bg-emerald-500/25 border-emerald-300/75'
                                                    : 'bg-white/10 border-white/25'
                                                }`}
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <RealObjectSvg id={item.icon} />
                                                <span className="text-lg font-extrabold text-white">
                                                    {item.name}
                                                </span>
                                            </div>
                                            {done ? (
                                                <span className="inline-flex items-center gap-1.5 text-lg font-extrabold text-emerald-200">
                                                    <CheckCircle2 className="w-5 h-5" />
                                                    {item.isExample ? 'Contoh' : 'Bukan'}
                                                </span>
                                            ) : (
                                                <div className="grid grid-cols-2 gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleSortPick(item, true)}
                                                        className="min-h-[48px] rounded-xl bg-sky-400 text-slate-950 font-extrabold text-lg active:scale-95 shadow"
                                                    >
                                                        Contoh
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleSortPick(item, false)}
                                                        className="min-h-[48px] rounded-xl bg-white/20 backdrop-blur-sm border border-white/25 text-white font-extrabold text-lg active:scale-95"
                                                    >
                                                        Bukan
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                            <div className="h-[52px] shrink-0 overflow-y-auto rounded-xl bg-slate-950/45 backdrop-blur-sm border border-white/20 px-4 py-2 text-base font-semibold text-amber-100 flex items-center">
                                {sortFeedback || 'Ketuk "Contoh" atau "Bukan" pada keempat benda di atas.'}
                            </div>
                        </div>
                    </div>
                )}

                {/* LANGKAH 5: JARING-JARING */}
                {step === 5 && (
                    levelId === 1 ? (
                        <CubeExplorePanel
                            material={material}
                            color={color}
                            savedState={savedState.explore || {}}
                            onUpdateState={handleExploreUpdate}
                            muted={muted}
                        />
                    ) : (
                        <RegionExplorePanel
                            levelId={levelId}
                            color={color}
                            muted={muted}
                        />
                    )
                )}

                {/* LANGKAH 6: LUAS PERMUKAAN & VOLUME */}
                {step === 6 && (
                    levelId === 1 ? (
                        <CubeDiscoverPanel
                            material={material}
                            currentGuess={currentGuess}
                            alreadyDone={alreadyDiscovered}
                            savedState={savedState.discover || {}}
                            onUpdateState={handleDiscoverUpdate}
                            activeSection={discoverSection}
                            onChangeSection={setDiscoverSection}
                            muted={muted}
                            onAllComplete={() => onDiscoverComplete?.()}
                        />
                    ) : (
                        <RegionDiscoverPanel
                            levelId={levelId}
                            material={material}
                            currentGuess={currentGuess}
                            alreadyDone={alreadyDiscovered}
                            savedState={savedState.discover || {}}
                            onUpdateState={handleDiscoverUpdate}
                            activeSection={discoverSection}
                            onChangeSection={setDiscoverSection}
                            muted={muted}
                            onAllComplete={() => onDiscoverComplete?.()}
                        />
                    )
                )}

                {/* LANGKAH 7: CONTOH MASALAH NYATA */}
                {step === 7 && (
                    <div className="flex-1 min-h-0 flex flex-row gap-4 overflow-hidden">
                        <div className="w-1/2 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-xl p-5 flex flex-col justify-between gap-4 overflow-y-auto">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="inline-block px-3.5 py-1 rounded-full bg-sky-400/25 border border-sky-300/45 text-sky-100 text-lg font-extrabold">
                                        {m.step7.title}
                                    </span>
                                    {(hasStep7Input || showSolution) && (
                                        <button
                                            type="button"
                                            onClick={handleRetryStep7}
                                            className="min-h-[42px] px-3.5 rounded-xl bg-sky-500/30 backdrop-blur-sm border border-sky-300/55 text-sky-100 font-extrabold text-base flex items-center gap-1.5 active:scale-95"
                                        >
                                            <RotateCcw className="w-4 h-4" />
                                            <span>Coba Lagi dari Awal</span>
                                        </button>
                                    )}
                                </div>
                                <p className="text-xl font-bold text-white leading-snug">{m.step7.story}</p>
                                <p className="text-2xl font-extrabold text-amber-300">{m.step7.question}</p>

                                <div className="grid grid-cols-2 gap-3 pt-1">
                                    {step7Fields.map((f) => (
                                        <div key={f.key} className="space-y-1">
                                            <label className="text-lg font-bold text-white/95">{f.label}</label>
                                            <input
                                                type="text"
                                                inputMode="numeric"
                                                value={step7Vals[f.key] || ''}
                                                onChange={(e) => handleStep7Change(f.key, e.target.value)}
                                                placeholder={f.placeholder}
                                                className="w-full min-h-[48px] px-4 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white text-xl font-extrabold focus:outline-none focus:border-amber-400"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button
                                type="button"
                                disabled={!hasStep7Input}
                                onClick={() => {
                                    handleStep7Change('showSolution', true)
                                    playSound('correct', muted)
                                }}
                                className={`w-full min-h-[52px] rounded-xl font-extrabold text-xl active:scale-95 shrink-0 shadow-lg ${hasStep7Input
                                        ? 'bg-emerald-400 text-slate-950'
                                        : 'bg-white/15 border border-white/20 text-white/45 cursor-not-allowed'
                                    }`}
                            >
                                Lihat Pembahasan
                            </button>
                        </div>

                        <div className="w-1/2 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-xl p-5 flex flex-col justify-center gap-4 overflow-y-auto">
                            {showSolution ? (
                                <div className="space-y-3">
                                    <div className="inline-flex items-center gap-2 text-2xl font-extrabold text-emerald-300">
                                        <Sparkles className="w-6 h-6" />
                                        <span>Pembahasan</span>
                                    </div>
                                    {m.step7.steps.map((s, idx) => (
                                        <div
                                            key={idx}
                                            className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-3 text-xl font-bold text-white shadow"
                                        >
                                            {idx + 1}. {s}
                                        </div>
                                    ))}
                                    <div className="rounded-xl bg-emerald-500/25 backdrop-blur-sm border border-emerald-300/60 px-4 py-3 text-xl font-extrabold text-emerald-100 shadow">
                                        {m.step7.conclusion}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center space-y-2 px-6">
                                    <p className="text-2xl font-extrabold text-white/90">
                                        Coba hitung dulu!
                                    </p>
                                    <p className="text-lg text-white/75">
                                        Isi jawabanmu di sebelah kiri, lalu tekan &ldquo;Lihat Pembahasan&rdquo;.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* FOOTER NAVIGASI (Glassmorphism) */}
            <div className="relative z-10 flex items-center justify-between gap-4 bg-slate-950/45 backdrop-blur-md border border-white/25 px-4 py-2 rounded-xl shadow-lg shrink-0">
                <button
                    type="button"
                    onClick={handlePrev}
                    className="min-h-[48px] px-5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white font-extrabold text-lg flex items-center gap-1.5 hover:bg-white/25 active:scale-95 shrink-0"
                >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Kembali</span>
                </button>

                {step === 6 ? (
                    <span className="inline-flex items-center gap-2 text-lg font-semibold text-amber-200 truncate">
                        <MessageCircle className="w-5 h-5 shrink-0" />
                        <span>{material.discussions.materiStep6}</span>
                    </span>
                ) : (
                    <span />
                )}

                <button
                    type="button"
                    onClick={handleNext}
                    className={`min-h-[48px] px-6 rounded-xl font-extrabold text-lg flex items-center gap-1.5 active:scale-95 shrink-0 shadow-lg ${step === 7 && !isModal
                            ? 'bg-emerald-400 text-slate-950'
                            : 'bg-amber-400 text-slate-950'
                        }`}
                >
                    <span>
                        {step === 7
                            ? isModal
                                ? 'Kembali ke Soal'
                                : 'Mulai Tantangan'
                            : 'Lanjut'}
                    </span>
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    )
}