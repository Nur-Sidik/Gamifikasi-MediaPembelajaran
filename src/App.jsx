import { useEffect, useRef, useState } from 'react'
import {
    Volume2,
    VolumeX,
    MessageCircle,
    ChevronLeft,
    ChevronRight,
    BookOpen,
    X,
    Award,
    Trophy,
    Copy,
    Check,
} from 'lucide-react'
import { useGame } from './context/GameContext'
import StageFrame from './components/layout/StageFrame'
import MapCanvas from './game/MapCanvas'
import ShapeViewer3D from './game/ShapeViewer3D'
import MultiQuestionBoard from './components/quiz/MultiQuestionBoard'
import MateriPanel from './components/learn/MateriPanel'
import GuideScreen from './pages/GuideScreen'
import ObjectivesScreen from './pages/ObjectivesScreen'
import CreditsScreen from './pages/CreditsScreen'
import BadgesScreen from './pages/BadgesScreen'
import LeaderboardScreen from './pages/LeaderboardScreen'
import DeveloperScreen from './pages/DeveloperScreen'
import HeartBar from './components/ui/HeartBar'
import DialogCharacter from './components/ui/DialogCharacter'
import CloudTransition from './components/ui/CloudTransition'
import { enterFullscreenLandscape } from './utils/fullscreen'
import { playSound } from './utils/sound'
import { createScoreCode } from './utils/scoreCode'
import { LEVELS } from './data/levels'
import { BADGES, getBadgeById } from './data/badges'
import { LEVEL_STORIES } from './data/story'
import { LEVEL_QUESTIONS } from './data/questions'
import {
    STANDARD_PHASES,
    BOSS_PHASES,
    LEVEL_MATERIALS,
} from './data/materials'

const BASE = import.meta.env.BASE_URL

// Kekuatan blur latar halaman menu (makin besar makin buram)
const MENU_BLUR_PX = 4
const MENU_SCREENS = ['guide', 'objectives', 'credits', 'developer', 'badges', 'leaderboard']

const ROLE_STYLES = {
    narrator: { label: 'Cerita', badge: 'bg-slate-600 text-white' },
    hero: { label: 'Petualang', badge: 'bg-sky-400 text-slate-950' },
    princess: { label: 'Putri', badge: 'bg-pink-500 text-white' },
    fairy: { label: 'Peri', badge: 'bg-cyan-400 text-slate-950' },
    villager: { label: 'Warga', badge: 'bg-emerald-400 text-slate-950' },
    monster: { label: 'Penjaga', badge: 'bg-amber-500 text-slate-950' },
    boss: { label: 'Boss Akhir', badge: 'bg-rose-600 text-white' },
}

