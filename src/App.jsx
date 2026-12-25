import { useEffect, useState } from 'react'
import {
    Volume2,
    VolumeX,
    MessageCircle,
    ChevronLeft,
    ChevronRight,
    HelpCircle,
    X,
} from 'lucide-react'
import { useGame } from './context/GameContext'
import StageFrame from './components/layout/StageFrame'
import MapCanvas from './game/MapCanvas'
import ShapeViewer3D from './game/ShapeViewer3D'
import MultiQuestionBoard from './components/quiz/MultiQuestionBoard'
import CubeExplorePanel from './components/learn/CubeExplorePanel'
import CubeDiscoverPanel from './components/learn/CubeDiscoverPanel'
import GuideScreen from './pages/GuideScreen'
import ObjectivesScreen from './pages/ObjectivesScreen'
import CreditsScreen from './pages/CreditsScreen'
import HeartBar from './components/ui/HeartBar'
import DialogCharacter from './components/ui/DialogCharacter'
import CloudTransition from './components/ui/CloudTransition'
import { enterFullscreenLandscape } from './utils/fullscreen'
import { playSound } from './utils/sound'
import { LEVELS } from './data/levels'
import { LEVEL_STORIES } from './data/story'
import { LEVEL_EXAMPLES, LEVEL_QUESTIONS } from './data/questions'
import {
    STANDARD_PHASES,
    BOSS_PHASES,
    LEVEL_MATERIALS,
} from './data/materials'

const BASE = import.meta.env.BASE_URL

const ROLE_STYLES = {
    narrator: { label: 'Cerita', badge: 'bg-slate-600 text-white' },
    hero: { label: 'Petualang', badge: 'bg-sky-400 text-slate-950' },
    princess: { label: 'Putri', badge: 'bg-pink-500 text-white' },
    fairy: { label: 'Peri', badge: 'bg-cyan-400 text-slate-950' },
    villager: { label: 'Warga', badge: 'bg-emerald-400 text-slate-950' },
    monster: { label: 'Penjaga', badge: 'bg-amber-500 text-slate-950' },
    boss: { label: 'Boss Akhir', badge: 'bg-rose-600 text-white' },
}

function GiftBoxBadge() {
    return (
        <div className="mb-8 flex flex-col items-center rounded-2xl bg-slate-950/65 border-2 border-amber-300/60 px-5 py-4 backdrop-blur-md shadow-2xl">
            <svg viewBox="0 0 130 118" className="w-28 h-24">
                <polygon points="28,38 86,38 110,18 52,18" fill="#7dd3fc" stroke="#ffffff" strokeWidth="2.5" />
                <rect x="28" y="38" width="58" height="58" fill="#38bdf8" stroke="#ffffff" strokeWidth="2.5" />
                <polygon points="86,38 110,18 110,76 86,96" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
                {/* Pita kado */}
                <rect x="52" y="38" width="10" height="58" fill="#f43f5e" />
                <polygon points="52,38 62,38 86,18 76,18" fill="#fb7185" />
                <text x="57" y="113" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="800">
                    10 cm
                </text>
            </svg>
            <span className="text-lg font-extrabold text-amber-200 mt-1">
                Kotak Kado Kubus
            </span>
        </div>
    )
}

