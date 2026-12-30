import { useEffect, useState } from 'react'
import {
    Volume2,
    VolumeX,
    BookOpen,
    Swords,
    ChevronRight,
    FastForward,
    X,
    Sparkles,
    AlertCircle,
    Info,
} from 'lucide-react'
import IndicatorHud from '../components/ui/IndicatorHud'
import HeartBar from '../components/ui/HeartBar'
import DialogCharacter from '../components/ui/DialogCharacter'
import { KB_INDICATORS, PK_INDICATORS } from '../data/indicators'
import { BATTLE_INTROS } from '../data/battleDialogs'
import { setMuted, sfx } from '../utils/sfx'

const BASE = import.meta.env.BASE_URL

const INDICATOR_TEXT_TO_ID = {
    'Menyatakan ulang konsep': 1,
    'Mengklasifikasikan objek': 2,
    'Contoh dan bukan contoh': 3,
    'Representasi matematis': 4,
    'Pemecahan masalah': 5,
}

const ROLE_BADGES = {
    fairy: 'bg-cyan-400 text-slate-950',
    princess: 'bg-pink-500 text-white',
    monster: 'bg-amber-400 text-slate-950',
    boss: 'bg-rose-600 text-white',
}

// Monster Jakarta, Jabar, Jateng, Jatim dicerminkan horizontal agar menghadap ke kiri (ke arah Hero)
const FLIPPED_MONSTER_SPRITES = new Set([
    'balok',
    'prisma',
    'piramid',
    'limas',
])

const resolveIndicatorId = (q) => {
    if (typeof q?.indicatorId === 'number') return q.indicatorId
    return INDICATOR_TEXT_TO_ID[q?.indicator] || 1
}

// Indikator yang sudah dipelajari di tahap Materi (tidak diuji di 3 soal duel wilayah 1-5)
// otomatis tercentang agar siswa melihat progres lengkap 1-5.
const getInitialCompletedPkIds = (levelId, questions = []) => {
    if (levelId >= 6) return []
    const testedIds = new Set(questions.map((q) => resolveIndicatorId(q)))
    return PK_INDICATORS.map((p) => p.id).filter((id) => !testedIds.has(id))
}