export default function App() {
    const {
        screen,
        currentLevelId,
        lastMapLevelId,
        pendingUnlock,
        playerName,
        score,
        evalScore,
        hp,
        maxHp,
        unlockedLevels,
        completedLevels,
        discoveredLevels,
        scoredQuestions,
        badges,
        guesses,
        reflections,
        materiProgress,
        leaderboard,
        timeMode,
        heroGender,
        muted,
        checkpoint,
        setPlayerName,
        navigate,
        addScore,
        addEvalScore,
        saveGuess,
        saveReflection,
        saveMateriProgress,
        markDiscovered,
        recordQuestionTiers,
        awardBadge,
        damageHp,
        healHp,
        completeLevel,
        clearPendingUnlock,
        importScoreCode,
        clearLeaderboard,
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

    const [showMateriModal, setShowMateriModal] = useState(false)

    const [cloudStage, setCloudStage] = useState('idle')
    const [cloudLabel, setCloudLabel] = useState('')
    const [checkpointToast, setCheckpointToast] = useState('')
    const [badgeToast, setBadgeToast] = useState(null)
    const [copiedCode, setCopiedCode] = useState(false)

    const badgeRef = useRef(badges)
    useEffect(() => {
        badgeRef.current = badges
    }, [badges])

    const badgeTimerRef = useRef(null)

    const triggerBadge = (badgeId) => {
        if (!badgeId || badgeRef.current.includes(badgeId)) return
        badgeRef.current = [...badgeRef.current, badgeId]
        awardBadge(badgeId)

        const meta = getBadgeById(badgeId)
        if (!meta) return

        playSound('success', muted)
        setBadgeToast(meta)
        if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current)
        badgeTimerRef.current = setTimeout(() => {
            setBadgeToast(null)
        }, 2800)
    }

    const isNight = timeMode === 'night-to-morning'
    const activeLevel = LEVELS.find((lvl) => lvl.id === currentLevelId) || LEVELS[0]
    const activeStories = LEVEL_STORIES[activeLevel.id] || []
    const activeQuestions = LEVEL_QUESTIONS[activeLevel.id] || []
    const activeMaterial = LEVEL_MATERIALS[activeLevel.id] || LEVEL_MATERIALS[1]
    const currentDialog = activeStories[dialogIndex] || activeStories[0]

    const phaseList = activeLevel.isBoss ? BOSS_PHASES : STANDARD_PHASES
    const currentPhaseIdx = Math.max(0, phaseList.findIndex((p) => p.id === phase))
    const currentPhaseMeta = phaseList[currentPhaseIdx] || phaseList[0]

    const currentGuess = guesses[activeLevel.id] || ''
    const currentReflection = reflections[activeLevel.id] || ''
    const currentMateriState = materiProgress[activeLevel.id] || {}
    const isLevelDiscovered = discoveredLevels.includes(activeLevel.id)
    const isLastStoryLine = dialogIndex >= activeStories.length - 1

    const hasProgress =
        score !== 0 ||
        evalScore !== 0 ||
        completedLevels.length > 0 ||
        unlockedLevels.length > 1 ||
        discoveredLevels.length > 0 ||
        badges.length > 0 ||
        Object.keys(guesses).length > 0 ||
        Object.keys(reflections).length > 0 ||
        Object.keys(materiProgress).length > 0 ||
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

    const currentScoreCode = createScoreCode(
        playerName || 'PEMAIN',
        evalScore,
        score,
        badges.length
    )

    useEffect(() => {
        ;['java-map.webp', 'cloud1.webp', 'cloud2.webp', 'cover-day.webp', 'cover-night.webp'].forEach((file) => {
            const img = new Image()
            img.src = `${BASE}maps/${file}`
        })
    }, [])

    useEffect(() => {
        setSelectedChoice(null)
    }, [dialogIndex, currentLevelId, phase])

    useEffect(() => {
        setShowMateriModal(false)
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
            if (activeLevel.isBoss) {
                triggerBadge('java_savior')
                navigate('result')
            } else {
                triggerBadge(`region_${activeLevel.id}`)
                navigate('map')
            }
        }
    }

    const handleDiscoverComplete = (lvlId) => {
        markDiscovered(lvlId)
        triggerBadge('formula_finder')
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
        setCopiedCode(false)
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
        const afterStory = activeLevel.isBoss ? 'quiz' : 'materi'
        goToPhase(afterStory, true)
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
            const afterStory = activeLevel.isBoss ? 'quiz' : 'materi'
            goToPhase(afterStory, true)
        }
    }

    const handleRespawnCheckpoint = () => {
        const savedCp = respawnFromCheckpoint()
        if (savedCp) {
            setPhase(savedCp.phase || (activeLevel.isBoss ? 'quiz' : 'materi'))
        }
    }

    const handleCheckQuiz = ({
        wrongCount,
        earnedPoints,
        newlyScoredIds,
        recoveredAfterRetry,
    }) => {
        if (recoveredAfterRetry) {
            triggerBadge('never_give_up')
        }

        if (newlyScoredIds?.length) {
            recordQuestionTiers(newlyScoredIds)
        }

        if (earnedPoints > 0) {
            if (activeLevel.isBoss) {
                addEvalScore(earnedPoints)
            } else {
                addScore(earnedPoints)
            }
            healHp(newlyScoredIds.length * 0.05)
        }

        if (wrongCount > 0) damageHp(wrongCount * 0.5)
    }

    const handleCopyScoreCode = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(currentScoreCode).then(() => {
                setCopiedCode(true)
                setTimeout(() => setCopiedCode(false), 2000)
            }).catch(() => { })
        }
    }

    const roleMeta = currentDialog
        ? ROLE_STYLES[currentDialog.role] || { label: 'Tokoh', badge: 'bg-white/20 text-white' }
        : null

    const needsChoiceFirst = Boolean(currentDialog?.choices && !selectedChoice && !isTyping)

    return (
        <StageFrame className={`bg-gradient-to-br ${bgTheme} text-white transition-all duration-700`}>
            {/* Latar halaman menu: gambar cover + efek kaca buram */}
            {MENU_SCREENS.includes(screen) && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <img
                        src={`${BASE}maps/${isNight ? 'cover-night.webp' : 'cover-day.webp'}`}
                        alt=""
                        draggable={false}
                        className="absolute inset-0 w-full h-full object-cover scale-110 select-none"
                        style={{ filter: `blur(${MENU_BLUR_PX}px)` }}
                    />
                    <div className="absolute inset-0 bg-slate-950/35" />
                </div>
            )}

            <div className="relative w-full h-full flex flex-col p-3 gap-2.5">
                {/* COVER */}
                {screen === 'cover' && (
                    <div className="relative w-full h-full flex flex-col items-center justify-center text-center px-6 overflow-hidden rounded-2xl">
                        <img
                            src={`${BASE}maps/${isNight ? 'cover-night.webp' : 'cover-day.webp'}`}
                            alt=""
                            draggable={false}
                            className="pointer-events-none absolute inset-0 w-full h-full object-cover select-none transition-opacity duration-700"
                        />
                        <div
                            className={`pointer-events-none absolute inset-0 transition-colors duration-700 ${isNight ? 'bg-slate-950/35' : 'bg-slate-950/25'
                                }`}
                        />

                        <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
                            className="absolute top-3 right-3 z-20 min-h-[48px] min-w-[48px] px-4 rounded-xl bg-black/45 backdrop-blur-sm border border-white/20 text-white font-bold text-lg flex items-center gap-2 active:scale-95"
                        >
                            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                            <span>{muted ? 'Senyap' : 'Suara'}</span>
                        </button>

                        <div className="relative z-10 flex flex-col items-center space-y-3.5">
                            <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                                GEOVENTURE
                            </h1>
                            <p className="text-xl text-white/95 max-w-2xl leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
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
                                            className={`min-h-[48px] flex flex-col items-center px-5 py-2.5 rounded-2xl border-2 backdrop-blur-sm transition-all active:scale-95 ${active
                                                ? 'bg-slate-950/60 border-amber-400 shadow-lg scale-105'
                                                : 'bg-slate-950/40 border-white/25 opacity-85'
                                                }`}
                                        >
                                            <img
                                                src={`${BASE}characters/${opt.id}_idle.webp`}
                                                alt={opt.label}
                                                className="w-20 h-20 object-contain drop-shadow"
                                            />
                                            <span className="text-lg font-extrabold mt-1">{opt.label}</span>
                                        </button>
                                    )
                                })}
                            </div>

                            <div className="flex flex-col items-center gap-1.5">
                                <input
                                    type="text"
                                    maxLength={12}
                                    value={playerName}
                                    onChange={(e) => setPlayerName(e.target.value)}
                                    placeholder="Nama panggilan (maks. 12 huruf)"
                                    className="w-80 min-h-[48px] px-4 rounded-xl bg-slate-950/55 backdrop-blur-sm border-2 border-white/35 text-center text-white text-lg font-extrabold placeholder:text-white/60 focus:outline-none focus:border-amber-400"
                                />
                                <span className="text-sm font-semibold text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                                    Gunakan nama panggilan saja, tanpa spasi dan tanpa titik.
                                </span>
                            </div>

                            {hasProgress && (
                                <div className="px-5 py-1.5 rounded-xl bg-slate-950/60 backdrop-blur-sm border border-emerald-400/60 text-emerald-100 text-lg font-bold">
                                    {checkpointLevel
                                        ? `Checkpoint: ${checkpointLevel.region} — ${checkpointPhaseLabel} (Poin: ${score}, Lencana: ${badges.length}/${BADGES.length})`
                                        : `Progres: ${completedLevels.length}/${LEVELS.length} wilayah (Poin: ${score}, Lencana: ${badges.length}/${BADGES.length})`}
                                </div>
                            )}

                            <div className="flex flex-wrap gap-3 justify-center">
                                {hasProgress ? (
                                    <>
                                        <button
                                            onClick={handleContinueFromCover}
                                            className="min-h-[52px] px-7 rounded-xl bg-emerald-400 text-slate-900 font-extrabold text-xl shadow-lg active:scale-95"
                                        >
                                            {checkpoint ? 'Lanjutkan Checkpoint' : 'Lanjutkan'}
                                        </button>
                                        <button
                                            onClick={handleStartFresh}
                                            className="min-h-[52px] px-7 rounded-xl bg-amber-400 text-slate-900 font-extrabold text-xl shadow-lg active:scale-95"
                                        >
                                            Mulai Baru
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        onClick={handleStartFresh}
                                        className="min-h-[52px] px-8 rounded-xl bg-amber-400 text-slate-900 font-extrabold text-xl shadow-lg active:scale-95"
                                    >
                                        Mulai Petualangan
                                    </button>
                                )}
                                <button
                                    onClick={toggleTimeMode}
                                    className="min-h-[52px] px-5 rounded-xl bg-slate-950/55 backdrop-blur-sm border border-white/25 text-white font-bold text-lg whitespace-nowrap active:scale-95"
                                >
                                    Mode: {isNight ? 'Malam → Pagi' : 'Siang → Sore'}
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-2.5 justify-center pt-0.5">
                                <button
                                    onClick={() => navigate('badges')}
                                    className="min-h-[48px] px-4 rounded-xl bg-slate-950/55 backdrop-blur-sm border border-amber-300/50 text-amber-100 text-lg font-bold flex items-center gap-2 active:scale-95"
                                >
                                    <Award className="w-5 h-5" />
                                    <span>Koleksi Lencana ({badges.length}/{BADGES.length})</span>
                                </button>
                                <button
                                    onClick={() => navigate('leaderboard')}
                                    className="min-h-[48px] px-4 rounded-xl bg-slate-950/55 backdrop-blur-sm border border-emerald-300/50 text-emerald-100 text-lg font-bold flex items-center gap-2 active:scale-95"
                                >
                                    <Trophy className="w-5 h-5" />
                                    <span>Papan Peringkat</span>
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-2.5 justify-center">
                                <button
                                    onClick={() => navigate('guide')}
                                    className="min-h-[48px] px-4 rounded-xl bg-slate-950/55 backdrop-blur-sm border border-white/20 text-lg font-bold active:scale-95"
                                >
                                    Panduan
                                </button>
                                <button
                                    onClick={() => navigate('objectives')}
                                    className="min-h-[48px] px-4 rounded-xl bg-slate-950/55 backdrop-blur-sm border border-white/20 text-lg font-bold active:scale-95"
                                >
                                    Tujuan
                                </button>
                                <button
                                    onClick={() => navigate('credits')}
                                    className="min-h-[48px] px-4 rounded-xl bg-slate-950/55 backdrop-blur-sm border border-white/20 text-lg font-bold active:scale-95"
                                >
                                    Kredit
                                </button>
                                <button
                                    onClick={() => navigate('developer')}
                                    className="min-h-[48px] px-4 rounded-xl bg-slate-950/55 backdrop-blur-sm border border-white/20 text-lg font-bold active:scale-95"
                                >
                                    Pengembang
                                </button>
                            </div>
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
                                    {playerName ? `${playerName} | ` : ''}Poin: {score} | Eval: {evalScore}
                                </span>
                            </div>
                            <div className="flex gap-2 shrink-0">
                                <button
                                    onClick={() => navigate('badges')}
                                    className="min-h-[48px] px-3.5 rounded-lg bg-amber-400/25 border border-amber-300/50 text-amber-100 text-lg font-extrabold flex items-center gap-1.5 whitespace-nowrap active:scale-95"
                                >
                                    <Award className="w-5 h-5" />
                                    <span>Lencana {badges.length}/{BADGES.length}</span>
                                </button>
                                <button
                                    onClick={toggleMute}
                                    aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
                                    className="min-h-[48px] min-w-[48px] px-3 rounded-lg bg-white/15 flex items-center justify-center active:scale-95"
                                >
                                    {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                                </button>
                                <button
                                    onClick={toggleTimeMode}
                                    className="min-h-[48px] px-3.5 rounded-lg bg-indigo-500/80 text-lg font-bold whitespace-nowrap active:scale-95"
                                >
                                    {isNight ? 'Malam → Pagi' : 'Siang → Sore'}
                                </button>
                                <button
                                    onClick={() => navigate('cover')}
                                    className="min-h-[48px] px-3.5 rounded-lg bg-white/20 text-lg font-bold whitespace-nowrap active:scale-95"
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

                {/* HALAMAN LEVEL: story -> materi -> quiz -> reflect */}
                {screen === 'level' && (
                    <>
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
                                    Tahap {currentPhaseIdx + 1}/{phaseList.length}: {currentPhaseMeta.label}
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

                        {/* TAHAP 1: CERITA */}
                        {phase === 'story' && currentDialog && (
                            <div className="relative flex-1 min-h-0 rounded-2xl border border-white/20 overflow-hidden flex flex-col justify-end shadow-2xl">
                                <img
                                    src={`${BASE}maps/java-map.webp`}
                                    alt=""
                                    draggable={false}
                                    className={`pointer-events-none absolute inset-0 w-full h-full object-cover scale-105 select-none ${isNight ? 'brightness-[0.5] saturate-[0.9]' : 'brightness-[0.8] saturate-105'
                                        }`}
                                />
                                <div
                                    className={`pointer-events-none absolute inset-0 backdrop-blur-md ${isNight ? 'bg-slate-950/50' : 'bg-sky-950/30'
                                        }`}
                                />

                                <div className="pointer-events-none absolute inset-x-0 top-2 bottom-[230px] z-10 flex items-end justify-center">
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
                                        className="h-[92%] max-h-[360px] w-auto animate-breathe drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                                    />
                                </div>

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
                                            className={`text-xl text-white/95 leading-snug min-h-[2.8rem] ${currentDialog.role === 'narrator' ? 'italic text-sky-100' : ''
                                                }`}
                                        >
                                            {displayedText}
                                        </p>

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

                                        <div className="flex items-center justify-end gap-2.5 pt-0.5">
                                            {!isLastStoryLine && (
                                                <button
                                                    type="button"
                                                    onClick={handleSkipStory}
                                                    className="min-h-[48px] px-5 rounded-xl bg-white/15 text-lg font-bold active:scale-95"
                                                >
                                                    {activeLevel.isBoss ? 'Lewati' : 'Lewati ke Materi'}
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                disabled={needsChoiceFirst}
                                                onClick={handleNextDialog}
                                                className={`min-h-[48px] px-6 rounded-xl text-lg font-extrabold active:scale-95 ${needsChoiceFirst
                                                    ? 'bg-white/15 text-white/40 cursor-not-allowed'
                                                    : 'bg-amber-400 text-slate-950'
                                                    }`}
                                            >
                                                {isTyping
                                                    ? 'Tampilkan Semua'
                                                    : needsChoiceFirst
                                                        ? 'Pilih Pendapat Dulu'
                                                        : !isLastStoryLine
                                                            ? 'Lanjut'
                                                            : activeLevel.isBoss
                                                                ? 'Mulai Evaluasi'
                                                                : 'Masuk Materi →'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAHAP 2: MATERI 7 LANGKAH (WILAYAH 1-5) */}
                        {phase === 'materi' && activeMaterial.materi && (
                            <MateriPanel
                                levelId={activeLevel.id}
                                material={activeMaterial}
                                color={activeLevel.color}
                                currentGuess={currentGuess}
                                onSaveGuess={(val) => saveGuess(activeLevel.id, val)}
                                alreadyDiscovered={isLevelDiscovered}
                                onDiscoverComplete={() => handleDiscoverComplete(activeLevel.id)}
                                savedState={currentMateriState}
                                onUpdateState={(patch) => saveMateriProgress(activeLevel.id, patch)}
                                onStartQuiz={() => goToPhase('quiz')}
                                onBackToStory={() => {
                                    setDialogIndex(Math.max(0, activeStories.length - 1))
                                    goToPhase('story')
                                }}
                                muted={muted}
                            />
                        )}

                        {/* TAHAP 3: TANTANGAN (+ TOMBOL "LIHAT MATERI") */}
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

                                    {!activeLevel.isBoss && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowMateriModal(true)
                                                playSound('click', muted)
                                            }}
                                            className="min-h-[52px] px-4 rounded-xl bg-sky-400/20 border-2 border-sky-300/60 text-sky-100 font-extrabold text-lg flex items-center justify-center gap-2 active:scale-95 shrink-0"
                                        >
                                            <BookOpen className="w-5 h-5" />
                                            <span>Lihat Materi</span>
                                        </button>
                                    )}
                                </div>

                                <div className="w-2/3 flex-1 min-h-0">
                                    <MultiQuestionBoard
                                        questions={activeQuestions}
                                        scoredMap={scoredQuestions}
                                        isBoss={activeLevel.isBoss}
                                        muted={muted}
                                        onCheckResult={handleCheckQuiz}
                                        onContinue={() => goToPhase('reflect')}
                                        continueLabel="Lanjut ke Refleksi"
                                    />
                                </div>
                            </div>
                        )}

                        {/* TAHAP 4: REFLEKSI */}
                        {phase === 'reflect' && (
                            <>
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

                                <div className="flex items-center justify-between gap-4 bg-black/40 px-4 py-2 rounded-xl shrink-0">
                                    <button
                                        type="button"
                                        onClick={handlePrevPhase}
                                        className="min-h-[48px] px-5 rounded-xl bg-white/20 text-white font-extrabold text-lg flex items-center gap-1.5 active:scale-95 shrink-0"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                        <span>Kembali</span>
                                    </button>

                                    <span className="inline-flex items-center gap-2 text-lg font-semibold text-amber-200 truncate">
                                        <MessageCircle className="w-5 h-5 shrink-0" />
                                        <span>{activeMaterial.discussions?.reflect || 'Diskusikan dengan temanmu!'}</span>
                                    </span>

                                    <button
                                        type="button"
                                        onClick={handleNextPhase}
                                        className="min-h-[48px] px-6 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg flex items-center gap-1.5 active:scale-95 shrink-0"
                                    >
                                        <span>
                                            {activeLevel.isBoss ? 'Lihat Hasil Akhir' : 'Selesaikan Wilayah'}
                                        </span>
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </>
                        )}
                    </>
                )}

                {/* HASIL AKHIR EVALUASI + KODE SKOR + LENCANA */}
                {screen === 'result' && (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-4 bg-black/30 rounded-2xl border border-white/15 p-6 overflow-y-auto">
                        <h2 className="text-4xl font-extrabold text-emerald-300">
                            Pulau Jawa Berhasil Diselamatkan!
                        </h2>

                        <div className="flex flex-wrap justify-center gap-3">
                            <div className="bg-black/45 border border-white/15 rounded-xl px-5 py-3">
                                <div className="text-base text-white/75">Skor Evaluasi</div>
                                <div className="text-3xl font-extrabold text-emerald-300">{evalScore}</div>
                            </div>
                            <div className="bg-black/45 border border-white/15 rounded-xl px-5 py-3">
                                <div className="text-base text-white/75">Poin Latihan</div>
                                <div className="text-3xl font-extrabold text-amber-300">{score}</div>
                            </div>
                            <div className="bg-black/45 border border-white/15 rounded-xl px-5 py-3">
                                <div className="text-base text-white/75">Lencana</div>
                                <div className="text-3xl font-extrabold text-sky-300">
                                    {badges.length}/{BADGES.length}
                                </div>
                            </div>
                            <div className="bg-black/45 border border-white/15 rounded-xl px-5 py-3">
                                <div className="text-base text-white/75">Sisa Nyawa</div>
                                <div className="text-3xl font-extrabold text-rose-300">
                                    {Number(hp).toFixed(2).replace(/\.00$/, '')}/{maxHp}
                                </div>
                            </div>
                        </div>

                        <div className="w-full max-w-2xl rounded-2xl bg-slate-950/75 border-2 border-amber-300/60 p-4 space-y-2">
                            <p className="text-lg font-extrabold text-amber-200">
                                Kode Skor untuk Papan Peringkat Kelas:
                            </p>
                            <div className="flex items-center justify-center gap-3">
                                <code className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-2xl font-extrabold tracking-wider text-white select-all">
                                    {currentScoreCode}
                                </code>
                                <button
                                    type="button"
                                    onClick={handleCopyScoreCode}
                                    className="min-h-[48px] px-4 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg flex items-center gap-1.5 active:scale-95"
                                >
                                    {copiedCode ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                    <span>{copiedCode ? 'Disalin' : 'Salin'}</span>
                                </button>
                            </div>
                        </div>

                        <div className="w-full max-w-3xl flex flex-wrap justify-center gap-2.5">
                            {BADGES.filter((b) => badges.includes(b.id)).map((b) => (
                                <span
                                    key={b.id}
                                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-base font-extrabold ${b.color}`}
                                >
                                    <Award className="w-4 h-4" />
                                    <span>{b.name}</span>
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-1">
                            <button
                                onClick={() => navigate('leaderboard')}
                                className="min-h-[52px] px-6 rounded-xl bg-emerald-400 text-slate-950 font-extrabold text-lg flex items-center gap-2 active:scale-95"
                            >
                                <Trophy className="w-5 h-5" />
                                <span>Papan Peringkat</span>
                            </button>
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
                                Mulai Baru
                            </button>
                        </div>
                    </div>
                )}

                {/* HALAMAN MENU TAMBAHAN & RUANG MURID */}
                {screen === 'badges' && (
                    <BadgesScreen
                        earnedBadges={badges}
                        onBack={() => navigate(hasProgress && currentLevelId ? 'map' : 'cover')}
                    />
                )}
                {screen === 'leaderboard' && (
                    <LeaderboardScreen
                        entries={leaderboard}
                        onImportCode={importScoreCode}
                        onClearAll={clearLeaderboard}
                        onBack={() => navigate('cover')}
                    />
                )}
                {screen === 'guide' && <GuideScreen onBack={() => navigate('cover')} />}
                {screen === 'objectives' && <ObjectivesScreen onBack={() => navigate('cover')} />}
                {screen === 'credits' && <CreditsScreen onBack={() => navigate('cover')} />}
                {screen === 'developer' && <DeveloperScreen onBack={() => navigate('cover')} />}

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
                                Mulai Baru
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* MODAL "LIHAT MATERI" SAAT TANTANGAN */}
            {showMateriModal && (
                <div className="absolute inset-0 z-40 bg-slate-950/85 backdrop-blur-sm p-4 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between bg-slate-900 border border-white/20 px-4 py-2 rounded-xl shrink-0">
                        <span className="text-xl font-extrabold text-sky-300">
                            Materi {activeMaterial.name} (Tanpa Menghapus Jawaban Soal)
                        </span>
                        <button
                            type="button"
                            onClick={() => setShowMateriModal(false)}
                            aria-label="Tutup materi"
                            className="min-h-[48px] px-4 rounded-xl bg-white/20 text-white font-extrabold text-lg flex items-center gap-1.5 active:scale-95"
                        >
                            <X className="w-5 h-5" />
                            <span>Tutup</span>
                        </button>
                    </div>

                    <div className="flex-1 min-h-0 flex flex-col">
                        {activeMaterial.materi && (
                            <MateriPanel
                                levelId={activeLevel.id}
                                material={activeMaterial}
                                color={activeLevel.color}
                                currentGuess={currentGuess}
                                onSaveGuess={(val) => saveGuess(activeLevel.id, val)}
                                alreadyDiscovered={isLevelDiscovered}
                                onDiscoverComplete={() => handleDiscoverComplete(activeLevel.id)}
                                savedState={currentMateriState}
                                onUpdateState={(patch) => saveMateriProgress(activeLevel.id, patch)}
                                onStartQuiz={() => setShowMateriModal(false)}
                                onBackToStory={() => setShowMateriModal(false)}
                                muted={muted}
                                isModal
                            />
                        )}
                    </div>
                </div>
            )}

            {/* Notifikasi Lencana Baru */}
            {badgeToast && (
                <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl bg-slate-950/95 border-2 border-amber-400 text-white shadow-2xl flex items-center gap-3 animate-breathe">
                    <Award className="w-8 h-8 text-amber-300 shrink-0" />
                    <div>
                        <div className="text-sm font-extrabold uppercase tracking-wider text-amber-300">
                            Lencana Baru Diperoleh!
                        </div>
                        <div className="text-xl font-extrabold">{badgeToast.name}</div>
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