export default function App() {
    const {
        screen,
        currentLevelId,
        lastMapLevelId,
        pendingUnlock,
        score,
        evalScore,
        hp,
        maxHp,
        unlockedLevels,
        completedLevels,
        discoveredLevels,
        guesses,
        reflections,
        timeMode,
        heroGender,
        muted,
        checkpoint,
        navigate,
        addScore,
        addEvalScore,
        saveGuess,
        saveReflection,
        markDiscovered,
        damageHp,
        healHp,
        completeLevel,
        clearPendingUnlock,
        toggleTimeMode,
        setHeroGender,
        toggleMute,
        saveCheckpoint,
        resumeProgress,
        respawnFromCheckpoint,
        startNewGame,
        resetGame,
    } = useGame()

    const [phase, setPhase] = useState(() => checkpoint?.phase || 'story')
    const [dialogIndex, setDialogIndex] = useState(0)
    const [displayedText, setDisplayedText] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [selectedChoice, setSelectedChoice] = useState(null)

    // Modal opsional "Butuh Contoh?" di tahap Tantangan
    const [showExampleModal, setShowExampleModal] = useState(false)
    const [showExampleSteps, setShowExampleSteps] = useState(false)

    // State transisi awan & toast checkpoint
    const [cloudStage, setCloudStage] = useState('idle')
    const [cloudLabel, setCloudLabel] = useState('')
    const [checkpointToast, setCheckpointToast] = useState('')

    const isNight = timeMode === 'night-to-morning'
    const activeLevel = LEVELS.find((lvl) => lvl.id === currentLevelId) || LEVELS[0]
    const activeStories = LEVEL_STORIES[activeLevel.id] || []
    const activeQuestions = LEVEL_QUESTIONS[activeLevel.id] || []
    const activeExample = LEVEL_EXAMPLES[activeLevel.id] || null
    const activeMaterial = LEVEL_MATERIALS[activeLevel.id] || LEVEL_MATERIALS[1]
    const currentDialog = activeStories[dialogIndex] || activeStories[0]

    const phaseList = activeLevel.isBoss ? BOSS_PHASES : STANDARD_PHASES
    const currentPhaseIdx = Math.max(0, phaseList.findIndex((p) => p.id === phase))
    const currentPhaseMeta = phaseList[currentPhaseIdx] || phaseList[0]

    // Ajakan diskusi HANYA muncul di Temukan Rumus (discover) & Refleksi (reflect)
    const showDiscussion = phase === 'discover' || phase === 'reflect'
    const currentDiscussion = showDiscussion
        ? activeMaterial.discussions?.[phase] || 'Diskusikan dengan temanmu!'
        : ''

    const currentGuess = guesses[activeLevel.id] || ''
    const currentReflection = reflections[activeLevel.id] || ''
    const isLevelDiscovered = discoveredLevels.includes(activeLevel.id)
    const isLastStoryLine = dialogIndex >= activeStories.length - 1
    const showGuessInStory = !activeLevel.isBoss && isLastStoryLine && Boolean(activeMaterial.guessPrompt)

    const hasProgress =
        score !== 0 ||
        evalScore !== 0 ||
        completedLevels.length > 0 ||
        unlockedLevels.length > 1 ||
        discoveredLevels.length > 0 ||
        Object.keys(guesses).length > 0 ||
        Object.keys(reflections).length > 0 ||
        hp !== maxHp ||
        checkpoint !== null

    const checkpointLevel = checkpoint
        ? LEVELS.find((lvl) => lvl.id === checkpoint.levelId)
        : null
    const checkpointPhaseLabel = checkpoint
        ? (checkpointLevel?.isBoss ? BOSS_PHASES : STANDARD_PHASES).find(
              (p) => p.id === checkpoint.phase
          )?.label || checkpoint.phase
        : ''

    useEffect(() => {
        ;['java-map.webp', 'cloud1.webp', 'cloud2.webp'].forEach((file) => {
            const img = new Image()
            img.src = `${BASE}maps/${file}`
        })
    }, [])

    useEffect(() => {
        setSelectedChoice(null)
    }, [dialogIndex, currentLevelId, phase])

    useEffect(() => {
        setShowExampleModal(false)
        setShowExampleSteps(false)
    }, [currentLevelId, phase])

    const activeDialogText = selectedChoice
        ? selectedChoice.reply
        : currentDialog?.text || ''

    useEffect(() => {
        if (screen !== 'level' || phase !== 'story' || !activeDialogText) {
            setIsTyping(false)
            return
        }

        let charIdx = 0
        setDisplayedText('')
        setIsTyping(true)

        const timer = setInterval(() => {
            charIdx += 1
            setDisplayedText(activeDialogText.slice(0, charIdx))
            if (charIdx >= activeDialogText.length) {
                clearInterval(timer)
                setIsTyping(false)
            }
        }, 20)

        return () => clearInterval(timer)
    }, [screen, phase, dialogIndex, activeDialogText])

    const bgTheme = isNight
        ? 'from-indigo-950 via-slate-900 to-amber-900'
        : 'from-sky-700 via-emerald-700 to-orange-500'

    const goToPhase = (nextPhase, showToast = false) => {
        setPhase(nextPhase)
        saveCheckpoint(activeLevel.id, nextPhase)
        playSound('click', muted)
        if (showToast) {
            setCheckpointToast(`Checkpoint tersimpan: ${activeLevel.region}`)
            setTimeout(() => setCheckpointToast(''), 2400)
        }
    }

    const handlePrevPhase = () => {
        if (currentPhaseIdx <= 0) {
            navigate('map')
            return
        }
        const prevId = phaseList[currentPhaseIdx - 1].id
        if (prevId === 'story') {
            setDialogIndex(Math.max(0, activeStories.length - 1))
        }
        goToPhase(prevId)
    }

    const handleNextPhase = () => {
        if (currentPhaseIdx < phaseList.length - 1) {
            goToPhase(phaseList[currentPhaseIdx + 1].id)
        } else {
            completeLevel(activeLevel.id)
            playSound('success', muted)
            if (activeLevel.isBoss) {
                navigate('result')
            } else {
                navigate('map')
            }
        }
    }

    const handleContinueFromCover = () => {
        enterFullscreenLandscape()
        playSound('click', muted)
        const resumedCp = resumeProgress()
        if (resumedCp) {
            setPhase(resumedCp.phase || 'story')
            setDialogIndex(0)
            setSelectedChoice(null)
        }
    }

    const handleStartFresh = () => {
        enterFullscreenLandscape()
        playSound('click', muted)
        setPhase('story')
        setDialogIndex(0)
        setSelectedChoice(null)
        startNewGame()
    }

    const handleOpenLevel = (lvl) => {
        if (cloudStage !== 'idle') return
        playSound('click', muted)
        setCloudLabel(`${lvl.region} — ${lvl.title}`)
        setCloudStage('closing')

        setTimeout(() => {
            setCloudStage('covered')
            const startPhase =
                checkpoint && checkpoint.levelId === lvl.id ? checkpoint.phase : 'story'
            setPhase(startPhase)
            setDialogIndex(0)
            setSelectedChoice(null)
            saveCheckpoint(lvl.id, startPhase)
            navigate('level', lvl.id)
        }, 1150)

        setTimeout(() => {
            setCloudStage('opening')
        }, 2000)

        setTimeout(() => {
            setCloudStage('idle')
        }, 3150)
    }

    const handleSkipStory = () => {
        if (activeLevel.isBoss) {
            goToPhase('quiz', true)
            return
        }
        // Lompat langsung ke baris terakhir agar murid tetap memilih dugaan
        if (!isLastStoryLine) {
            setDialogIndex(activeStories.length - 1)
            playSound('click', muted)
        } else if (currentGuess.trim()) {
            goToPhase('explore', true)
        }
    }

    const handleNextDialog = () => {
        if (isTyping && activeDialogText) {
            setDisplayedText(activeDialogText)
            setIsTyping(false)
            return
        }

        if (currentDialog?.choices && !selectedChoice) {
            return
        }

        if (!isLastStoryLine) {
            setDialogIndex((prev) => prev + 1)
            playSound('click', muted)
        } else {
            if (showGuessInStory && !currentGuess.trim()) {
                return
            }
            const afterStory = activeLevel.isBoss ? 'quiz' : 'explore'
            goToPhase(afterStory, true)
        }
    }

    const handleRespawnCheckpoint = () => {
        const savedCp = respawnFromCheckpoint()
        if (savedCp) {
            setPhase(savedCp.phase || (activeLevel.isBoss ? 'quiz' : 'explore'))
        }
    }

    const handleCheckQuiz = ({ correctCount, wrongCount, isFirstAttempt }) => {
        if (!isFirstAttempt) return

        if (activeLevel.isBoss) {
            addEvalScore(correctCount * 10)
        } else {
            addScore(correctCount * 10 - wrongCount * 5)
        }

        if (correctCount > 0) healHp(correctCount * 0.05)
        if (wrongCount > 0) damageHp(wrongCount * 0.5)
    }

    const roleMeta = currentDialog
        ? ROLE_STYLES[currentDialog.role] || { label: 'Tokoh', badge: 'bg-white/20 text-white' }
        : null

    const needsChoiceFirst = Boolean(currentDialog?.choices && !selectedChoice && !isTyping)
    const needsGuessFirst = Boolean(showGuessInStory && !currentGuess.trim() && !isTyping)

    const canGoNext = (() => {
        if (phase === 'discover') return activeLevel.id !== 1 || isLevelDiscovered
        return true
    })()

    return (
        <StageFrame className={`bg-gradient-to-br ${bgTheme} text-white transition-all duration-700`}>
            <div className="w-full h-full flex flex-col p-3 gap-2.5">
                {/* COVER */}
                {screen === 'cover' && (
                    <div className="relative w-full h-full flex flex-col items-center justify-center text-center space-y-4 px-6">
                        <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
                            className="absolute top-2 right-2 min-h-[48px] min-w-[48px] px-4 rounded-xl bg-white/15 text-white font-bold text-lg flex items-center gap-2 active:scale-95"
                        >
                            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                            <span>{muted ? 'Senyap' : 'Suara'}</span>
                        </button>

                        <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-md">
                            GEOVENTURE
                        </h1>
                        <p className="text-xl text-white/90 max-w-2xl leading-snug">
                            Petualangan menyelamatkan Pulau Jawa dengan memahami Bangun Ruang Sisi Datar.
                        </p>

                        <div className="flex items-center justify-center gap-5">
                            {[
                                { id: 'male', label: 'Petualang Pria' },
                                { id: 'female', label: 'Petualang Wanita' },
                            ].map((opt) => {
                                const active = heroGender === opt.id
                                return (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => {
                                            setHeroGender(opt.id)
                                            playSound('click', muted)
                                        }}
                                        className={`min-h-[48px] flex flex-col items-center px-6 py-3 rounded-2xl border-2 transition-all active:scale-95 ${
                                            active
                                                ? 'bg-amber-400/20 border-amber-400 shadow-lg scale-105'
                                                : 'bg-black/25 border-white/15 opacity-80'
                                        }`}
                                    >
                                        <img
                                            src={`${BASE}characters/${opt.id}_idle.webp`}
                                            alt={opt.label}
                                            className="w-24 h-24 object-contain drop-shadow"
                                        />
                                        <span className="text-lg font-extrabold mt-1.5">{opt.label}</span>
                                    </button>
                                )
                            })}
                        </div>

                        {hasProgress && (
                            <div className="px-5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-100 text-lg font-bold">
                                {checkpointLevel
                                    ? `Checkpoint tersimpan: ${checkpointLevel.region} — ${checkpointPhaseLabel} (Poin: ${score})`
                                    : `Progres tersimpan: ${completedLevels.length}/${LEVELS.length} wilayah tuntas (Poin: ${score})`}
                            </div>
                        )}

                        <div className="flex flex-wrap gap-3 justify-center">
                            {hasProgress ? (
                                <>
                                    <button
                                        onClick={handleContinueFromCover}
                                        className="min-h-[52px] px-7 rounded-xl bg-emerald-400 text-slate-900 font-extrabold text-xl active:scale-95"
                                    >
                                        {checkpoint ? 'Lanjutkan Checkpoint' : 'Lanjutkan'}
                                    </button>
                                    <button
                                        onClick={handleStartFresh}
                                        className="min-h-[52px] px-7 rounded-xl bg-amber-400 text-slate-900 font-extrabold text-xl active:scale-95"
                                    >
                                        Mulai Lagi
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={handleStartFresh}
                                    className="min-h-[52px] px-8 rounded-xl bg-amber-400 text-slate-900 font-extrabold text-xl active:scale-95"
                                >
                                    Mulai Petualangan
                                </button>
                            )}
                            <button
                                onClick={toggleTimeMode}
                                className="min-h-[52px] px-6 rounded-xl bg-white/20 text-white font-bold text-lg whitespace-nowrap active:scale-95"
                            >
                                Mode: {isNight ? 'Malam → Pagi' : 'Siang → Sore'}
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-3 justify-center pt-1">
                            <button
                                onClick={() => navigate('guide')}
                                className="min-h-[48px] px-5 rounded-xl bg-white/15 text-lg font-bold active:scale-95"
                            >
                                Panduan
                            </button>
                            <button
                                onClick={() => navigate('objectives')}
                                className="min-h-[48px] px-5 rounded-xl bg-white/15 text-lg font-bold active:scale-95"
                            >
                                Tujuan Pembelajaran
                            </button>
                            <button
                                onClick={() => navigate('credits')}
                                className="min-h-[48px] px-5 rounded-xl bg-white/15 text-lg font-bold active:scale-95"
                            >
                                Referensi &amp; Kredit
                            </button>
                        </div>
                    </div>
                )}

                {/* PETA PULAU JAWA */}
                {screen === 'map' && (
                    <>
                        <div className="flex items-center justify-between gap-3 bg-black/35 px-4 py-1.5 rounded-xl shrink-0">
                            <div className="flex items-center gap-4 min-w-0 flex-1">
                                <div className="shrink-0">
                                    <HeartBar hp={hp} maxHp={maxHp} />
                                </div>
                                <span className="font-extrabold text-lg truncate">
                                    Poin: {score} | Eval: {evalScore}
                                </span>
                            </div>
                            <div className="flex gap-2 shrink-0">
                                <button
                                    onClick={toggleMute}
                                    aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
                                    className="min-h-[48px] min-w-[48px] px-3 rounded-lg bg-white/15 flex items-center justify-center active:scale-95"
                                >
                                    {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                                </button>
                                <button
                                    onClick={toggleTimeMode}
                                    className="min-h-[48px] px-4 rounded-lg bg-indigo-500/80 text-lg font-bold whitespace-nowrap active:scale-95"
                                >
                                    {isNight ? 'Malam → Pagi' : 'Siang → Sore'}
                                </button>
                                <button
                                    onClick={() => navigate('cover')}
                                    className="min-h-[48px] px-4 rounded-lg bg-white/20 text-lg font-bold whitespace-nowrap active:scale-95"
                                >
                                    Cover
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 min-h-0">
                            <MapCanvas
                                unlockedLevels={unlockedLevels}
                                completedLevels={completedLevels}
                                lastMapLevelId={lastMapLevelId}
                                pendingUnlock={pendingUnlock}
                                onUnlockAnimDone={clearPendingUnlock}
                                timeMode={timeMode}
                                heroGender={heroGender}
                                onSelectLevel={handleOpenLevel}
                            />
                        </div>

                        <p className="text-center text-lg text-white/85 shrink-0 truncate font-semibold">
                            Gunakan WASD/Panah, analog, atau ketuk wilayah terbuka untuk masuk. Progres:{' '}
                            {completedLevels.length}/{LEVELS.length} wilayah.
                        </p>
                    </>
                )}

                {/* HALAMAN LEVEL: 5 LANGKAH RINGKAS */}
                {screen === 'level' && (
                    <>
                        {/* Header Bar Wilayah + Indikator Langkah */}
                        <div className="flex items-center justify-between gap-3 bg-black/40 px-4 py-1.5 rounded-xl shrink-0">
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                                <div className="shrink-0">
                                    <HeartBar hp={hp} maxHp={maxHp} />
                                </div>
                                <span className="font-extrabold text-lg truncate">
                                    {activeLevel.region} — {activeLevel.title} |{' '}
                                    {activeLevel.isBoss ? `Eval: ${evalScore}` : `Poin: ${score}`}
                                </span>
                            </div>

                            <div className="flex items-center gap-2.5 shrink-0">
                                <span className="px-3.5 py-1.5 rounded-lg bg-amber-400/20 border border-amber-300/50 text-amber-200 font-extrabold text-lg whitespace-nowrap">
                                    Langkah {currentPhaseIdx + 1} dari {phaseList.length}: {currentPhaseMeta.label}
                                </span>
                                <button
                                    onClick={toggleMute}
                                    aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
                                    className="min-h-[48px] min-w-[48px] px-3 rounded-lg bg-white/15 flex items-center justify-center active:scale-95"
                                >
                                    {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                                </button>
                                <button
                                    onClick={() => navigate('map')}
                                    className="min-h-[48px] px-4 rounded-lg bg-white/20 text-lg font-bold whitespace-nowrap active:scale-95"
                                >
                                    Peta
                                </button>
                            </div>
                        </div>

                        {/* LANGKAH 1: CERITA & DUGAAN */}
                        {phase === 'story' && currentDialog && (
                            <div className="relative flex-1 min-h-0 rounded-2xl border border-white/20 overflow-hidden flex flex-col justify-end shadow-2xl">
                                <img
                                    src={`${BASE}maps/java-map.webp`}
                                    alt=""
                                    draggable={false}
                                    className={`pointer-events-none absolute inset-0 w-full h-full object-cover scale-105 select-none ${
                                        isNight ? 'brightness-[0.5] saturate-[0.9]' : 'brightness-[0.8] saturate-105'
                                    }`}
                                />
                                <div
                                    className={`pointer-events-none absolute inset-0 backdrop-blur-md ${
                                        isNight ? 'bg-slate-950/50' : 'bg-sky-950/30'
                                    }`}
                                />

                                {/* Tokoh + Ilustrasi Kotak Kado pada baris akhir Wilayah 1 */}
                                <div className="pointer-events-none absolute inset-x-0 top-2 bottom-[250px] z-10 flex items-end justify-center gap-6">
                                    <DialogCharacter
                                        role={currentDialog.role}
                                        speaker={currentDialog.speaker}
                                        characterId={
                                            currentDialog.role === 'fairy'
                                                ? 'fairy'
                                                : currentDialog.role === 'monster' || currentDialog.role === 'boss'
                                                    ? `monster_${activeLevel.id}`
                                                    : heroGender
                                        }
                                        animated={currentDialog.role === 'fairy' || currentDialog.role === 'hero'}
                                        isTalking={isTyping}
                                        className="h-[92%] max-h-[340px] w-auto animate-breathe drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                                    />
                                    {activeLevel.id === 1 && showGuessInStory && <GiftBoxBadge />}
                                </div>

                                {/* Kotak Dialog Ringkas + Tombol Dugaan di Baris Akhir */}
                                <div className="relative z-20 w-full max-w-[1060px] mx-auto px-4 pb-4">
                                    <div className="bg-slate-950/82 backdrop-blur-xl border border-white/25 rounded-2xl p-4 space-y-3 shadow-2xl">
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-3 min-w-0">
                                                <span
                                                    className={`px-3.5 py-1 rounded-full text-base font-extrabold shrink-0 ${roleMeta.badge}`}
                                                >
                                                    {roleMeta.label}
                                                </span>
                                                <span className="font-extrabold text-amber-300 text-xl truncate">
                                                    {currentDialog.speaker}
                                                </span>
                                            </div>
                                            <span className="text-lg font-bold text-white/70 shrink-0">
                                                {dialogIndex + 1} / {activeStories.length}
                                            </span>
                                        </div>

                                        <p
                                            className={`text-xl text-white/95 leading-snug min-h-[2.8rem] ${
                                                currentDialog.role === 'narrator' ? 'italic text-sky-100' : ''
                                            }`}
                                        >
                                            {displayedText}
                                        </p>

                                        {/* Tombol Pilihan Pendapat (jika baris cerita punya choices) */}
                                        {currentDialog.choices && !selectedChoice && !isTyping && (
                                            <div className="flex flex-wrap gap-3">
                                                {currentDialog.choices.map((choice) => (
                                                    <button
                                                        key={choice.label}
                                                        type="button"
                                                        onClick={() => {
                                                            setSelectedChoice(choice)
                                                            playSound('click', muted)
                                                        }}
                                                        className="min-h-[48px] px-6 rounded-xl bg-cyan-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                                    >
                                                        {choice.label}
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {/* Tombol Dugaan di Baris Akhir Cerita */}
                                        {showGuessInStory && !isTyping && (
                                            <div className="space-y-2 pt-0.5">
                                                <div className="flex flex-wrap items-center gap-2.5">
                                                    {activeMaterial.guessPrompt.options.map((opt) => {
                                                        const picked = currentGuess === opt
                                                        return (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                onClick={() => {
                                                                    saveGuess(activeLevel.id, opt)
                                                                    playSound('click', muted)
                                                                }}
                                                                className={`min-h-[48px] px-5 rounded-xl border-2 text-lg font-extrabold active:scale-95 ${
                                                                    picked
                                                                        ? 'bg-amber-400 text-slate-950 border-white'
                                                                        : 'bg-white/10 text-white border-white/25'
                                                                }`}
                                                            >
                                                                {opt}
                                                            </button>
                                                        )
                                                    })}
                                                    <input
                                                        type="text"
                                                        value={currentGuess}
                                                        onChange={(e) => saveGuess(activeLevel.id, e.target.value)}
                                                        placeholder={activeMaterial.guessPrompt.placeholder}
                                                        className="flex-1 min-w-[200px] min-h-[48px] px-4 rounded-xl bg-white/10 border-2 border-white/25 text-white text-lg font-semibold focus:outline-none focus:border-amber-400"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex items-center justify-end gap-2.5 pt-0.5">
                                            {!isLastStoryLine && (
                                                <button
                                                    type="button"
                                                    onClick={handleSkipStory}
                                                    className="min-h-[48px] px-5 rounded-xl bg-white/15 text-lg font-bold active:scale-95"
                                                >
                                                    {activeLevel.isBoss ? 'Lewati' : 'Langsung ke Dugaan'}
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                disabled={needsChoiceFirst || needsGuessFirst}
                                                onClick={handleNextDialog}
                                                className={`min-h-[48px] px-6 rounded-xl text-lg font-extrabold active:scale-95 ${
                                                    needsChoiceFirst || needsGuessFirst
                                                        ? 'bg-white/15 text-white/40 cursor-not-allowed'
                                                        : 'bg-amber-400 text-slate-950'
                                                }`}
                                            >
                                                {isTyping
                                                    ? 'Tampilkan Semua'
                                                    : needsChoiceFirst
                                                        ? 'Pilih Pendapat Dulu'
                                                        : needsGuessFirst
                                                            ? 'Pilih Dugaanmu Dulu'
                                                            : !isLastStoryLine
                                                                ? 'Lanjut'
                                                                : activeLevel.isBoss
                                                                    ? 'Mulai Evaluasi'
                                                                    : 'Amati Model →'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* LANGKAH 2: AMATI MODEL */}
                        {phase === 'explore' && (
                            activeLevel.id === 1 ? (
                                <CubeExplorePanel
                                    material={activeMaterial}
                                    color={activeLevel.color}
                                    muted={muted}
                                />
                            ) : (
                                <div className="flex-1 min-h-0 flex flex-row gap-4">
                                    <div className="w-3/5 h-full rounded-2xl bg-slate-950/60 border border-white/20 overflow-hidden">
                                        <ShapeViewer3D shape={activeLevel.shape} color={activeLevel.color} />
                                    </div>
                                    <div className="w-2/5 h-full rounded-2xl bg-slate-950/60 border border-white/20 p-5 flex flex-col justify-center gap-3">
                                        <h3 className="text-2xl font-extrabold text-amber-300">
                                            Amati {activeMaterial.name}
                                        </h3>
                                        <p className="text-xl text-white/90 leading-snug">
                                            Putar model 3D untuk mengamati sisi, rusuk, dan titik sudutnya.
                                        </p>
                                    </div>
                                </div>
                            )
                        )}

                        {/* LANGKAH 3: TEMUKAN RUMUS (+ KARTU RANGKUMAN BERGAMBAR DI AKHIR) */}
                        {phase === 'discover' && (
                            activeLevel.id === 1 ? (
                                <CubeDiscoverPanel
                                    material={activeMaterial}
                                    currentGuess={currentGuess}
                                    alreadyDone={isLevelDiscovered}
                                    muted={muted}
                                    onAllComplete={() => markDiscovered(1)}
                                />
                            ) : (
                                <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/60 border border-white/20 p-6 flex flex-col items-center justify-center text-center gap-3">
                                    <h3 className="text-2xl font-extrabold text-amber-300">
                                        Temukan Rumus {activeMaterial.name}
                                    </h3>
                                    <p className="text-xl text-white/85 max-w-2xl">
                                        Aktivitas penemuan khusus {activeMaterial.name} akan ditambahkan pada tahap berikutnya.
                                    </p>
                                </div>
                            )
                        )}

                        {/* LANGKAH 4: TANTANGAN (+ TOMBOL OPSIONAL "BUTUH CONTOH?") */}
                        {phase === 'quiz' && (
                            <div className="flex-1 min-h-0 flex flex-row gap-4">
                                <div className="w-1/3 h-full shrink-0 flex flex-col gap-3">
                                    <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/60 overflow-hidden border border-white/20 flex flex-col">
                                        <div className="flex-1 min-h-0">
                                            <ShapeViewer3D shape={activeLevel.shape} color={activeLevel.color} />
                                        </div>
                                        <div className="p-2 text-center text-base font-bold text-white/80 bg-black/35">
                                            Putar model untuk membantu
                                        </div>
                                    </div>

                                    {!activeLevel.isBoss && activeExample && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowExampleModal(true)
                                                setShowExampleSteps(false)
                                                playSound('click', muted)
                                            }}
                                            className="min-h-[52px] px-4 rounded-xl bg-sky-400/20 border-2 border-sky-300/60 text-sky-100 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 shrink-0"
                                        >
                                            <HelpCircle className="w-5 h-5" />
                                            <span>Butuh Contoh?</span>
                                        </button>
                                    )}
                                </div>

                                <div className="w-2/3 flex-1 min-h-0">
                                    <MultiQuestionBoard
                                        questions={activeQuestions}
                                        isBoss={activeLevel.isBoss}
                                        muted={muted}
                                        onCheckResult={handleCheckQuiz}
                                        onContinue={() => goToPhase('reflect')}
                                        continueLabel="Lanjut ke Refleksi"
                                    />
                                </div>
                            </div>
                        )}

                        {/* LANGKAH 5: REFLEKSI */}
                        {phase === 'reflect' && (
                            <div className="flex-1 min-h-0 rounded-2xl bg-slate-950/65 border border-white/20 p-6 flex flex-col justify-between gap-4">
                                <div className="space-y-4">
                                    <h2 className="text-3xl font-extrabold text-emerald-300">
                                        Ceritakan dengan Kalimatmu Sendiri
                                    </h2>
                                    <p className="text-xl text-white/95 leading-snug">
                                        {activeMaterial.reflectPrompt}
                                    </p>
                                    <textarea
                                        rows={6}
                                        value={currentReflection}
                                        onChange={(e) => saveReflection(activeLevel.id, e.target.value)}
                                        placeholder="Tulis penjelasanmu di sini (tidak dinilai otomatis)..."
                                        className="w-full rounded-2xl bg-white/10 border-2 border-white/25 p-4 text-xl text-white font-semibold focus:outline-none focus:border-emerald-400 resize-none"
                                    />
                                </div>
                            </div>
                        )}

                        {/* FOOTER NAVIGASI (Ajakan diskusi HANYA tampil di discover & reflect) */}
                        {phase !== 'story' && phase !== 'quiz' && (
                            <div className="flex items-center justify-between gap-4 bg-black/40 px-4 py-2 rounded-xl shrink-0">
                                <button
                                    type="button"
                                    onClick={handlePrevPhase}
                                    className="min-h-[48px] px-5 rounded-xl bg-white/20 text-white font-extrabold text-lg flex items-center gap-1.5 active:scale-95 shrink-0"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                    Kembali
                                </button>

                                {showDiscussion ? (
                                    <span className="inline-flex items-center gap-2 text-lg font-semibold text-amber-200 truncate">
                                        <MessageCircle className="w-5 h-5 shrink-0" />
                                        {currentDiscussion}
                                    </span>
                                ) : (
                                    <span />
                                )}

                                <button
                                    type="button"
                                    disabled={!canGoNext}
                                    onClick={handleNextPhase}
                                    className={`min-h-[48px] px-6 rounded-xl font-extrabold text-lg flex items-center gap-1.5 active:scale-95 shrink-0 ${
                                        canGoNext
                                            ? 'bg-amber-400 text-slate-950'
                                            : 'bg-white/15 text-white/40 cursor-not-allowed'
                                    }`}
                                >
                                    <span>
                                        {phase === 'reflect'
                                            ? activeLevel.isBoss
                                                ? 'Lihat Hasil Akhir'
                                                : 'Selesaikan Wilayah'
                                            : 'Lanjut'}
                                    </span>
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </>
                )}

                {/* HASIL AKHIR EVALUASI */}
                {screen === 'result' && (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-5 bg-black/30 rounded-2xl border border-white/15 p-6">
                        <h2 className="text-4xl font-extrabold text-emerald-300">
                            Pulau Jawa Berhasil Diselamatkan!
                        </h2>
                        <p className="text-xl text-white/90 max-w-2xl">
                            Kamu telah menaklukkan seluruh wilayah dan menuntaskan Evaluasi Raja Geometri di DI Yogyakarta.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <div className="bg-black/45 border border-white/15 rounded-xl px-6 py-4">
                                <div className="text-lg text-white/75">Poin Latihan</div>
                                <div className="text-3xl font-extrabold text-amber-300">{score}</div>
                            </div>
                            <div className="bg-black/45 border border-white/15 rounded-xl px-6 py-4">
                                <div className="text-lg text-white/75">Skor Evaluasi</div>
                                <div className="text-3xl font-extrabold text-emerald-300">{evalScore}</div>
                            </div>
                            <div className="bg-black/45 border border-white/15 rounded-xl px-6 py-4">
                                <div className="text-lg text-white/75">Sisa Nyawa</div>
                                <div className="text-3xl font-extrabold text-rose-300">
                                    {Number(hp).toFixed(2).replace(/\.00$/, '')}/{maxHp}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap justify-center gap-3 pt-1">
                            <button
                                onClick={() => navigate('map')}
                                className="min-h-[52px] px-6 rounded-xl bg-white/20 text-white font-bold text-lg active:scale-95"
                            >
                                Kembali ke Peta
                            </button>
                            <button
                                onClick={resetGame}
                                className="min-h-[52px] px-7 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                            >
                                Mulai Lagi
                            </button>
                        </div>
                    </div>
                )}

                {/* HALAMAN WAJIB RUANG MURID */}
                {screen === 'guide' && <GuideScreen onBack={() => navigate('cover')} />}
                {screen === 'objectives' && <ObjectivesScreen onBack={() => navigate('cover')} />}
                {screen === 'credits' && <CreditsScreen onBack={() => navigate('cover')} />}

                {/* GAME OVER */}
                {screen === 'gameover' && (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-5 px-4">
                        <h2 className="text-4xl font-extrabold text-rose-300">GAME OVER</h2>
                        <p className="text-xl text-white/90">
                            Nyawa habis. Skor akhir latihan: {score}
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {checkpoint && (
                                <button
                                    onClick={handleRespawnCheckpoint}
                                    className="min-h-[52px] px-6 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg active:scale-95"
                                >
                                    Ulang dari Checkpoint ({LEVELS.find((l) => l.id === checkpoint.levelId)?.title})
                                </button>
                            )}
                            <button
                                onClick={resetGame}
                                className="min-h-[52px] px-6 rounded-xl bg-white/20 text-white font-bold text-lg active:scale-95"
                            >
                                Mulai Lagi
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* MODAL OPSIONAL "BUTUH CONTOH?" DI TAHAP TANTANGAN */}
            {showExampleModal && activeExample && (
                <div className="absolute inset-0 z-40 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-6">
                    <div className="w-full max-w-3xl rounded-2xl bg-slate-900 border-2 border-sky-300/50 p-6 space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="text-2xl font-extrabold text-sky-300">
                                Contoh Soal {activeMaterial.name}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowExampleModal(false)}
                                aria-label="Tutup contoh soal"
                                className="min-h-[48px] min-w-[48px] rounded-xl bg-white/15 flex items-center justify-center active:scale-95"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <p className="text-xl text-white/95 leading-snug">
                            {activeExample.story}
                        </p>
                        <p className="text-2xl font-extrabold text-amber-300">
                            {activeExample.question}
                        </p>

                        {!showExampleSteps ? (
                            <button
                                type="button"
                                onClick={() => {
                                    setShowExampleSteps(true)
                                    playSound('click', muted)
                                }}
                                className="w-full min-h-[52px] rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xl active:scale-95"
                            >
                                Lihat Langkah Pembahasan
                            </button>
                        ) : (
                            <div className="space-y-2.5">
                                {activeExample.steps.map((step, idx) => (
                                    <div
                                        key={idx}
                                        className="rounded-xl bg-white/10 px-4 py-2.5 text-lg font-semibold text-white"
                                    >
                                        {idx + 1}. {step}
                                    </div>
                                ))}
                                <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/50 px-4 py-3 text-lg font-bold text-emerald-100">
                                    Kesimpulan: {activeExample.conclusion}
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setShowExampleModal(false)}
                                className="min-h-[48px] px-6 rounded-xl bg-white/20 text-white font-extrabold text-lg active:scale-95"
                            >
                                Tutup &amp; Kembali ke Soal
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {checkpointToast && (
                <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-40 px-5 py-2 rounded-full bg-emerald-500/95 text-slate-950 text-lg font-extrabold shadow-lg">
                    ✓ {checkpointToast}
                </div>
            )}
            <CloudTransition stage={cloudStage} label={cloudLabel} />
        </StageFrame>
    )
}