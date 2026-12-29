import { useEffect, useState } from 'react'
import { Volume2, VolumeX, BookOpen } from 'lucide-react'
import IndicatorHud from '../components/ui/IndicatorHud'
import HeartBar from '../components/ui/HeartBar'
import { KB_INDICATORS, PK_INDICATORS } from '../data/indicators'
import { setMuted, sfx } from '../utils/sfx'

const BASE = import.meta.env.BASE_URL

const INDICATOR_TEXT_TO_ID = {
    'Menyatakan ulang konsep': 1,
    'Mengklasifikasikan objek': 2,
    'Contoh dan bukan contoh': 3,
    'Representasi matematis': 4,
    'Pemecahan masalah': 5,
}

const resolveIndicatorId = (q) => {
    if (typeof q?.indicatorId === 'number') return q.indicatorId
    return INDICATOR_TEXT_TO_ID[q?.indicator] || 1
}

export default function BattleArena({
    playerName = 'Petualang',
    regionTitle = 'Wilayah 1: Banten — Gerbang Kubus',
    monsterName = 'Slime Kubik',
    monsterSprite = 'kubus',
    heroGender = 'male',
    questions = [],
    hp = 5,
    maxHp = 5,
    score = 0,
    muted = false,
    onToggleMute,
    onOpenMateri,
    onCheckResult,
    onFinish,
    onBackToMap,
    bgImage = `${BASE}maps/java-map.webp`,
}) {
    const [currentIdx, setCurrentIdx] = useState(0)
    const [selected, setSelected] = useState(null)
    const [heroHp, setHeroHp] = useState(100)
    const [monsterHp, setMonsterHp] = useState(100)
    const [localScore, setLocalScore] = useState(0)
    const [combo, setCombo] = useState(0)
    const [attempt, setAttempt] = useState(0)
    const [timeLeft, setTimeLeft] = useState(30)
    const [showHint, setShowHint] = useState(false)

    const [heroPose, setHeroPose] = useState('ready')
    const [monsterPose, setMonsterPose] = useState('idle')
    const [showBeam, setShowBeam] = useState(false)
    const [floatingText, setFloatingText] = useState(null)
    const [shakeArena, setShakeArena] = useState(false)
    const [completedPkIds, setCompletedPkIds] = useState([])
    const [kbSignals, setKbSignals] = useState({
        senang: false,
        tertarik: false,
        perhatian: false,
        terlibat: true,
    })

    useEffect(() => {
        setMuted(muted)
    }, [muted])

    useEffect(() => {
        setCurrentIdx(0)
        setSelected(null)
        setHeroHp(100)
        setMonsterHp(100)
        setLocalScore(0)
        setCombo(0)
        setAttempt(0)
        setTimeLeft(30)
        setShowHint(false)
        setHeroPose('ready')
        setMonsterPose('idle')
        setCompletedPkIds([])
    }, [monsterSprite, questions])

    const isVictory = monsterHp <= 0
    const activeQ = questions[currentIdx] || questions[0]
    const activePkId = resolveIndicatorId(activeQ)
    const activePk = PK_INDICATORS.find((p) => p.id === activePkId) || PK_INDICATORS[0]
    const answerIdx = activeQ?.answerIndex ?? activeQ?.correctIndex ?? 0

    const heroSprites = {
        ready: `${BASE}characters/${heroGender}_ready.webp`,
        attack: `${BASE}characters/${heroGender}_attack.webp`,
        victory: `${BASE}characters/${heroGender}_victory.webp`,
    }

    const monsterSprites = {
        idle: `${BASE}characters/${monsterSprite}_idle.webp`,
        hit: `${BASE}characters/${monsterSprite}_hit.webp`,
        defeated: `${BASE}characters/${monsterSprite}_defeated.webp`,
    }

    useEffect(() => {
        if (isVictory || timeLeft <= 0) return
        const timer = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000)
        return () => clearInterval(timer)
    }, [timeLeft, isVictory])

    const handleSubmit = () => {
        if (selected === null || isVictory || !activeQ) return
        sfx.click()

        const isCorrect = selected === answerIdx
        const dmg = Math.ceil(100 / Math.max(1, questions.length))

        if (isCorrect) {
            const nextCombo = combo + 1
            const tierPoints = attempt === 0 ? 10 : attempt === 1 ? 5 : 0
            const bonus = nextCombo >= 2 ? 5 : 0
            const gained = tierPoints + bonus

            setHeroPose('attack')
            setShowBeam(true)
            setShakeArena(true)
            setMonsterPose('hit')
            sfx.attack()
            if (nextCombo >= 2) sfx.combo()

            setFloatingText({
                text: `-${dmg} HP`,
                sub: `+${gained} Poin! COMBO x${nextCombo}`,
                type: 'hit',
            })
            setLocalScore((s) => s + gained)
            setCombo(nextCombo)
            setCompletedPkIds((prev) =>
                prev.includes(activePkId) ? prev : [...prev, activePkId]
            )
            setKbSignals((prev) => ({
                ...prev,
                senang: true,
                perhatian: timeLeft > 5 || prev.perhatian,
                terlibat: true,
            }))

            onCheckResult?.({
                wrongCount: 0,
                earnedPoints: tierPoints,
                newlyScoredIds: tierPoints > 0 ? [{ id: activeQ.id, tier: tierPoints }] : [],
                recoveredAfterRetry: attempt > 0,
            })

            const nextMonsterHp = Math.max(0, monsterHp - dmg)
            setMonsterHp(nextMonsterHp)

            if (nextMonsterHp <= 0) {
                setTimeout(() => {
                    setMonsterPose('defeated')
                    setHeroPose('victory')
                    setKbSignals((prev) => ({ ...prev, tertarik: true }))
                    sfx.victory()
                }, 550)
            }

            setTimeout(() => {
                setShowBeam(false)
                setShakeArena(false)
                setFloatingText(null)
                if (nextMonsterHp > 0 && currentIdx + 1 < questions.length) {
                    setHeroPose('ready')
                    setMonsterPose('idle')
                    setCurrentIdx((i) => i + 1)
                    setSelected(null)
                    setAttempt(0)
                    setShowHint(false)
                    setTimeLeft(30)
                }
            }, 900)
        } else {
            sfx.wrong()
            setCombo(0)
            setAttempt((a) => a + 1)
            setShakeArena(true)
            setHeroHp((h) => Math.max(0, h - 20))
            setShowHint(true)
            setFloatingText({
                text: 'SALAH!',
                sub: 'Cek petunjuk Peri Lila di bawah!',
                type: 'miss',
            })

            onCheckResult?.({
                wrongCount: 1,
                earnedPoints: 0,
                newlyScoredIds: [],
                recoveredAfterRetry: false,
            })

            setTimeout(() => {
                setShakeArena(false)
                setFloatingText(null)
            }, 850)
        }
    }

    return (
        <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-2xl border border-white/20 bg-slate-950 text-white select-none">
            {/* Background */}
            <img
                src={bgImage}
                alt=""
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover scale-105 brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-900/35 to-slate-950/90" />

            <div
                className={`relative z-10 flex h-full flex-col justify-between p-3.5 gap-2 ${shakeArena ? 'animate-battle-shake' : ''
                    }`}
            >
                {/* Top HUD */}
                <div className="flex items-start justify-between gap-3 shrink-0">
                    <div className="rounded-2xl border border-amber-300/30 bg-slate-900/80 px-3.5 py-2 backdrop-blur-md">
                        <div className="text-sm font-extrabold text-amber-200">
                            {playerName || 'Petualang'} • Kelas IX
                        </div>
                        <HeartBar hp={hp} maxHp={maxHp} />
                        <div className="mt-0.5 text-xs font-semibold text-slate-200">
                            ⭐ {score + localScore} Poin | {regionTitle}
                        </div>
                    </div>

                    <IndicatorHud
                        activePkId={activePkId}
                        completedPkIds={completedPkIds}
                        rmePhase={activeQ?.rmePhase || 'Use of Context & Models'}
                    />

                    <div className="flex flex-col items-end gap-1.5">
                        <div className="rounded-2xl border border-emerald-400/40 bg-slate-900/80 px-3 py-1.5 text-right backdrop-blur-md">
                            <div className="text-xs font-bold text-emerald-300">Ketertarikan Belajar (KB)</div>
                            <div className="text-[11px] text-slate-200">
                                {combo >= 2 ? 'Sangat Aktif (Antusias)' : 'Aktif & Terlibat'}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onToggleMute}
                            className="rounded-lg border border-slate-600 bg-slate-800/85 px-2.5 py-1 text-xs font-bold flex items-center gap-1 hover:bg-slate-700"
                        >
                            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                            <span>{muted ? 'Senyap' : 'Suara'}</span>
                        </button>
                    </div>
                </div>

                {/* Battle Stage */}
                <div className="relative flex flex-1 min-h-0 items-center justify-between px-10">
                    <div className="flex flex-col items-center">
                        <div className="mb-1.5 w-40 rounded-lg border border-emerald-400/50 bg-slate-900/85 p-1.5 text-center">
                            <div className="text-xs font-bold">{playerName || 'Hero'}</div>
                            <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-700">
                                <div
                                    className="h-full bg-emerald-400 transition-all duration-300"
                                    style={{ width: `${heroHp}%` }}
                                />
                            </div>
                            <div className="text-[10px] text-emerald-200">HP: {heroHp}/100</div>
                        </div>
                        <img
                            src={heroSprites[heroPose]}
                            alt="Hero"
                            draggable={false}
                            className={`h-44 object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)] ${heroPose === 'ready' ? 'animate-idle-bob' : ''
                                }`}
                        />
                    </div>

                    {showBeam && (
                        <div className="pointer-events-none absolute left-[24%] right-[24%] top-1/2 h-3 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-300 via-white to-amber-300 shadow-[0_0_24px_rgba(56,189,248,0.9)] animate-beam-shoot" />
                    )}

                    {floatingText && (
                        <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 text-center animate-float-damage">
                            <div
                                className={`text-4xl font-black drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] ${floatingText.type === 'hit' ? 'text-amber-300' : 'text-rose-400'
                                    }`}
                            >
                                {floatingText.text}
                            </div>
                            <div className="text-sm font-bold text-white drop-shadow">{floatingText.sub}</div>
                        </div>
                    )}

                    <div className="flex flex-col items-center">
                        <div className="mb-1.5 w-44 rounded-lg border border-rose-400/50 bg-slate-900/85 p-1.5 text-center">
                            <div className="text-xs font-bold">{monsterName}</div>
                            <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-700">
                                <div
                                    className="h-full bg-rose-500 transition-all duration-300"
                                    style={{ width: `${monsterHp}%` }}
                                />
                            </div>
                            <div className="text-[10px] text-rose-200">HP: {monsterHp}/100</div>
                        </div>
                        <img
                            src={monsterSprites[monsterPose]}
                            alt={monsterName}
                            draggable={false}
                            className={`h-44 object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)] ${monsterPose === 'idle' ? 'animate-idle-bob' : ''
                                }`}
                        />
                    </div>
                </div>

                {/* Bottom Panel: Soal atau Victory KB */}
                {!isVictory ? (
                    <div className="rounded-2xl border-2 border-amber-400/50 bg-slate-900/88 p-3.5 backdrop-blur-md shadow-2xl shrink-0">
                        <div className="mb-2 flex items-center justify-between border-b border-slate-700 pb-1.5">
                            <div className="rounded-md bg-purple-700/85 px-2.5 py-0.5 text-xs font-bold text-purple-100">
                                INDIKATOR PK {activePk.id}/5: {activePk.full.toUpperCase()}
                            </div>
                            <div className="text-xs font-bold text-amber-300">
                                Soal {currentIdx + 1}/{questions.length} • Waktu: {timeLeft}s
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                            <div className="md:col-span-3">
                                <p className="mb-2.5 text-base font-bold text-white leading-snug">
                                    {activeQ?.prompt}
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                    {activeQ?.options?.map((opt, idx) => {
                                        const label = typeof opt === 'string' ? opt : opt.label
                                        const sub = typeof opt === 'string' ? null : opt.sub
                                        return (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => {
                                                    sfx.click()
                                                    setSelected(idx)
                                                }}
                                                className={`rounded-xl border-2 px-3 py-2 text-left transition-all active:scale-95 ${selected === idx
                                                        ? 'border-amber-400 bg-amber-500/25 shadow-md'
                                                        : 'border-slate-700 bg-slate-800/80 hover:border-cyan-400/60'
                                                    }`}
                                            >
                                                <div className="text-xs font-black text-amber-300">
                                                    {String.fromCharCode(65 + idx)}.
                                                </div>
                                                <div className="text-sm font-bold text-white leading-tight">{label}</div>
                                                {sub && <div className="text-[11px] text-slate-300">{sub}</div>}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="flex flex-col justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={selected === null}
                                    className="rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 py-2.5 text-sm font-black text-slate-950 shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    ⚔️ SERANG!
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        sfx.click()
                                        setShowHint((v) => !v)
                                        setKbSignals((prev) => ({ ...prev, perhatian: true }))
                                    }}
                                    className="rounded-xl border border-indigo-400/50 bg-indigo-900/60 py-1.5 text-xs font-bold text-indigo-100 hover:bg-indigo-800/70"
                                >
                                    ✨ Petunjuk Peri Lila
                                </button>
                                {onOpenMateri && (
                                    <button
                                        type="button"
                                        onClick={onOpenMateri}
                                        className="rounded-xl border border-sky-400/50 bg-sky-900/60 py-1.5 text-xs font-bold text-sky-100 flex items-center justify-center gap-1 hover:bg-sky-800/70"
                                    >
                                        <BookOpen className="w-3.5 h-3.5" />
                                        <span>Lihat Materi</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        {showHint && activeQ?.hint && (
                            <div className="mt-2 rounded-lg border border-indigo-400/40 bg-indigo-950/85 px-3 py-1.5 text-xs text-indigo-100">
                                <strong>Peri Lila:</strong> {activeQ.hint}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 rounded-2xl border-2 border-emerald-400/60 bg-slate-900/92 p-4 backdrop-blur-md md:grid-cols-3 shrink-0">
                        <div className="md:col-span-2">
                            <div className="text-lg font-black text-emerald-300">
                                MENANG! {monsterName} Berhasil Dikalahkan!
                            </div>
                            <p className="mt-1 text-sm text-slate-100">
                                Peri Lila: &ldquo;Keren banget, {playerName || 'Petualang'}! Tantangan wilayah ini
                                sudah beres. Siap lanjut ke tahap refleksi?&rdquo;
                            </p>
                            <div className="mt-3 flex gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => onFinish?.({ score: localScore, completedPkIds, kbSignals })}
                                    className="rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-2 text-sm font-black text-slate-950"
                                >
                                    LANJUT KE REFLEKSI ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={onBackToMap}
                                    className="rounded-xl border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-200"
                                >
                                    Kembali ke Peta
                                </button>
                            </div>
                        </div>

                        <div className="rounded-xl border border-emerald-400/40 bg-slate-950/70 p-2.5">
                            <div className="mb-1.5 text-xs font-bold text-emerald-300">
                                PANEL KETERTARIKAN BELAJAR (KB)
                            </div>
                            <ul className="space-y-1 text-xs">
                                {KB_INDICATORS.map((kb) => (
                                    <li key={kb.id} className="flex items-start gap-2">
                                        <span className={kbSignals[kb.id] ? 'text-emerald-400' : 'text-slate-500'}>
                                            {kbSignals[kb.id] ? '✓' : '○'}
                                        </span>
                                        <div>
                                            <span className="font-bold text-white">{kb.label}</span>
                                            <span className="text-slate-300"> — {kb.desc}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}