export default function BattleArena({
    levelId = 1,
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
    bgImage = `${BASE}maps/arena_banten.jpg`,
}) {
    const introLines = BATTLE_INTROS[levelId] || BATTLE_INTROS[1]

    const [introDone, setIntroDone] = useState(false)
    const [introIdx, setIntroIdx] = useState(0)
    const [introTyped, setIntroTyped] = useState('')
    const [isIntroTyping, setIsIntroTyping] = useState(false)

    const [currentIdx, setCurrentIdx] = useState(0)
    const [selected, setSelected] = useState(null)
    const [heroHp, setHeroHp] = useState(100)
    const [monsterHp, setMonsterHp] = useState(100)
    const [localScore, setLocalScore] = useState(0)
    const [combo, setCombo] = useState(0)
    const [attempt, setAttempt] = useState(0)
    const [timeLeft, setTimeLeft] = useState(30)

    // Popup melayang glassmorphism:
    // null | { type: 'hint' | 'wrong' | 'pk', title: string, text: string, example?: string, badge?: string, pkId?: number }
    const [popup, setPopup] = useState(null)

    const [heroPose, setHeroPose] = useState('ready')
    const [monsterPose, setMonsterPose] = useState('idle')
    const [showBeam, setShowBeam] = useState(false)
    const [floatingText, setFloatingText] = useState(null)
    const [shakeArena, setShakeArena] = useState(false)
    const [completedPkIds, setCompletedPkIds] = useState(() =>
        getInitialCompletedPkIds(levelId, questions)
    )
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
        setIntroDone(false)
        setIntroIdx(0)
        setIntroTyped('')
        setCurrentIdx(0)
        setSelected(null)
        setHeroHp(100)
        setMonsterHp(100)
        setLocalScore(0)
        setCombo(0)
        setAttempt(0)
        setTimeLeft(30)
        setPopup(null)
        setHeroPose('ready')
        setMonsterPose('idle')
        setCompletedPkIds(getInitialCompletedPkIds(levelId, questions))
    }, [levelId, monsterSprite, questions])

    const currentIntro = introLines[introIdx] || introLines[0]
    const isLastIntro = introIdx >= introLines.length - 1
    const showIntroPortrait =
        currentIntro?.role === 'fairy' || currentIntro?.role === 'princess'

    useEffect(() => {
        if (introDone || !currentIntro?.text) {
            setIsIntroTyping(false)
            return
        }
        let i = 0
        setIntroTyped('')
        setIsIntroTyping(true)
        const timer = setInterval(() => {
            i += 1
            setIntroTyped(currentIntro.text.slice(0, i))
            if (i >= currentIntro.text.length) {
                clearInterval(timer)
                setIsIntroTyping(false)
            }
        }, 20)
        return () => clearInterval(timer)
    }, [introDone, introIdx, currentIntro?.text])

    const isVictory = monsterHp <= 0
    const activeQ = questions[currentIdx] || questions[0]
    const activePkId = resolveIndicatorId(activeQ)
    const activePk = PK_INDICATORS.find((p) => p.id === activePkId) || PK_INDICATORS[0]
    const answerIdx = activeQ?.answerIndex ?? activeQ?.correctIndex ?? 0
    const testedInThisBattle = new Set(questions.map((q) => resolveIndicatorId(q)))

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

    // Timer soal baru jalan SETELAH percakapan pembuka selesai
    useEffect(() => {
        if (!introDone || isVictory || timeLeft <= 0) return
        const timer = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000)
        return () => clearInterval(timer)
    }, [introDone, timeLeft, isVictory])

    const handleNextIntro = () => {
        if (isIntroTyping) {
            setIntroTyped(currentIntro.text)
            setIsIntroTyping(false)
            return
        }
        sfx.click()
        if (!isLastIntro) {
            setIntroIdx((i) => i + 1)
        } else {
            setIntroDone(true)
            setTimeLeft(30)
        }
    }

    const handleSkipIntro = () => {
        sfx.click()
        setIntroDone(true)
        setTimeLeft(30)
    }

    const handleSelectIndicator = (item) => {
        sfx.click()
        setKbSignals((prev) => ({ ...prev, perhatian: true }))

        if (popup?.type === 'pk' && popup.pkId === item.id) {
            setPopup(null)
            return
        }

        const isDone = completedPkIds.includes(item.id)
        const inBattle = testedInThisBattle.has(item.id)
        const statusBadge = isDone
            ? inBattle
                ? '✓ Selesai di Tantangan'
                : '✓ Dipelajari di Tahap Materi'
            : item.id === activePkId
                ? 'Sedang Diuji Sekarang'
                : 'Akan Diuji di Soal Berikutnya'

        setPopup({
            type: 'pk',
            pkId: item.id,
            title: `Indikator PK ${item.id}: ${item.full}`,
            badge: statusBadge,
            text: item.desc,
            example: item.example,
        })
    }

    const handleToggleHint = () => {
        sfx.click()
        setKbSignals((prev) => ({ ...prev, perhatian: true }))
        setPopup((prev) =>
            prev?.type === 'hint'
                ? null
                : {
                    type: 'hint',
                    title: 'Petunjuk Peri Lila',
                    text: activeQ?.hint || 'Coba amati lagi gambar dan sifat bangun ruangnya ya!',
                }
        )
    }

    const handleSubmit = () => {
        if (!introDone || selected === null || isVictory || !activeQ) return
        sfx.click()
        setPopup(null)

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
                    setPopup(null)
                    setTimeLeft(30)
                }
            }, 900)
        } else {
            sfx.wrong()
            setCombo(0)
            setAttempt((a) => a + 1)
            setShakeArena(true)
            setHeroHp((h) => Math.max(0, h - 20))
            setFloatingText({
                text: 'SALAH!',
                sub: 'Coba lagi!',
                type: 'miss',
            })
            setPopup({
                type: 'wrong',
                title: 'Yaahh, Seranganmu Meleset!',
                text: activeQ?.hint
                    ? `Petunjuk Peri Lila: ${activeQ.hint}`
                    : 'Cek kembali langkah perhitungan dan sifat bangun ruangnya, lalu coba serang lagi!',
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
        <div className="relative flex-1 min-h-0 h-full w-full overflow-hidden rounded-2xl border border-white/25 bg-slate-950 text-white select-none shadow-2xl">
            {/* Background Arena + fallback */}
            <img
                src={bgImage}
                alt=""
                draggable={false}
                onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = `${BASE}maps/java-map.webp`
                }}
                className="absolute inset-0 h-full w-full object-cover brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-transparent to-slate-950/75" />

            {/* Container Utama Terkunci */}
            <div
                className={`relative z-10 flex h-full w-full flex-col justify-between overflow-hidden p-3 gap-1.5 ${
                    shakeArena ? 'animate-battle-shake' : ''
                }`}
            >
                {/* Top HUD (Glassmorphism) — terkunci shrink-0 */}
                <div className="flex items-start justify-between gap-3 shrink-0">
                    <div className="rounded-2xl border border-white/25 bg-slate-950/50 px-3.5 py-2 backdrop-blur-md shadow-lg shrink-0">
                        <div className="text-base font-extrabold text-amber-200 leading-tight">
                            {playerName || 'Petualang'} • Kelas IX
                        </div>
                        <HeartBar hp={hp} maxHp={maxHp} />
                        <div className="mt-0.5 text-sm font-bold text-white/95">
                            ⭐ {score + localScore} Poin | {regionTitle}
                        </div>
                    </div>

                    <IndicatorHud
                        activePkId={activePkId}
                        completedPkIds={completedPkIds}
                        selectedPkId={popup?.type === 'pk' ? popup.pkId : null}
                        onSelectIndicator={handleSelectIndicator}
                        rmePhase={activeQ?.rmePhase || 'Use of Context & Models'}
                    />

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <div className="rounded-2xl border border-emerald-300/35 bg-slate-950/50 px-3.5 py-1.5 text-right backdrop-blur-md shadow-lg">
                            <div className="text-xs font-extrabold text-emerald-300">
                                Ketertarikan Belajar (KB)
                            </div>
                            <div className="text-xs font-semibold text-white/95">
                                {combo >= 2 ? 'Sangat Aktif (Antusias)' : 'Aktif & Terlibat'}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onToggleMute}
                            className="rounded-xl border border-white/25 bg-slate-950/55 px-3 py-1 text-xs font-extrabold flex items-center gap-1.5 backdrop-blur-md hover:bg-slate-800/70"
                        >
                            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                            <span>{muted ? 'Senyap' : 'Suara'}</span>
                        </button>
                    </div>
                </div>

                {/* Battle Stage — flex-1 terkunci, tidak bergeser saat popup muncul */}
                <div className="relative flex flex-1 min-h-0 items-end justify-between overflow-hidden px-12 pb-1">
                    {/* Hero */}
                    <div className="flex flex-col items-center">
                        <div className="-mb-3 z-10 w-48 rounded-xl border border-emerald-300/50 bg-slate-950/60 px-2.5 py-1.5 text-center shadow-lg backdrop-blur-md">
                            <div className="text-sm font-extrabold text-white">{playerName || 'Hero'}</div>
                            <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                                <div
                                    className="h-full bg-emerald-400 transition-all duration-300"
                                    style={{ width: `${heroHp}%` }}
                                />
                            </div>
                            <div className="text-xs font-bold text-emerald-200">HP: {heroHp}/100</div>
                        </div>
                        <img
                            src={heroSprites[heroPose]}
                            alt="Hero"
                            draggable={false}
                            className={`h-[250px] w-auto object-contain origin-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] ${
                                heroPose === 'ready' ? 'animate-idle-bob' : ''
                            }`}
                        />
                    </div>

                    {/* Beam Serangan */}
                    {showBeam && (
                        <div className="pointer-events-none absolute left-[24%] right-[24%] top-[58%] h-4 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-300 via-white to-amber-300 shadow-[0_0_28px_rgba(56,189,248,0.95)] animate-beam-shoot" />
                    )}

                    {/* Floating Damage */}
                    {floatingText && (
                        <div className="pointer-events-none absolute left-1/2 top-[22%] z-20 -translate-x-1/2 text-center animate-float-damage">
                            <div
                                className={`text-5xl font-black drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)] ${
                                    floatingText.type === 'hit' ? 'text-amber-300' : 'text-rose-400'
                                }`}
                            >
                                {floatingText.text}
                            </div>
                            <div className="text-base font-extrabold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                                {floatingText.sub}
                            </div>
                        </div>
                    )}

                    {/* Monster */}
                    <div className="flex flex-col items-center">
                        <div className="-mb-3 z-10 w-52 rounded-xl border border-rose-300/50 bg-slate-950/60 px-2.5 py-1.5 text-center shadow-lg backdrop-blur-md">
                            <div className="text-sm font-extrabold text-white">{monsterName}</div>
                            <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                                <div
                                    className="h-full bg-rose-500 transition-all duration-300"
                                    style={{ width: `${monsterHp}%` }}
                                />
                            </div>
                            <div className="text-xs font-bold text-rose-200">HP: {monsterHp}/100</div>
                        </div>
                        <div
                            style={{
                                transform: FLIPPED_MONSTER_SPRITES.has(monsterSprite)
                                    ? 'scaleX(-1)'
                                    : 'none',
                            }}
                            className="origin-bottom"
                        >
                            <img
                                src={monsterSprites[monsterPose]}
                                alt={monsterName}
                                draggable={false}
                                className={`h-[245px] w-auto object-contain origin-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] ${
                                    monsterPose === 'idle' ? 'animate-idle-bob' : ''
                                }`}
                            />
                        </div>
                    </div>
                </div>

                {/* Bottom Panel: Tinggi Terkunci agar tidak mendorong layout */}
                {!introDone ? (
                    <div className="relative h-[156px] shrink-0 rounded-2xl border border-white/30 bg-slate-950/65 p-4 backdrop-blur-lg shadow-2xl flex flex-col justify-between">
                        {/* Sprite Peri Lila / Putri Sekar di pojok kiri kotak dialog (dicerminkan ke kanan) */}
                        {showIntroPortrait && (
                            <div
                                className="pointer-events-none absolute bottom-0 left-2 z-20 flex items-end justify-center"
                                style={{ transform: 'scaleX(-1)' }}
                            >
                                <DialogCharacter
                                    role={currentIntro.role}
                                    speaker={currentIntro.speaker}
                                    characterId={currentIntro.role === 'fairy' ? 'fairy' : 'princess'}
                                    animated
                                    isTalking={isIntroTyping}
                                    className="h-[188px] w-auto object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.65)]"
                                />
                            </div>
                        )}

                        <div
                            className={`flex items-center justify-between gap-2 shrink-0 ${
                                showIntroPortrait ? 'pl-[164px]' : ''
                            }`}
                        >
                            <div className="flex items-center gap-2.5">
                                <span
                                    className={`px-3 py-0.5 rounded-full text-sm font-extrabold ${
                                        ROLE_BADGES[currentIntro.role] || 'bg-amber-400 text-slate-950'
                                    }`}
                                >
                                    {currentIntro.speaker}
                                </span>
                                <span className="text-xs font-bold text-white/75">
                                    Dialog {introIdx + 1} / {introLines.length}
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={handleSkipIntro}
                                className="min-h-[36px] px-3.5 rounded-lg border border-white/25 bg-white/10 text-sm font-bold text-white flex items-center gap-1.5 hover:bg-white/20 active:scale-95"
                            >
                                <FastForward className="w-4 h-4" />
                                <span>Lewati</span>
                            </button>
                        </div>

                        <div
                            className={`flex items-end justify-between gap-4 min-h-0 flex-1 pt-2 ${
                                showIntroPortrait ? 'pl-[164px]' : ''
                            }`}
                        >
                            <p className="text-xl font-bold text-white leading-snug max-h-[82px] overflow-y-auto pr-1 flex-1">
                                &ldquo;{introTyped}&rdquo;
                            </p>
                            <button
                                type="button"
                                onClick={handleNextIntro}
                                className={`min-h-[48px] px-6 rounded-xl font-extrabold text-lg flex items-center gap-2 shrink-0 shadow-lg active:scale-95 ${
                                    isLastIntro && !isIntroTyping
                                        ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950'
                                        : 'bg-white/20 border border-white/30 text-white hover:bg-white/30'
                                }`}
                            >
                                {isLastIntro && !isIntroTyping ? (
                                    <>
                                        <Swords className="w-5 h-5" />
                                        <span>Mulai Bertarung!</span>
                                    </>
                                ) : (
                                    <>
                                        <span>{isIntroTyping ? 'Tampilkan' : 'Lanjut'}</span>
                                        <ChevronRight className="w-5 h-5" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                ) : !isVictory ? (
                    <div className="h-[208px] shrink-0 overflow-hidden rounded-2xl border border-white/30 bg-slate-950/65 p-3.5 backdrop-blur-lg shadow-2xl flex flex-col justify-between">
                        <div className="mb-1.5 flex items-center justify-between border-b border-white/15 pb-1 shrink-0">
                            <div className="rounded-md bg-purple-600/85 px-3 py-0.5 text-sm font-extrabold text-purple-50 truncate max-w-[70%]">
                                PK {activePk.id}/5: {activePk.full}
                            </div>
                            <div className="text-sm font-extrabold text-amber-300 shrink-0">
                                Soal {currentIdx + 1}/{questions.length} • Waktu: {timeLeft}s
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 md:grid-cols-4 flex-1 min-h-0">
                            <div className="md:col-span-3 flex flex-col justify-between min-h-0">
                                <p className="mb-1.5 text-base font-extrabold text-white leading-snug max-h-[52px] overflow-y-auto pr-1">
                                    {activeQ?.prompt}
                                </p>
                                <div className="grid grid-cols-2 gap-2 overflow-y-auto pr-0.5">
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
                                                className={`rounded-xl border px-3 py-1.5 text-left backdrop-blur-sm transition-all active:scale-95 ${
                                                    selected === idx
                                                        ? 'border-amber-300 bg-amber-400/30 shadow-md'
                                                        : 'border-white/20 bg-white/10 hover:border-cyan-300/70'
                                                }`}
                                            >
                                                <div className="text-[11px] font-black text-amber-300 leading-none">
                                                    {String.fromCharCode(65 + idx)}.
                                                </div>
                                                <div className="text-sm font-bold text-white leading-tight mt-0.5">
                                                    {label}
                                                </div>
                                                {sub && <div className="text-xs text-slate-200">{sub}</div>}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="flex flex-col justify-between gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={selected === null}
                                    className="rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 py-2.5 text-base font-black text-slate-950 shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    ⚔️ SERANG!
                                </button>
                                <button
                                    type="button"
                                    onClick={handleToggleHint}
                                    className={`rounded-xl border py-2 text-sm font-bold backdrop-blur-sm transition ${
                                        popup?.type === 'hint'
                                            ? 'border-amber-300 bg-indigo-700/80 text-white'
                                            : 'border-indigo-300/45 bg-indigo-900/55 text-indigo-100 hover:bg-indigo-800/70'
                                    }`}
                                >
                                    ✨ Petunjuk Peri Lila
                                </button>
                                {onOpenMateri && (
                                    <button
                                        type="button"
                                        onClick={onOpenMateri}
                                        className="rounded-xl border border-sky-300/45 bg-sky-900/55 py-2 text-sm font-bold text-sky-100 backdrop-blur-sm flex items-center justify-center gap-1.5 hover:bg-sky-800/70"
                                    >
                                        <BookOpen className="w-4 h-4" />
                                        <span>Lihat Materi</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-[190px] shrink-0 overflow-hidden grid grid-cols-1 gap-4 rounded-2xl border border-emerald-300/50 bg-slate-950/75 p-4 backdrop-blur-lg md:grid-cols-3">
                        <div className="md:col-span-2 flex flex-col justify-between">
                            <div>
                                <div className="text-2xl font-black text-emerald-300">
                                    MENANG! {monsterName} Berhasil Dikalahkan!
                                </div>
                                <p className="mt-1 text-base font-semibold text-white/95">
                                    Peri Lila: &ldquo;Keren banget, {playerName || 'Petualang'}! Tantangan wilayah ini
                                    sudah beres. Siap lanjut ke tahap refleksi?&rdquo;
                                </p>
                            </div>
                            <div className="flex gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => onFinish?.({ score: localScore, completedPkIds, kbSignals })}
                                    className="rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-6 py-2.5 text-base font-black text-slate-950 shadow"
                                >
                                    LANJUT KE REFLEKSI ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={onBackToMap}
                                    className="rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-base font-bold text-white"
                                >
                                    Kembali ke Peta
                                </button>
                            </div>
                        </div>

                        <div className="rounded-xl border border-emerald-300/40 bg-slate-950/60 p-3 backdrop-blur-sm overflow-y-auto">
                            <div className="mb-1.5 text-xs font-extrabold text-emerald-300">
                                PANEL KETERTARIKAN BELAJAR (KB)
                            </div>
                            <ul className="space-y-1 text-sm">
                                {KB_INDICATORS.map((kb) => (
                                    <li key={kb.id} className="flex items-start gap-2">
                                        <span className={kbSignals[kb.id] ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                                            {kbSignals[kb.id] ? '✓' : '○'}
                                        </span>
                                        <div>
                                            <span className="font-bold text-white">{kb.label}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>

            {/* Popup Melayang Glassmorphism (PK 1-5 / Petunjuk / Umpan Balik Salah) — TIDAK menggeser layout */}
            {popup && (
                <div
                    role="dialog"
                    aria-label={popup.title}
                    className={`absolute left-1/2 z-30 w-[92%] max-w-[700px] -translate-x-1/2 rounded-2xl border p-3.5 backdrop-blur-xl shadow-2xl ${
                        popup.type === 'pk'
                            ? 'top-[92px] border-cyan-300/65 bg-slate-950/88 text-white'
                            : popup.type === 'hint'
                                ? 'bottom-[228px] border-indigo-300/60 bg-indigo-950/80 text-indigo-50'
                                : 'bottom-[228px] border-amber-300/70 bg-amber-950/85 text-amber-50'
                    }`}
                >
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                            {popup.type === 'pk' ? (
                                <Info className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                            ) : popup.type === 'hint' ? (
                                <Sparkles className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                            ) : (
                                <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                            )}
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-sm font-extrabold uppercase tracking-wide text-amber-300">
                                        {popup.title}
                                    </span>
                                    {popup.badge && (
                                        <span className="rounded-full border border-cyan-300/50 bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-bold text-cyan-100">
                                            {popup.badge}
                                        </span>
                                    )}
                                </div>
                                <div className="mt-1 max-h-[120px] overflow-y-auto pr-1 text-base font-semibold leading-snug space-y-1.5">
                                    <p>{popup.text}</p>
                                    {popup.example && (
                                        <p className="text-sm font-semibold text-cyan-200">
                                            {popup.example}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => {
                                sfx.click()
                                setPopup(null)
                            }}
                            aria-label="Tutup popup"
                            className="rounded-lg border border-white/25 bg-white/10 p-1.5 text-white hover:bg-white/20 shrink-0 active:scale-95"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}