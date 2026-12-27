import { createContext, useContext, useEffect, useState } from 'react'
import { saveData, loadData, removeData } from '../utils/storage'
import { sanitizePlayerName, parseAndVerifyScoreCode, sortLeaderboard } from '../utils/scoreCode'

const STORAGE_KEY = 'geoventure_state_v2'
const LEADERBOARD_KEY = 'geoventure_leaderboard_v1'
const INITIAL_HP = 5

const LEGACY_PHASE_MAP = {
    context: 'story',
    explore: 'materi',
    discover: 'materi',
    explain: 'materi',
    example: 'quiz',
}

function normalizePhase(phase) {
    if (!phase) return 'story'
    return LEGACY_PHASE_MAP[phase] || phase
}

const DEFAULT_STATE = {
    playerName: '',
    score: 0,
    evalScore: 0,
    hp: INITIAL_HP,
    maxHp: INITIAL_HP,
    unlockedLevels: [1],
    completedLevels: [],
    discoveredLevels: [],
    scoredQuestions: {},
    badges: [],
    guesses: {},
    reflections: {},
    materiProgress: {},
    timeMode: 'night-to-morning',
    heroGender: 'male',
    muted: false,
    checkpoint: null,
    lastMapLevelId: 1,
}

const GameContext = createContext(null)

