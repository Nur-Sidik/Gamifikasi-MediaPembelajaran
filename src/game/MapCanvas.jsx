import { useEffect, useRef, useState } from 'react'
import { Lock, CheckCircle2, Skull, MapPin, Swords } from 'lucide-react'
import { LEVELS } from '../data/levels'
import VirtualJoystick from '../components/ui/VirtualJoystick'

const BASE = import.meta.env.BASE_URL

// Awan hasil generate melintas kiri -> kanan beserta bayangannya
const CLOUDS = [
    { img: 'cloud1.webp', top: '4%', width: 240, duration: '56s', delay: '-8s' },
    { img: 'cloud2.webp', top: '20%', width: 320, duration: '72s', delay: '-34s' },
    { img: 'cloud1.webp', top: '48%', width: 260, duration: '62s', delay: '-20s' },
    { img: 'cloud2.webp', top: '68%', width: 340, duration: '78s', delay: '-50s' },
]

export default function MapCanvas({
    unlockedLevels = [1],
    completedLevels = [],
    lastMapLevelId = 1,
    pendingUnlock = null, // { fromLevelId, toLevelId }
    onUnlockAnimDone,
    timeMode = 'night-to-morning',
    heroGender = 'male',
    onSelectLevel,
}) {
    const isNight = timeMode === 'night-to-morning'
    const routePoints = LEVELS.map((lvl) => `${lvl.x * 10},${lvl.y * 5}`).join(' ')

    const startLevel =
        LEVELS.find((l) => l.id === (pendingUnlock?.fromLevelId ?? lastMapLevelId)) || LEVELS[0]

    const [playerPos, setPlayerPos] = useState({ x: startLevel.x, y: startLevel.y })
    const posRef = useRef({ x: startLevel.x, y: startLevel.y })

    const [facingLeft, setFacingLeft] = useState(false)
    const [isMoving, setIsMoving] = useState(false)
    const [walkFrame, setWalkFrame] = useState(1)

    // State cutscene pembukaan level baru: 'idle' | 'cracking' | 'walking'
    const [unlockPhase, setUnlockPhase] = useState(pendingUnlock ? 'cracking' : 'idle')
    const [crackingLevelId, setCrackingLevelId] = useState(pendingUnlock?.toLevelId ?? null)

    const autoTargetRef = useRef(null)
    const unlockCallbackRef = useRef(onUnlockAnimDone)
    unlockCallbackRef.current = onUnlockAnimDone

    const joystickRef = useRef({ x: 0, y: 0 })
    const keysRef = useRef({})
    const movingRef = useRef(false)

    // Preload walk cycle + aset awan
    useEffect(() => {
        ;[0, 1, 2, 3].forEach((idx) => {
            const img = new Image()
            img.src = `${BASE}characters/${heroGender}_walk_${idx}.webp`
        })
            ;['cloud1.webp', 'cloud2.webp'].forEach((file) => {
                const img = new Image()
                img.src = `${BASE}maps/${file}`
            })
    }, [heroGender])

    // Jalankan urutan: (1) Gembok terbelah -> (2) Karakter jalan otomatis ke level baru
    useEffect(() => {
        if (!pendingUnlock) return

        const fromLvl = LEVELS.find((l) => l.id === pendingUnlock.fromLevelId) || LEVELS[0]
        const toLvl = LEVELS.find((l) => l.id === pendingUnlock.toLevelId)
        if (!toLvl) return

        // Posisikan karakter dulu di wilayah yang baru saja ditaklukkan
        posRef.current = { x: fromLvl.x, y: fromLvl.y }
        setPlayerPos({ x: fromLvl.x, y: fromLvl.y })
        setUnlockPhase('cracking')
        setCrackingLevelId(toLvl.id)
        autoTargetRef.current = null

        // Setelah gembok selesai pecah (1.05 detik), mulai jalan otomatis
        const timer = setTimeout(() => {
            setCrackingLevelId(null)
            setUnlockPhase('walking')
            autoTargetRef.current = { id: toLvl.id, x: toLvl.x, y: toLvl.y }
        }, 1050)

        return () => clearTimeout(timer)
    }, [pendingUnlock])

    // Animasi 4 frame langkah kaki
    useEffect(() => {
        if (!isMoving) {
            setWalkFrame(1)
            return
        }
        const walkTimer = setInterval(() => {
            setWalkFrame((prev) => (prev + 1) % 4)
        }, 165)
        return () => clearInterval(walkTimer)
    }, [isMoving])

    // Keyboard WASD / Arrow Keys
    useEffect(() => {
        const down = (e) => {
            keysRef.current[e.key.toLowerCase()] = true
        }
        const up = (e) => {
            keysRef.current[e.key.toLowerCase()] = false
        }
        window.addEventListener('keydown', down)
        window.addEventListener('keyup', up)
        return () => {
            window.removeEventListener('keydown', down)
            window.removeEventListener('keyup', up)
        }
    }, [])

    // Loop gerak tunggal berbasis deltaTime (auto-walk & gerak bebas)
    useEffect(() => {
        let rafId
        let lastTime = performance.now()
        const MANUAL_SPEED = 8.5
        const AUTO_SPEED = 11.5

        const tick = (now) => {
            const dt = Math.min(0.05, (now - lastTime) / 1000)
            lastTime = now

            const target = autoTargetRef.current

            if (target) {
                // MODE AUTO-WALK menuju wilayah yang baru terbuka
                const dx = target.x - posRef.current.x
                const dy = target.y - posRef.current.y
                const dist = Math.hypot(dx, dy)

                if (dist <= 0.45) {
                    posRef.current = { x: target.x, y: target.y }
                    setPlayerPos({ x: target.x, y: target.y })
                    autoTargetRef.current = null
                    movingRef.current = false
                    setIsMoving(false)
                    setUnlockPhase('idle')
                    unlockCallbackRef.current?.(target.id)
                } else {
                    if (!movingRef.current) {
                        movingRef.current = true
                        setIsMoving(true)
                    }
                    if (dx < -0.1) setFacingLeft(true)
                    if (dx > 0.1) setFacingLeft(false)

                    const step = Math.min(dist, AUTO_SPEED * dt)
                    const nextPos = {
                        x: posRef.current.x + (dx / dist) * step,
                        y: posRef.current.y + (dy / dist) * step,
                    }
                    posRef.current = nextPos
                    setPlayerPos(nextPos)
                }
            } else if (crackingLevelId === null) {
                // MODE BEBAS: WASD / Panah / VirtualJoystick
                const k = keysRef.current
                let dx = joystickRef.current.x
                let dy = joystickRef.current.y

                if (k.w || k.arrowup) dy -= 1
                if (k.s || k.arrowdown) dy += 1
                if (k.a || k.arrowleft) dx -= 1
                if (k.d || k.arrowright) dx += 1

                const mag = Math.hypot(dx, dy)
                const nowMoving = mag > 0.08

                if (nowMoving !== movingRef.current) {
                    movingRef.current = nowMoving
                    setIsMoving(nowMoving)
                }

                if (nowMoving) {
                    const nx = mag > 1 ? dx / mag : dx
                    const ny = mag > 1 ? dy / mag : dy

                    if (nx < -0.1) setFacingLeft(true)
                    if (nx > 0.1) setFacingLeft(false)

                    const nextPos = {
                        x: Math.max(6, Math.min(93, posRef.current.x + nx * MANUAL_SPEED * dt)),
                        y: Math.max(24, Math.min(72, posRef.current.y + ny * MANUAL_SPEED * 1.6 * dt)),
                    }
                    posRef.current = nextPos
                    setPlayerPos(nextPos)
                }
            }

            rafId = requestAnimationFrame(tick)
        }

        rafId = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(rafId)
    }, [crackingLevelId])

    const isCutscene = unlockPhase !== 'idle'

    const nearbyLevel = !isCutscene
        ? LEVELS.find((lvl) => {
            if (!unlockedLevels.includes(lvl.id)) return false
            const dist = Math.hypot(playerPos.x - lvl.x, playerPos.y - lvl.y)
            return dist <= 8.5
        })
        : null

    return (
        <div className="relative w-full h-full overflow-hidden rounded-2xl border border-white/15 bg-slate-900">
            {/* Layer 1: Peta Pulau Jawa */}
            <img
                src={`${BASE}maps/java-map.webp`}
                alt="Peta Pulau Jawa"
                draggable={false}
                className={`w-full h-full object-fill pointer-events-none select-none transition-all duration-700 ${isNight
                        ? 'brightness-[0.62] saturate-[0.85] contrast-[1.08]'
                        : 'brightness-100 saturate-105'
                    }`}
            />

            {/* Tint suasana malam / siang */}
            <div
                className={`pointer-events-none absolute inset-0 transition-colors duration-700 ${isNight ? 'bg-indigo-950/35 mix-blend-multiply' : 'bg-amber-200/10'
                    }`}
            />

            {/* Layer 2: Garis Rute */}
            <svg
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full"
            >
                <polyline
                    points={routePoints}
                    fill="none"
                    stroke="#fef08a"
                    strokeWidth="3.5"
                    strokeDasharray="10 8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.85"
                />
            </svg>

            {/* Layer 3: Pin Wilayah + Animasi Gembok Terbelah */}
            {LEVELS.map((lvl) => {
                const isCracking = crackingLevelId === lvl.id
                const isUnlocked = unlockedLevels.includes(lvl.id) && !isCracking
                const isCompleted = completedLevels.includes(lvl.id)

                return (
                    <button
                        key={lvl.id}
                        type="button"
                        disabled={!isUnlocked || isCutscene}
                        onClick={(e) => {
                            e.stopPropagation()
                            if (isUnlocked && !isCutscene) onSelectLevel(lvl)
                        }}
                        style={{
                            left: `${lvl.x}%`,
                            top: `${lvl.y}%`,
                            transform: 'translate(-50%, -50%)',
                        }}
                        className={`absolute z-10 flex flex-col items-center gap-1 focus:outline-none active:scale-95 transition-transform ${isUnlocked && !isCutscene
                                ? 'cursor-pointer'
                                : isCracking
                                    ? 'cursor-default'
                                    : 'cursor-not-allowed opacity-65'
                            }`}
                    >
                        <div
                            className={`relative w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-lg transition-all duration-500 ${isCracking
                                    ? 'bg-amber-400 border-yellow-200 scale-115 shadow-[0_0_24px_rgba(251,191,36,0.9)]'
                                    : lvl.isBoss
                                        ? isUnlocked
                                            ? 'bg-rose-600 border-amber-300 animate-breathe'
                                            : 'bg-slate-700 border-slate-500'
                                        : isCompleted
                                            ? 'bg-emerald-500 border-white'
                                            : isUnlocked
                                                ? 'bg-amber-400 text-slate-900 border-white animate-breathe'
                                                : 'bg-slate-700 border-slate-500'
                                }`}
                        >
                            {isCracking ? (
                                <>
                                    {/* Ledakan cahaya keemasan saat gembok pecah */}
                                    <span className="pointer-events-none absolute inset-0 rounded-full border-4 border-amber-300 animate-lock-burst" />

                                    {/* Belahan kiri gembok */}
                                    <span
                                        style={{ clipPath: 'inset(0 50% 0 0)' }}
                                        className="pointer-events-none absolute inset-0 flex items-center justify-center animate-lock-left"
                                    >
                                        <Lock className="w-5 h-5 text-slate-900" />
                                    </span>

                                    {/* Belahan kanan gembok */}
                                    <span
                                        style={{ clipPath: 'inset(0 0 0 50%)' }}
                                        className="pointer-events-none absolute inset-0 flex items-center justify-center animate-lock-right"
                                    >
                                        <Lock className="w-5 h-5 text-slate-900" />
                                    </span>
                                </>
                            ) : !isUnlocked ? (
                                <Lock className="w-4 h-4 text-slate-200" />
                            ) : lvl.isBoss ? (
                                <Skull className="w-4 h-4 text-white" />
                            ) : isCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-white" />
                            ) : (
                                <MapPin className="w-4 h-4 text-slate-900" />
                            )}
                        </div>

                        <span className="px-2 py-0.5 rounded-md bg-slate-950/80 text-white text-[11px] font-bold whitespace-nowrap border border-amber-200/30 shadow">
                            {lvl.id}. {lvl.region}
                        </span>
                    </button>
                )
            })}

            {/* Layer 4: Karakter 2D Petualang (Walk Cycle) */}
            <div
                style={{
                    left: `${playerPos.x}%`,
                    top: `${playerPos.y}%`,
                    transform: `translate(-50%, -92%) scaleX(${facingLeft ? -1 : 1})`,
                }}
                className="pointer-events-none absolute z-20 flex flex-col items-center"
            >
                <img
                    src={`${BASE}characters/${heroGender}_walk_${walkFrame}.webp`}
                    alt="Petualang"
                    draggable={false}
                    className="h-20 w-auto object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]"
                />
                <div className="w-9 h-2 rounded-full bg-black/45 blur-[1px] -mt-1.5" />
            </div>

            {/* Layer 5: Awan Hasil Generate Melintas Beserta Bayangannya */}
            <div className="pointer-events-none absolute inset-0 z-[25] overflow-hidden">
                {CLOUDS.map((cloud, idx) => (
                    <div
                        key={idx}
                        style={{
                            top: cloud.top,
                            width: `${cloud.width}px`,
                            '--cloud-duration': cloud.duration,
                            '--cloud-delay': cloud.delay,
                        }}
                        className="absolute left-0 animate-cloud-drift"
                    >
                        {/* Bayangan siluet awan di permukaan peta */}
                        <img
                            src={`${BASE}maps/${cloud.img}`}
                            alt=""
                            draggable={false}
                            className="w-full h-auto brightness-0 opacity-25 blur-[6px] translate-x-7 translate-y-10"
                        />
                        {/* Awan asli cat air */}
                        <img
                            src={`${BASE}maps/${cloud.img}`}
                            alt=""
                            draggable={false}
                            className={`w-full h-auto -mt-[56%] ${isNight
                                    ? 'brightness-[0.68] saturate-[0.75] opacity-75'
                                    : 'brightness-100 opacity-90'
                                }`}
                        />
                    </div>
                ))}
            </div>

            {/* Analog joystick kiri bawah */}
            <div className="absolute bottom-4 left-4 z-30">
                <VirtualJoystick
                    size={86}
                    disabled={isCutscene}
                    onMove={(vec) => {
                        joystickRef.current = vec
                    }}
                />
            </div>

            {/* Banner kecil saat cutscene wilayah baru terbuka */}
            {isCutscene && (
                <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-amber-300/40 text-amber-300 text-xs font-extrabold tracking-wide shadow-lg">
                    {unlockPhase === 'cracking'
                        ? 'Wilayah baru terbuka!'
                        : 'Berjalan menuju wilayah baru...'}
                </div>
            )}

            {/* Tombol interaksi masuk wilayah */}
            {nearbyLevel && (
                <button
                    type="button"
                    onClick={() => onSelectLevel(nearbyLevel)}
                    className="absolute bottom-4 right-4 z-30 flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-sm border-2 border-white shadow-xl active:scale-95 animate-breathe"
                >
                    <Swords className="w-4 h-4" />
                    Masuk: {nearbyLevel.region}
                </button>
            )}
        </div>
    )
}