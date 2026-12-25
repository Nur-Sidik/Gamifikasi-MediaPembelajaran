import { useEffect, useState } from 'react'
import { useGame } from './context/GameContext'
import StageFrame from './components/layout/StageFrame'
import MapCanvas from './game/MapCanvas'
import ShapeViewer3D from './game/ShapeViewer3D'
import MultiQuestionBoard from './components/quiz/MultiQuestionBoard'
import GuideScreen from './pages/GuideScreen'
import ObjectivesScreen from './pages/ObjectivesScreen'
import CreditsScreen from './pages/CreditsScreen'
import HeartBar from './components/ui/HeartBar'
import DialogCharacter from './components/ui/DialogCharacter'
import CloudTransition from './components/ui/CloudTransition'
import { enterFullscreenLandscape } from './utils/fullscreen'
import { LEVELS } from './data/levels'
import { LEVEL_STORIES } from './data/story'
import { LEVEL_QUESTIONS } from './data/questions'

const BASE = import.meta.env.BASE_URL

const ROLE_STYLES = {
    hero: { label: 'Petualang', badge: 'bg-sky-400 text-slate-950' },
    princess: { label: 'Puteri', badge: 'bg-pink-500 text-white' },
    fairy: { label: 'Peri', badge: 'bg-cyan-400 text-slate-950' },
    monster: { label: 'Sub-Boss', badge: 'bg-amber-500 text-slate-950' },
    boss: { label: 'Boss Akhir', badge: 'bg-rose-600 text-white' },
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
        timeMode,
        heroGender,
        checkpoint,
        navigate,
        addScore,
        addEvalScore,
        damageHp,
        healHp,
        completeLevel,
        clearPendingUnlock,
        toggleTimeMode,
        setHeroGender,
        saveCheckpoint,
        respawnFromCheckpoint,
        startNewGame,
        resetGame,
    } = useGame()

    const [phase, setPhase] = useState('story')
    const [dialogIndex, setDialogIndex] = useState(0)
    const [displayedText, setDisplayedText] = useState('')
    const [isTyping, setIsTyping] = useState(false)

    // State transisi awan masuk dimensi & notifikasi Point Save
    const [cloudStage, setCloudStage] = useState('idle') // 'idle' | 'closing' | 'covered' | 'opening'
    const [cloudLabel, setCloudLabel] = useState('')
    const [checkpointToast, setCheckpointToast] = useState('')

    const isNight = timeMode === 'night-to-morning'
    const activeLevel = LEVELS.find((lvl) => lvl.id === currentLevelId) || LEVELS[0]
    const activeStories = LEVEL_STORIES[activeLevel.id] || []
    const activeQuestions = LEVEL_QUESTIONS[activeLevel.id] || []
    const currentDialog = activeStories[dialogIndex] || activeStories[0]

    const hasProgress =
        score !== 0 ||
        evalScore !== 0 ||
        completedLevels.length > 0 ||
        unlockedLevels.length > 1 ||
        hp !== maxHp ||
        checkpoint !== null

    // Preload peta & awan sekali di awal supaya transisi pertama langsung mulus
    useEffect(() => {
        ;['java-map.webp', 'cloud1.webp', 'cloud2.webp'].forEach((file) => {
            const img = new Image()
            img.src = `${BASE}maps/${file}`
        })
    }, [])

    // Efek ketik (typewriter) untuk sinkronisasi gerakan mulut DialogCharacter
    useEffect(() => {
        if (screen !== 'level' || phase !== 'story' || !currentDialog?.text) {
            setIsTyping(false)
            return
        }

        const fullText = currentDialog.text
        let charIdx = 0
        setDisplayedText('')
        setIsTyping(true)

        const timer = setInterval(() => {
            charIdx += 1
            setDisplayedText(fullText.slice(0, charIdx))
            if (charIdx >= fullText.length) {
                clearInterval(timer)
                setIsTyping(false)
            }
        }, 28)

        return () => clearInterval(timer)
    }, [screen, phase, dialogIndex, currentDialog])

    const bgTheme = isNight
        ? 'from-indigo-950 via-slate-900 to-amber-900'
        : 'from-sky-700 via-emerald-700 to-orange-500'

    const enterExploreWithCheckpoint = (levelId, regionName) => {
        saveCheckpoint(levelId, 'explore')
        setPhase('explore')
        setCheckpointToast(`Point Save tersimpan: ${regionName}`)
        setTimeout(() => setCheckpointToast(''), 2600)
    }

    // Transisi awan pelan & sinematik (~3,1 detik total)
    const handleOpenLevel = (lvl) => {
        if (cloudStage !== 'idle') return
        setCloudLabel(`${lvl.region} — ${lvl.title}`)
        setCloudStage('closing')

        setTimeout(() => {
            setCloudStage('covered')
            setPhase('story')
            setDialogIndex(0)
            navigate('level', lvl.id)
        }, 1150)

        setTimeout(() => {
            setCloudStage('opening')
        }, 2000)

        setTimeout(() => {
            setCloudStage('idle')
        }, 3150)
    }

    const handleNextDialog = () => {
        if (isTyping && currentDialog?.text) {
            setDisplayedText(currentDialog.text)
            setIsTyping(false)
            return
        }

        if (dialogIndex < activeStories.length - 1) {
            setDialogIndex((prev) => prev + 1)
        } else {
            enterExploreWithCheckpoint(activeLevel.id, activeLevel.region)
        }
    }

    const handleRespawnCheckpoint = () => {
        const savedCp = respawnFromCheckpoint()
        if (savedCp) {
            setPhase(savedCp.phase || 'explore')
        }
    }

    const handleCheckQuiz = ({ correctCount, wrongCount }) => {
        if (activeLevel.isBoss) {
            addEvalScore(correctCount * 10)
        } else {
            addScore(correctCount * 10 - wrongCount * 5)
        }

        if (correctCount > 0) healHp(correctCount * 0.05)
        if (wrongCount > 0) damageHp(wrongCount * 0.5)
    }

    const handleContinueAfterQuiz = () => {
        completeLevel(activeLevel.id)
        if (activeLevel.isBoss) {
            navigate('result')
        } else {
            navigate('map')
        }
    }

    const roleMeta = currentDialog
        ? ROLE_STYLES[currentDialog.role] || { label: 'Karakter', badge: 'bg-white/20 text-white' }
        : null

    return (
        <StageFrame className={`bg-gradient-to-br ${bgTheme} text-white transition-all duration-700`}>
            <div className="w-full h-full flex flex-col p-3 gap-2.5">
                {/* COVER */}
                {screen === 'cover' && (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-5 px-4">
                        <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-md">
                            GEOVENTURE
                        </h1>
                        <p className="text-base text-white/80 max-w-lg">
                            Petualangan menyelamatkan Pulau Jawa dari invasi monster Bangun Ruang Sisi Datar.
                        </p>

                        {/* Pemilih Karakter Petualang */}
                        <div className="flex items-center justify-center gap-4">
                            {[
                                { id: 'male', label: 'Petualang Pria' },
                                { id: 'female', label: 'Petualang Wanita' },
                            ].map((opt) => {
                                const active = heroGender === opt.id
                                return (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setHeroGender(opt.id)}
                                        className={`flex flex-col items-center px-5 py-3 rounded-2xl border-2 transition-all active:scale-95 ${active
                                                ? 'bg-amber-400/20 border-amber-400 shadow-lg scale-105'
                                                : 'bg-black/25 border-white/15 opacity-75 hover:opacity-100'
                                            }`}
                                    >
                                        <img
                                            src={`${BASE}characters/${opt.id}_idle.webp`}
                                            alt={opt.label}
                                            className="w-24 h-24 object-contain drop-shadow"
                                        />
                                        <span className="text-sm font-extrabold mt-1.5">{opt.label}</span>
                                    </button>
                                )
                            })}
                        </div>

                        <div className="flex flex-wrap gap-3 justify-center">
                            {hasProgress ? (
                                <>
                                    <button
                                        onClick={() => {
                                            enterFullscreenLandscape()
                                            navigate('map')
                                        }}
                                        className="px-7 py-3 rounded-xl bg-emerald-400 text-slate-900 font-bold text-base active:scale-95"
                                    >
                                        Lanjutkan
                                    </button>
                                    <button
                                        onClick={() => {
                                            enterFullscreenLandscape()
                                            startNewGame()
                                        }}
                                        className="px-7 py-3 rounded-xl bg-amber-400 text-slate-900 font-bold text-base active:scale-95"
                                    >
                                        Mulai Baru
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => {
                                        enterFullscreenLandscape()
                                        startNewGame()
                                    }}
                                    className="px-7 py-3 rounded-xl bg-amber-400 text-slate-900 font-bold text-base active:scale-95"
                                >
                                    Mulai Petualangan
                                </button>
                            )}
                            <button
                                onClick={toggleTimeMode}
                                className="px-6 py-3 rounded-xl bg-white/20 text-white font-bold text-base whitespace-nowrap active:scale-95"
                            >
                                Mode: {isNight ? 'Malam → Pagi' : 'Siang → Sore'}
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2.5 justify-center pt-1">
                            <button
                                onClick={() => navigate('guide')}
                                className="px-4 py-2 rounded-xl bg-white/15 text-xs font-bold active:scale-95"
                            >
                                Panduan
                            </button>
                            <button
                                onClick={() => navigate('objectives')}
                                className="px-4 py-2 rounded-xl bg-white/15 text-xs font-bold active:scale-95"
                            >
                                Tujuan Pembelajaran
                            </button>
                            <button
                                onClick={() => navigate('credits')}
                                className="px-4 py-2 rounded-xl bg-white/15 text-xs font-bold active:scale-95"
                            >
                                Referensi & Kredit
                            </button>
                        </div>
                    </div>
                )}

                {/* PETA PULAU JAWA */}
                {screen === 'map' && (
                    <>
                        <div className="flex items-center justify-between gap-3 bg-black/35 px-4 py-2 rounded-xl shrink-0">
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                                <div className="shrink-0">
                                    <HeartBar hp={hp} maxHp={maxHp} />
                                </div>
                                <span className="font-bold text-sm truncate">
                                    Poin: {score} | Eval: {evalScore}
                                </span>
                            </div>
                            <div className="flex gap-2 shrink-0">
                                <button
                                    onClick={toggleTimeMode}
                                    className="px-3 py-1.5 rounded-lg bg-indigo-500/80 text-xs font-bold whitespace-nowrap active:scale-95"
                                >
                                    {isNight ? 'Malam → Pagi' : 'Siang → Sore'}
                                </button>
                                <button
                                    onClick={() => navigate('cover')}
                                    className="px-3 py-1.5 rounded-lg bg-white/20 text-xs font-bold whitespace-nowrap active:scale-95"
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

                        <p className="text-center text-xs text-white/75 shrink-0 truncate">
                            Gunakan WASD/Panah, analog, atau klik wilayah terbuka untuk masuk. Progres:{' '}
                            {completedLevels.length}/{LEVELS.length} wilayah.
                        </p>
                    </>
                )}

                {/* HALAMAN LEVEL: DIALOG -> 3D -> KUIS */}
                {screen === 'level' && (
                    <>
                        <div className="flex items-center justify-between gap-3 bg-black/35 px-4 py-2 rounded-xl shrink-0">
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                                <div className="shrink-0">
                                    <HeartBar hp={hp} maxHp={maxHp} />
                                </div>
                                <span className="font-bold text-sm truncate">
                                    {activeLevel.region} — {activeLevel.title} |{' '}
                                    {activeLevel.isBoss ? `Eval: ${evalScore}` : `Poin: ${score}`}
                                </span>
                            </div>
                            <button
                                onClick={() => navigate('map')}
                                className="px-3 py-1.5 rounded-lg bg-white/20 text-xs font-bold whitespace-nowrap shrink-0 active:scale-95"
                            >
                                Kembali
                            </button>
                        </div>

                        {/* TAHAP 1: DIALOG CERITA (Glassmorphism + Peta di Belakang + Karakter Naik ke Tengah) */}
                        {phase === 'story' && currentDialog && (
                            <div className="relative flex-1 min-h-0 rounded-2xl border border-white/20 overflow-hidden flex flex-col justify-end shadow-2xl">
                                {/* Background Peta Pulau Jawa di belakang kaca */}
                                <img
                                    src={`${BASE}maps/java-map.webp`}
                                    alt=""
                                    draggable={false}
                                    className={`pointer-events-none absolute inset-0 w-full h-full object-cover scale-105 select-none transition-all duration-700 ${isNight
                                            ? 'brightness-[0.55] saturate-[0.9]'
                                            : 'brightness-[0.82] saturate-105'
                                        }`}
                                />

                                {/* Lapisan Kaca Glassmorphism */}
                                <div
                                    className={`pointer-events-none absolute inset-0 backdrop-blur-md transition-colors duration-700 ${isNight
                                            ? 'bg-slate-950/45'
                                            : 'bg-sky-950/25'
                                        }`}
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-white/10" />

                                {/* Karakter Dinaikkan ke Tengah Layar */}
                                <div className="pointer-events-none absolute inset-x-0 top-2 bottom-[148px] z-10 flex items-end justify-center">
                                    <DialogCharacter
                                        characterId={
                                            currentDialog.role === 'fairy'
                                                ? 'fairy'
                                                : currentDialog.role === 'monster' || currentDialog.role === 'boss'
                                                    ? currentDialog.spriteId || `monster_${activeLevel.id}`
                                                    : heroGender
                                        }
                                        animated={currentDialog.role !== 'monster' && currentDialog.role !== 'boss'}
                                        isTalking={isTyping}
                                        className="h-[92%] max-h-[450px] w-auto animate-breathe drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)] transition-all duration-300"
                                    />
                                </div>

                                {/* Kotak Dialog Glassmorphism di Bawah */}
                                <div className="relative z-20 w-full max-w-3xl mx-auto px-4 pb-5">
                                    <div className="bg-slate-950/60 backdrop-blur-xl border border-white/25 rounded-2xl p-4 space-y-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                <span
                                                    className={`px-3 py-0.5 rounded-full text-xs font-extrabold shrink-0 ${roleMeta.badge}`}
                                                >
                                                    {roleMeta.label}
                                                </span>
                                                <span className="font-extrabold text-amber-300 text-sm truncate">
                                                    {currentDialog.speaker}
                                                </span>
                                            </div>
                                            <span className="text-xs text-white/65 shrink-0">
                                                {dialogIndex + 1} / {activeStories.length}
                                            </span>
                                        </div>

                                        <p className="text-[15px] text-white/95 leading-relaxed min-h-[3rem] max-h-24 overflow-y-auto">
                                            {displayedText}
                                        </p>

                                        <div className="flex justify-end gap-2.5 pt-0.5">
                                            <button
                                                onClick={() =>
                                                    enterExploreWithCheckpoint(activeLevel.id, activeLevel.region)
                                                }
                                                className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold active:scale-95"
                                            >
                                                Lewati
                                            </button>
                                            <button
                                                onClick={handleNextDialog}
                                                className="px-5 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold active:scale-95"
                                            >
                                                {isTyping
                                                    ? 'Tampilkan Semua'
                                                    : dialogIndex < activeStories.length - 1
                                                        ? 'Lanjut'
                                                        : 'Masuk ke Materi 3D'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAHAP 2: EKSPLORASI 3D */}
                        {phase === 'explore' && (
                            <div className="flex-1 min-h-0 flex flex-row gap-3">
                                <div className="w-3/5 h-full shrink-0 rounded-2xl bg-black/25 overflow-hidden border border-white/15">
                                    <ShapeViewer3D shape={activeLevel.shape} color={activeLevel.color} />
                                </div>

                                <div className="w-2/5 flex-1 min-h-0 bg-black/30 rounded-2xl p-5 flex flex-col justify-between gap-3 border border-white/15">
                                    <div className="space-y-3 overflow-y-auto pr-1">
                                        <h2 className="text-2xl font-extrabold">
                                            <span style={{ color: activeLevel.accent }}>{activeLevel.title}</span>
                                        </h2>
                                        <p className="text-sm text-white/85 leading-relaxed">
                                            {activeLevel.summary}
                                        </p>
                                        <div className="space-y-1.5 pt-1">
                                            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                                                Rumus Inti
                                            </div>
                                            {activeLevel.formulas.map((f, idx) => (
                                                <div
                                                    key={idx}
                                                    className="bg-white/10 px-3 py-2 rounded-lg text-xs font-semibold"
                                                >
                                                    {f}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setPhase('quiz')}
                                        className="w-full py-3 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 active:scale-95"
                                    >
                                        {activeLevel.isBoss ? 'Mulai Evaluasi Boss' : 'Mulai Tantangan (3 Soal)'}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* TAHAP 3: KUIS 3 SOAL */}
                        {phase === 'quiz' && (
                            <div className="flex-1 min-h-0 flex flex-row gap-3">
                                <div className="w-1/3 h-full shrink-0 rounded-2xl bg-black/25 overflow-hidden border border-white/15 flex flex-col">
                                    <div className="flex-1 min-h-0">
                                        <ShapeViewer3D shape={activeLevel.shape} color={activeLevel.color} />
                                    </div>
                                    <div className="p-1.5 text-center text-[11px] text-white/70 bg-black/30 truncate">
                                        Putar bangun ruang untuk membantu menghitung
                                    </div>
                                </div>

                                <div className="w-2/3 flex-1 min-h-0">
                                    <MultiQuestionBoard
                                        questions={activeQuestions}
                                        isBoss={activeLevel.isBoss}
                                        onCheckResult={handleCheckQuiz}
                                        onContinue={handleContinueAfterQuiz}
                                    />
                                </div>
                            </div>
                        )}
                    </>
                )}

                {/* HASIL AKHIR EVALUASI */}
                {screen === 'result' && (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-5 bg-black/25 rounded-2xl border border-white/15 p-6">
                        <h2 className="text-4xl font-extrabold text-emerald-300">
                            Pulau Jawa Berhasil Diselamatkan!
                        </h2>
                        <p className="text-base text-white/85 max-w-lg">
                            Kamu telah menaklukkan seluruh wilayah dan mengalahkan Raja Geometri di DI Yogyakarta.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <div className="bg-black/40 border border-white/15 rounded-xl px-6 py-3">
                                <div className="text-xs text-white/70">Poin Latihan</div>
                                <div className="text-3xl font-extrabold text-amber-300">{score}</div>
                            </div>
                            <div className="bg-black/40 border border-white/15 rounded-xl px-6 py-3">
                                <div className="text-xs text-white/70">Skor Evaluasi</div>
                                <div className="text-3xl font-extrabold text-emerald-300">{evalScore}</div>
                            </div>
                            <div className="bg-black/40 border border-white/15 rounded-xl px-6 py-3">
                                <div className="text-xs text-white/70">Sisa Nyawa</div>
                                <div className="text-3xl font-extrabold text-rose-300">
                                    {Number(hp).toFixed(2).replace(/\.00$/, '')}/{maxHp}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap justify-center gap-3 pt-1">
                            <button
                                onClick={() => navigate('map')}
                                className="px-5 py-2.5 rounded-xl bg-white/20 text-white font-bold text-sm active:scale-95"
                            >
                                Kembali ke Peta
                            </button>
                            <button
                                onClick={resetGame}
                                className="px-6 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-sm active:scale-95"
                            >
                                Main Ulang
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
                        <p className="text-base text-white/85">
                            Nyawa habis. Skor akhir latihan: {score}
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {checkpoint && (
                                <button
                                    onClick={handleRespawnCheckpoint}
                                    className="px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-sm active:scale-95"
                                >
                                    Ulang dari Checkpoint ({LEVELS.find((l) => l.id === checkpoint.levelId)?.title})
                                </button>
                            )}
                            <button
                                onClick={resetGame}
                                className="px-6 py-3 rounded-xl bg-white/20 text-white font-bold text-sm active:scale-95"
                            >
                                Ulang dari Awal
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {checkpointToast && (
                <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-40 px-4 py-1.5 rounded-full bg-emerald-500/95 text-slate-950 text-xs font-extrabold shadow-lg">
                    ✓ {checkpointToast}
                </div>
            )}
            <CloudTransition stage={cloudStage} label={cloudLabel} />
        </StageFrame>
    )
}