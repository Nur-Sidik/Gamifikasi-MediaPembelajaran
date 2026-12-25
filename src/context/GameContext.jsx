import { createContext, useContext, useState } from 'react'

const INITIAL_HP = 5

const DEFAULT_STATE = {
    score: 0,
    evalScore: 0,
    hp: INITIAL_HP,
    maxHp: INITIAL_HP,
    unlockedLevels: [1],
    completedLevels: [],
    timeMode: 'night-to-morning',
    heroGender: 'male',
    muted: false,
    checkpoint: null,
}

const GameContext = createContext(null)

export function GameProvider({ children }) {
    const [screen, setScreen] = useState('cover')
    const [currentLevelId, setCurrentLevelId] = useState(null)
    const [lastMapLevelId, setLastMapLevelId] = useState(1)
    const [pendingUnlock, setPendingUnlock] = useState(null) // { fromLevelId, toLevelId }

    const [score, setScore] = useState(DEFAULT_STATE.score)
    const [evalScore, setEvalScore] = useState(DEFAULT_STATE.evalScore)
    const [hp, setHp] = useState(DEFAULT_STATE.hp)
    const [unlockedLevels, setUnlockedLevels] = useState(DEFAULT_STATE.unlockedLevels)
    const [completedLevels, setCompletedLevels] = useState(DEFAULT_STATE.completedLevels)
    const [timeMode, setTimeMode] = useState(DEFAULT_STATE.timeMode)
    const [heroGender, setHeroGender] = useState(DEFAULT_STATE.heroGender)
    const [muted, setMuted] = useState(DEFAULT_STATE.muted)
    const [checkpoint, setCheckpoint] = useState(DEFAULT_STATE.checkpoint)

    const navigate = (nextScreen, levelId = null) => {
        setScreen(nextScreen)
        if (levelId !== null) {
            setCurrentLevelId(levelId)
            setLastMapLevelId(levelId)
        }
    }

    const addScore = (delta) => setScore((prev) => prev + delta)
    const addEvalScore = (delta) => setEvalScore((prev) => prev + delta)

    const saveCheckpoint = (levelId, phase = 'explore') => {
        setCheckpoint({ levelId, phase })
    }

    const respawnFromCheckpoint = () => {
        if (!checkpoint) {
            resetGame()
            return null
        }
        setHp(DEFAULT_STATE.maxHp)
        setCurrentLevelId(checkpoint.levelId)
        setScreen('level')
        return checkpoint
    }

    const damageHp = (amount = 0.5) => {
        setHp((prev) => {
            const next = Math.max(0, Number((prev - amount).toFixed(2)))
            if (next <= 0) {
                setScreen('gameover')
            }
            return next
        })
    }

    const healHp = (amount = 0.05) => {
        setHp((prev) => Math.min(DEFAULT_STATE.maxHp, Number((prev + amount).toFixed(2))))
    }

    const completeLevel = (levelId) => {
        setLastMapLevelId(levelId)
        setCompletedLevels((prev) => (prev.includes(levelId) ? prev : [...prev, levelId]))

        const nextLevel = levelId + 1
        if (nextLevel <= 6 && !unlockedLevels.includes(nextLevel)) {
            setUnlockedLevels((prev) => (prev.includes(nextLevel) ? prev : [...prev, nextLevel]))
            setPendingUnlock({ fromLevelId: levelId, toLevelId: nextLevel })
        }
    }

    const clearPendingUnlock = (landedLevelId) => {
        setPendingUnlock(null)
        if (landedLevelId) setLastMapLevelId(landedLevelId)
    }

    const toggleTimeMode = () => {
        setTimeMode((prev) =>
            prev === 'night-to-morning' ? 'day-to-evening' : 'night-to-morning'
        )
    }

    const toggleMute = () => setMuted((prev) => !prev)

    const startNewGame = () => {
        setScore(DEFAULT_STATE.score)
        setEvalScore(DEFAULT_STATE.evalScore)
        setHp(DEFAULT_STATE.hp)
        setUnlockedLevels(DEFAULT_STATE.unlockedLevels)
        setCompletedLevels(DEFAULT_STATE.completedLevels)
        setCheckpoint(null)
        setPendingUnlock(null)
        setCurrentLevelId(null)
        setLastMapLevelId(1)
        setScreen('map')
    }

    const resetGame = () => {
        setScore(DEFAULT_STATE.score)
        setEvalScore(DEFAULT_STATE.evalScore)
        setHp(DEFAULT_STATE.hp)
        setUnlockedLevels(DEFAULT_STATE.unlockedLevels)
        setCompletedLevels(DEFAULT_STATE.completedLevels)
        setCheckpoint(null)
        setPendingUnlock(null)
        setCurrentLevelId(null)
        setLastMapLevelId(1)
        setScreen('cover')
    }

    return (
        <GameContext.Provider
            value={{
                screen,
                currentLevelId,
                lastMapLevelId,
                pendingUnlock,
                score,
                evalScore,
                hp,
                maxHp: DEFAULT_STATE.maxHp,
                unlockedLevels,
                completedLevels,
                timeMode,
                heroGender,
                muted,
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
                toggleMute,
                saveCheckpoint,
                respawnFromCheckpoint,
                startNewGame,
                resetGame,
            }}
        >
            {children}
        </GameContext.Provider>
    )
}

export function useGame() {
    const ctx = useContext(GameContext)
    if (!ctx) {
        throw new Error('useGame harus dipakai di dalam <GameProvider>')
    }
    return ctx
}