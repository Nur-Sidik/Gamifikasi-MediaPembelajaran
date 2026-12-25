import { createContext, useContext, useState, useEffect } from 'react'
import { saveData, loadData, removeData } from '../utils/storage'

const STORAGE_KEY = 'geoventure_state_v1'
const INITIAL_HP = 5

const DEFAULT_STATE = {
    score: 0,
    evalScore: 0,
    hp: INITIAL_HP,
    maxHp: INITIAL_HP,
    unlockedLevels: [1],
    completedLevels: [],
    timeMode: 'night-to-morning',
    muted: false,
}

const GameContext = createContext(null)

export function GameProvider({ children }) {
    const saved = loadData(STORAGE_KEY, {})
    const [screen, setScreen] = useState('cover')
    const [currentLevelId, setCurrentLevelId] = useState(null)

    const [score, setScore] = useState(saved.score ?? DEFAULT_STATE.score)
    const [evalScore, setEvalScore] = useState(saved.evalScore ?? DEFAULT_STATE.evalScore)
    const [hp, setHp] = useState(saved.hp ?? DEFAULT_STATE.hp)
    const [unlockedLevels, setUnlockedLevels] = useState(
        saved.unlockedLevels ?? DEFAULT_STATE.unlockedLevels
    )
    const [completedLevels, setCompletedLevels] = useState(
        saved.completedLevels ?? DEFAULT_STATE.completedLevels
    )
    const [timeMode, setTimeMode] = useState(saved.timeMode ?? DEFAULT_STATE.timeMode)
    const [muted, setMuted] = useState(saved.muted ?? DEFAULT_STATE.muted)

    useEffect(() => {
        saveData(STORAGE_KEY, {
            score,
            evalScore,
            hp,
            unlockedLevels,
            completedLevels,
            timeMode,
            muted,
        })
    }, [score, evalScore, hp, unlockedLevels, completedLevels, timeMode, muted])

    const navigate = (nextScreen, levelId = null) => {
        setScreen(nextScreen)
        if (levelId !== null) setCurrentLevelId(levelId)
    }

    const addScore = (delta) => {
        setScore((prev) => prev + delta)
    }

    const addEvalScore = (delta) => {
        setEvalScore((prev) => prev + delta)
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

    // Tambah nyawa (maksimal maxHp = 5)
    const healHp = (amount = 0.05) => {
        setHp((prev) => Math.min(DEFAULT_STATE.maxHp, Number((prev + amount).toFixed(2))))
    }

    const completeLevel = (levelId) => {
        setCompletedLevels((prev) => (prev.includes(levelId) ? prev : [...prev, levelId]))
        const nextLevel = levelId + 1
        if (nextLevel <= 6) {
            setUnlockedLevels((prev) => (prev.includes(nextLevel) ? prev : [...prev, nextLevel]))
        }
    }

    const toggleTimeMode = () => {
        setTimeMode((prev) =>
            prev === 'night-to-morning' ? 'day-to-evening' : 'night-to-morning'
        )
    }

    const toggleMute = () => setMuted((prev) => !prev)

    const resetGame = () => {
        removeData(STORAGE_KEY)
        setScore(DEFAULT_STATE.score)
        setEvalScore(DEFAULT_STATE.evalScore)
        setHp(DEFAULT_STATE.hp)
        setUnlockedLevels(DEFAULT_STATE.unlockedLevels)
        setCompletedLevels(DEFAULT_STATE.completedLevels)
        setCurrentLevelId(null)
        setScreen('cover')
    }

    return (
        <GameContext.Provider
            value={{
                screen,
                currentLevelId,
                score,
                evalScore,
                hp,
                maxHp: DEFAULT_STATE.maxHp,
                unlockedLevels,
                completedLevels,
                timeMode,
                muted,
                navigate,
                addScore,
                addEvalScore,
                damageHp,
                healHp,
                completeLevel,
                toggleTimeMode,
                toggleMute,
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