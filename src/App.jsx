import { useState } from 'react'
import { useGame } from './context/GameContext'
import StageFrame from './components/layout/StageFrame'
import MapCanvas from './game/MapCanvas'
import ShapeViewer3D from './game/ShapeViewer3D'
import MultiQuestionBoard from './components/quiz/MultiQuestionBoard'
import GuideScreen from './pages/GuideScreen'
import ObjectivesScreen from './pages/ObjectivesScreen'
import CreditsScreen from './pages/CreditsScreen'
import HeartBar from './components/ui/HeartBar'
import { enterFullscreenLandscape } from './utils/fullscreen'
import { LEVELS } from './data/levels'
import { LEVEL_STORIES } from './data/story'
import { LEVEL_QUESTIONS } from './data/questions'

const ROLE_STYLES = {
    princess: { label: 'Puteri', badge: 'bg-pink-500 text-white' },
    fairy: { label: 'Peri', badge: 'bg-cyan-400 text-slate-950' },
    monster: { label: 'Sub-Boss', badge: 'bg-amber-500 text-slate-950' },
    boss: { label: 'Boss Akhir', badge: 'bg-rose-600 text-white' },
}

export default function App() {
    const {
        screen,
        currentLevelId,
        score,
        evalScore,
        hp,
        maxHp,
        unlockedLevels,
        completedLevels,
        timeMode,
        navigate,
        addScore,
        addEvalScore,
        damageHp,
        healHp,
        completeLevel,
        toggleTimeMode,
        resetGame,
    } = useGame()

    const [phase, setPhase] = useState('story')
    const [dialogIndex, setDialogIndex] = useState(0)

    const activeLevel = LEVELS.find((lvl) => lvl.id === currentLevelId) || LEVELS[0]
    const activeStories = LEVEL_STORIES[activeLevel.id] || []
    const activeQuestions = LEVEL_QUESTIONS[activeLevel.id] || []
    const currentDialog = activeStories[dialogIndex] || activeStories[0]

    const bgTheme =
        timeMode === 'night-to-morning'
            ? 'from-indigo-950 via-slate-900 to-amber-900'
            : 'from-sky-700 via-emerald-700 to-orange-500'

    const handleOpenLevel = (lvl) => {
        setPhase('story')
        setDialogIndex(0)
        navigate('level', lvl.id)
    }

    const handleNextDialog = () => {
        if (dialogIndex < activeStories.length - 1) {
            setDialogIndex((prev) => prev + 1)
        } else {
            setPhase('explore')
        }
    }

    const handleCheckQuiz = ({ correctCount, wrongCount }) => {
        if (activeLevel.isBoss) {
            addEvalScore(correctCount * 10)
        } else {
            addScore(correctCount * 10 - wrongCount * 5)
        }

        if (correctCount > 0) {
            healHp(correctCount * 0.05)
        }
        if (wrongCount > 0) {
            damageHp(wrongCount * 0.5)
        }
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
            <div className="w-full h-full flex flex-col p-2 sm:p-3 gap-2">
                {/* COVER */}
                {screen === 'cover' && (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-4 sm:space-y-5 px-2 overflow-y-auto">
                        <h1
                            style={{ fontSize: 'clamp(1.75rem, 6vh, 3rem)' }}
                            className="font-extrabold tracking-wide drop-shadow-md"
                        >
                            GEOVENTURE
                        </h1>
                        <p
                            style={{ fontSize: 'clamp(0.75rem, 2.3vh, 1rem)' }}
                            className="text-white/80 max-w-md"
                        >
                            Petualangan menyelamatkan Pulau Jawa dari invasi monster Bangun Ruang Sisi Datar.
                        </p>
                        <div className="flex flex-wrap gap-2.5 justify-center">
                            <button
                                onClick={() => {
                                    enterFullscreenLandscape()
                                    navigate('map')
                                }}
                                className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-amber-400 text-slate-900 font-bold text-xs sm:text-sm md:text-base active:scale-95"
                            >
                                Mulai Petualangan
                            </button>
                            <button
                                onClick={toggleTimeMode}
                                className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-white/20 text-white font-bold text-xs sm:text-sm md:text-base whitespace-nowrap active:scale-95"
                            >
                                Mode: {timeMode === 'night-to-morning' ? 'Malam → Pagi' : 'Siang → Sore'}
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center pt-1">
                            <button
                                onClick={() => navigate('guide')}
                                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/15 text-[11px] sm:text-xs font-bold active:scale-95"
                            >
                                Panduan
                            </button>
                            <button
                                onClick={() => navigate('objectives')}
                                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/15 text-[11px] sm:text-xs font-bold active:scale-95"
                            >
                                Tujuan Pembelajaran
                            </button>
                            <button
                                onClick={() => navigate('credits')}
                                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/15 text-[11px] sm:text-xs font-bold active:scale-95"
                            >
                                Referensi & Kredit
                            </button>
                        </div>
                    </div>
                )}

                {/* PETA PULAU JAWA */}
                {screen === 'map' && (
                    <>
                        <div className="flex items-center justify-between gap-2 bg-black/30 px-2.5 sm:px-3 py-1.5 rounded-xl shrink-0">
                            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                                <div className="shrink-0 scale-90 sm:scale-100 origin-left">
                                    <HeartBar hp={hp} maxHp={maxHp} />
                                </div>
                                <span className="font-bold text-[11px] sm:text-xs md:text-sm truncate">
                                    Poin: {score} | Eval: {evalScore}
                                </span>
                            </div>
                            <div className="flex gap-1.5 sm:gap-2 shrink-0">
                                <button
                                    onClick={toggleTimeMode}
                                    className="px-2.5 py-1 rounded-lg bg-indigo-500/80 text-[10px] sm:text-xs font-bold whitespace-nowrap active:scale-95"
                                >
                                    {timeMode === 'night-to-morning' ? 'Malam → Pagi' : 'Siang → Sore'}
                                </button>
                                <button
                                    onClick={() => navigate('cover')}
                                    className="px-2.5 py-1 rounded-lg bg-white/20 text-[10px] sm:text-xs font-bold whitespace-nowrap active:scale-95"
                                >
                                    Cover
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 min-h-0">
                            <MapCanvas
                                unlockedLevels={unlockedLevels}
                                completedLevels={completedLevels}
                                timeMode={timeMode}
                                onSelectLevel={handleOpenLevel}
                            />
                        </div>

                        <p className="text-center text-[10px] sm:text-xs text-white/75 shrink-0 truncate">
                            <span className="sm:hidden">Geser peta atau tap lokasi untuk berjalan. </span>
                            <span className="hidden sm:inline">Gunakan WASD/Panah atau klik peta untuk berjalan. </span>
                            Progres: {completedLevels.length}/{LEVELS.length} wilayah.
                        </p>
                    </>
                )}

                {/* HALAMAN LEVEL: DIALOG -> 3D -> KUIS */}
                {screen === 'level' && (
                    <>
                        <div className="flex items-center justify-between gap-2 bg-black/30 px-2.5 sm:px-3 py-1.5 rounded-xl shrink-0">
                            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                                <div className="shrink-0 scale-90 sm:scale-100 origin-left">
                                    <HeartBar hp={hp} maxHp={maxHp} />
                                </div>
                                <span className="font-bold text-[11px] sm:text-xs md:text-sm truncate">
                                    {activeLevel.region} — {activeLevel.title} |{' '}
                                    {activeLevel.isBoss ? `Eval: ${evalScore}` : `Poin: ${score}`}
                                </span>
                            </div>
                            <button
                                onClick={() => navigate('map')}
                                className="px-2.5 py-1 rounded-lg bg-white/20 text-[10px] sm:text-xs font-bold whitespace-nowrap shrink-0 active:scale-95"
                            >
                                Kembali
                            </button>
                        </div>

                        {/* TAHAP 1: DIALOG CERITA */}
                        {phase === 'story' && currentDialog && (
                            <div className="flex-1 min-h-0 flex flex-col justify-between items-center gap-2 p-2 sm:p-3 bg-black/25 rounded-2xl border border-white/10 overflow-hidden">
                                <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-1.5 sm:gap-2">
                                    <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white/15 border-2 border-white/40 flex items-center justify-center text-lg sm:text-2xl md:text-3xl font-extrabold animate-breathe shadow-xl shrink-0">
                                        {currentDialog.speaker.charAt(0)}
                                    </div>
                                    <span
                                        className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-extrabold shrink-0 ${roleMeta.badge}`}
                                    >
                                        {roleMeta.label}
                                    </span>
                                </div>

                                <div className="w-full max-w-2xl bg-slate-950/80 border border-white/20 rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 space-y-1.5 sm:space-y-2.5 shrink-0">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-extrabold text-amber-300 text-[11px] sm:text-xs md:text-sm truncate">
                                            {currentDialog.speaker}
                                        </span>
                                        <span className="text-[10px] sm:text-xs text-white/60 shrink-0">
                                            {dialogIndex + 1} / {activeStories.length}
                                        </span>
                                    </div>
                                    <p
                                        style={{ fontSize: 'clamp(11px, 2.2vh, 14px)' }}
                                        className="text-white/95 leading-snug sm:leading-relaxed max-h-20 overflow-y-auto"
                                    >
                                        {currentDialog.text}
                                    </p>
                                    <div className="flex justify-end gap-2 pt-0.5">
                                        <button
                                            onClick={() => setPhase('explore')}
                                            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-white/15 text-[10px] sm:text-xs font-bold active:scale-95"
                                        >
                                            Lewati
                                        </button>
                                        <button
                                            onClick={handleNextDialog}
                                            className="px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-lg sm:rounded-xl bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-extrabold active:scale-95"
                                        >
                                            {dialogIndex < activeStories.length - 1 ? 'Lanjut' : 'Masuk ke Materi 3D'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAHAP 2: EKSPLORASI 3D */}
                        {phase === 'explore' && (
                            <div className="flex-1 min-h-0 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                                <div className="w-full sm:w-3/5 h-44 sm:h-full shrink-0 rounded-2xl bg-black/25 overflow-hidden border border-white/10">
                                    <ShapeViewer3D shape={activeLevel.shape} color={activeLevel.color} />
                                </div>

                                <div className="w-full sm:w-2/5 flex-1 min-h-0 bg-black/30 rounded-2xl p-3 sm:p-4 flex flex-col justify-between gap-2 border border-white/10">
                                    <div className="space-y-2 overflow-y-auto pr-1">
                                        <h2
                                            style={{ fontSize: 'clamp(14px, 2.8vh, 20px)' }}
                                            className="font-extrabold"
                                        >
                                            <span style={{ color: activeLevel.accent }}>{activeLevel.title}</span>
                                        </h2>
                                        <p
                                            style={{ fontSize: 'clamp(11px, 2.1vh, 14px)' }}
                                            className="text-white/85 leading-snug sm:leading-relaxed"
                                        >
                                            {activeLevel.summary}
                                        </p>
                                        <div className="space-y-1 pt-1">
                                            <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-300">
                                                Rumus Inti
                                            </div>
                                            {activeLevel.formulas.map((f, idx) => (
                                                <div
                                                    key={idx}
                                                    style={{ fontSize: 'clamp(10px, 2vh, 12px)' }}
                                                    className="bg-white/10 px-2.5 py-1.5 rounded-lg font-semibold"
                                                >
                                                    {f}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setPhase('quiz')}
                                        className="w-full py-2.5 sm:py-3 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shrink-0 active:scale-95"
                                    >
                                        {activeLevel.isBoss ? 'Mulai Evaluasi Boss' : 'Mulai Tantangan (3 Soal)'}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* TAHAP 3: KUIS 3 SOAL */}
                        {phase === 'quiz' && (
                            <div className="flex-1 min-h-0 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                                <div className="w-full sm:w-1/3 h-32 sm:h-full shrink-0 rounded-2xl bg-black/25 overflow-hidden border border-white/10 flex flex-col">
                                    <div className="flex-1 min-h-0">
                                        <ShapeViewer3D shape={activeLevel.shape} color={activeLevel.color} />
                                    </div>
                                    <div className="p-1 text-center text-[10px] text-white/70 bg-black/30 truncate">
                                        Putar bangun ruang untuk membantu menghitung
                                    </div>
                                </div>

                                <div className="w-full sm:w-2/3 flex-1 min-h-0">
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
                    <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-3 sm:space-y-4 bg-black/25 rounded-2xl border border-white/10 p-4 overflow-y-auto">
                        <h2
                            style={{ fontSize: 'clamp(1.25rem, 4.5vh, 2.25rem)' }}
                            className="font-extrabold text-emerald-300"
                        >
                            Pulau Jawa Berhasil Diselamatkan!
                        </h2>
                        <p
                            style={{ fontSize: 'clamp(0.75rem, 2.2vh, 0.95rem)' }}
                            className="text-white/85 max-w-md"
                        >
                            Kamu telah menaklukkan seluruh wilayah dan mengalahkan Raja Geometri di DI Yogyakarta.
                        </p>
                        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
                            <div className="bg-black/40 border border-white/15 rounded-xl px-3.5 py-2 sm:px-5 sm:py-3">
                                <div className="text-[10px] sm:text-xs text-white/70">Poin Latihan</div>
                                <div className="text-lg sm:text-2xl font-extrabold text-amber-300">{score}</div>
                            </div>
                            <div className="bg-black/40 border border-white/15 rounded-xl px-3.5 py-2 sm:px-5 sm:py-3">
                                <div className="text-[10px] sm:text-xs text-white/70">Skor Evaluasi</div>
                                <div className="text-lg sm:text-2xl font-extrabold text-emerald-300">{evalScore}</div>
                            </div>
                            <div className="bg-black/40 border border-white/15 rounded-xl px-3.5 py-2 sm:px-5 sm:py-3">
                                <div className="text-[10px] sm:text-xs text-white/70">Sisa Nyawa</div>
                                <div className="text-lg sm:text-2xl font-extrabold text-rose-300">
                                    {Number(hp).toFixed(2).replace(/\.00$/, '')}/{maxHp}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                            <button
                                onClick={() => navigate('map')}
                                className="px-4 py-2.5 rounded-xl bg-white/20 text-white font-bold text-xs sm:text-sm active:scale-95"
                            >
                                Kembali ke Peta
                            </button>
                            <button
                                onClick={resetGame}
                                className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm active:scale-95"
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
                    <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-4 px-4">
                        <h2
                            style={{ fontSize: 'clamp(1.5rem, 5vh, 2.5rem)' }}
                            className="font-extrabold text-rose-300"
                        >
                            GAME OVER
                        </h2>
                        <p className="text-xs sm:text-base">Nyawa habis. Skor akhir latihan: {score}</p>
                        <button
                            onClick={resetGame}
                            className="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm active:scale-95"
                        >
                            Ulang dari Awal
                        </button>
                    </div>
                )}
            </div>
        </StageFrame>
    )
}