export function GameProvider({ children }) {
    const saved = loadData(STORAGE_KEY, {}) || {}
    const savedBoard = loadData(LEADERBOARD_KEY, [])
    const normalizedSavedCp =
        saved.checkpoint && typeof saved.checkpoint === 'object'
            ? {
                levelId: saved.checkpoint.levelId,
                phase: normalizePhase(saved.checkpoint.phase),
            }
            : DEFAULT_STATE.checkpoint

    const [screen, setScreen] = useState('cover')
    const [currentLevelId, setCurrentLevelId] = useState(
        normalizedSavedCp?.levelId ?? null
    )
    const [lastMapLevelId, setLastMapLevelId] = useState(
        typeof saved.lastMapLevelId === 'number'
            ? saved.lastMapLevelId
            : DEFAULT_STATE.lastMapLevelId
    )
    const [pendingUnlock, setPendingUnlock] = useState(null)

    const [playerName, setPlayerNameState] = useState(
        typeof saved.playerName === 'string'
            ? sanitizePlayerName(saved.playerName)
            : DEFAULT_STATE.playerName
    )
    const [score, setScore] = useState(
        typeof saved.score === 'number' ? saved.score : DEFAULT_STATE.score
    )
    const [evalScore, setEvalScore] = useState(
        typeof saved.evalScore === 'number' ? saved.evalScore : DEFAULT_STATE.evalScore
    )
    const [hp, setHp] = useState(
        typeof saved.hp === 'number' ? saved.hp : DEFAULT_STATE.hp
    )
    const [unlockedLevels, setUnlockedLevels] = useState(
        Array.isArray(saved.unlockedLevels) && saved.unlockedLevels.length > 0
            ? saved.unlockedLevels
            : DEFAULT_STATE.unlockedLevels
    )
    const [completedLevels, setCompletedLevels] = useState(
        Array.isArray(saved.completedLevels)
            ? saved.completedLevels
            : DEFAULT_STATE.completedLevels
    )
    const [discoveredLevels, setDiscoveredLevels] = useState(
        Array.isArray(saved.discoveredLevels)
            ? saved.discoveredLevels
            : DEFAULT_STATE.discoveredLevels
    )
    const [scoredQuestions, setScoredQuestions] = useState(
        saved.scoredQuestions && typeof saved.scoredQuestions === 'object'
            ? saved.scoredQuestions
            : DEFAULT_STATE.scoredQuestions
    )
    const [badges, setBadges] = useState(
        Array.isArray(saved.badges) ? saved.badges : DEFAULT_STATE.badges
    )
    const [guesses, setGuesses] = useState(
        saved.guesses && typeof saved.guesses === 'object'
            ? saved.guesses
            : DEFAULT_STATE.guesses
    )
    const [reflections, setReflections] = useState(
        saved.reflections && typeof saved.reflections === 'object'
            ? saved.reflections
            : DEFAULT_STATE.reflections
    )
    const [materiProgress, setMateriProgress] = useState(
        saved.materiProgress && typeof saved.materiProgress === 'object'
            ? saved.materiProgress
            : DEFAULT_STATE.materiProgress
    )
    const [timeMode, setTimeMode] = useState(
        saved.timeMode ?? DEFAULT_STATE.timeMode
    )
    const [heroGender, setHeroGender] = useState(
        saved.heroGender ?? DEFAULT_STATE.heroGender
    )
    const [muted, setMuted] = useState(
        typeof saved.muted === 'boolean' ? saved.muted : DEFAULT_STATE.muted
    )
    const [checkpoint, setCheckpoint] = useState(normalizedSavedCp)

    const [leaderboard, setLeaderboard] = useState(
        Array.isArray(savedBoard) ? sortLeaderboard(savedBoard) : []
    )

    useEffect(() => {
        saveData(STORAGE_KEY, {
            playerName,
            score,
            evalScore,
            hp,
            unlockedLevels,
            completedLevels,
            discoveredLevels,
            scoredQuestions,
            badges,
            guesses,
            reflections,
            materiProgress,
            timeMode,
            heroGender,
            muted,
            checkpoint,
            lastMapLevelId,
        })
    }, [
        playerName,
        score,
        evalScore,
        hp,
        unlockedLevels,
        completedLevels,
        discoveredLevels,
        scoredQuestions,
        badges,
        guesses,
        reflections,
        materiProgress,
        timeMode,
        heroGender,
        muted,
        checkpoint,
        lastMapLevelId,
    ])

    useEffect(() => {
        saveData(LEADERBOARD_KEY, leaderboard)
    }, [leaderboard])

    const setPlayerName = (val) => {
        setPlayerNameState(sanitizePlayerName(val))
    }

    const navigate = (nextScreen, levelId = null) => {
        setScreen(nextScreen)
        if (levelId !== null) {
            setCurrentLevelId(levelId)
            setLastMapLevelId(levelId)
        }
    }

    const addScore = (delta) => setScore((prev) => Math.max(0, prev + delta))
    const addEvalScore = (delta) => setEvalScore((prev) => Math.max(0, prev + delta))

    const saveGuess = (levelId, value) => {
        setGuesses((prev) => ({ ...prev, [levelId]: value }))
    }

    const saveReflection = (levelId, text) => {
        setReflections((prev) => ({ ...prev, [levelId]: text }))
    }

    const saveMateriProgress = (levelId, updater) => {
        setMateriProgress((prev) => {
            const current = prev[levelId] && typeof prev[levelId] === 'object' ? prev[levelId] : {}
            const nextVal = typeof updater === 'function' ? updater(current) : { ...current, ...updater }
            return {
                ...prev,
                [levelId]: nextVal,
            }
        })
    }

    const awardBadge = (badgeId) => {
        if (!badgeId) return false
        let added = false
        setBadges((prev) => {
            if (prev.includes(badgeId)) return prev
            added = true
            return [...prev, badgeId]
        })
        return added
    }

    const markDiscovered = (levelId) => {
        setDiscoveredLevels((prev) => (prev.includes(levelId) ? prev : [...prev, levelId]))
    }

    const recordQuestionTiers = (items = []) => {
        if (!Array.isArray(items) || items.length === 0) return
        setScoredQuestions((prev) => {
            const next = { ...prev }
            items.forEach(({ id, tier }) => {
                if (id && (next[id] || 0) < tier) {
                    next[id] = tier
                }
            })
            return next
        })
    }

    const saveCheckpoint = (levelId, phase = 'story') => {
        setCheckpoint({ levelId, phase: normalizePhase(phase) })
        setLastMapLevelId(levelId)
    }

    const resumeProgress = () => {
        if (hp <= 0) {
            setHp(DEFAULT_STATE.maxHp)
        }
        if (checkpoint) {
            setCurrentLevelId(checkpoint.levelId)
            setLastMapLevelId(checkpoint.levelId)
            setScreen('level')
            return checkpoint
        }
        setScreen('map')
        return null
    }

    const respawnFromCheckpoint = () => {
        if (!checkpoint) {
            resetGame()
            return null
        }
        setHp(DEFAULT_STATE.maxHp)
        setCurrentLevelId(checkpoint.levelId)
        setLastMapLevelId(checkpoint.levelId)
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
        if (!completedLevels.includes(levelId)) {
            setCompletedLevels((prev) => (prev.includes(levelId) ? prev : [...prev, levelId]))
            setScore((s) => s + 15)
        }
        setCheckpoint(null)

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

    const importScoreCode = (rawCode) => {
        const result = parseAndVerifyScoreCode(rawCode)
        if (!result.valid) return result

        const newEntry = result.entry
        let updated = false

        setLeaderboard((prev) => {
            const existingIdx = prev.findIndex(
                (item) => item.name.toUpperCase() === newEntry.name.toUpperCase()
            )
            let nextList
            if (existingIdx >= 0) {
                updated = true
                nextList = prev.map((item, idx) => (idx === existingIdx ? newEntry : item))
            } else {
                nextList = [...prev, newEntry]
            }
            return sortLeaderboard(nextList)
        })

        return { valid: true, entry: newEntry, updated }
    }

    const clearLeaderboard = () => {
        removeData(LEADERBOARD_KEY)
        setLeaderboard([])
    }

    const toggleTimeMode = () => {
        setTimeMode((prev) =>
            prev === 'night-to-morning' ? 'day-to-evening' : 'night-to-morning'
        )
    }

    const toggleMute = () => setMuted((prev) => !prev)

    const clearProgressOnly = () => {
        removeData(STORAGE_KEY)
        setScore(DEFAULT_STATE.score)
        setEvalScore(DEFAULT_STATE.evalScore)
        setHp(DEFAULT_STATE.hp)
        setUnlockedLevels(DEFAULT_STATE.unlockedLevels)
        setCompletedLevels(DEFAULT_STATE.completedLevels)
        setDiscoveredLevels(DEFAULT_STATE.discoveredLevels)
        setScoredQuestions(DEFAULT_STATE.scoredQuestions)
        setBadges(DEFAULT_STATE.badges)
        setGuesses(DEFAULT_STATE.guesses)
        setReflections(DEFAULT_STATE.reflections)
        setMateriProgress(DEFAULT_STATE.materiProgress)
        setCheckpoint(null)
        setPendingUnlock(null)
        setCurrentLevelId(null)
        setLastMapLevelId(1)
    }

    const startNewGame = () => {
        clearProgressOnly()
        setScreen('map')
    }

    const resetGame = () => {
        clearProgressOnly()
        setScreen('cover')
    }

    return (
        <GameContext.Provider
            value={{
                screen,
                currentLevelId,
                lastMapLevelId,
                pendingUnlock,
                playerName,
                score,
                evalScore,
                hp,
                maxHp: DEFAULT_STATE.maxHp,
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