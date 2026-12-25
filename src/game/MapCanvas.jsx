import { useEffect, useRef, useState } from 'react'
import { Lock, CheckCircle2, Skull, MapPin, Swords } from 'lucide-react'
import { LEVELS } from '../data/levels'
import VirtualJoystick from '../components/ui/VirtualJoystick'

const FIREFLIES = [
    { left: '15%', top: '28%', delay: '0s' },
    { left: '29%', top: '62%', delay: '0.8s' },
    { left: '46%', top: '34%', delay: '1.5s' },
    { left: '63%', top: '52%', delay: '0.4s' },
    { left: '78%', top: '31%', delay: '1.1s' },
    { left: '86%', top: '68%', delay: '1.9s' },
]

export default function MapCanvas({
    unlockedLevels = [1],
    completedLevels = [],
    timeMode = 'night-to-morning',
    onSelectLevel,
}) {
    const isNight = timeMode === 'night-to-morning'
    const mapRef = useRef(null)
    const routePoints = LEVELS.map((lvl) => `${lvl.x * 10},${lvl.y * 5}`).join(' ')

    // Posisi karakter (%) — mulai dari Banten
    const [playerPos, setPlayerPos] = useState({ x: LEVELS[0].x, y: LEVELS[0].y })
    const [facingLeft, setFacingLeft] = useState(false)
    const [isMoving, setIsMoving] = useState(false)

    const joystickRef = useRef({ x: 0, y: 0 })
    const keysRef = useRef({})
    const movingRef = useRef(false)

    // Kontrol keyboard WASD / Arrow Keys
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

    // Loop gerak halus dari analog & keyboard
    useEffect(() => {
        let rafId
        const speed = 0.36

        const tick = () => {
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
                // Normalisasi agar gerak diagonal tidak lebih cepat
                const nx = mag > 1 ? dx / mag : dx
                const ny = mag > 1 ? dy / mag : dy

                if (nx < -0.1) setFacingLeft(true)
                if (nx > 0.1) setFacingLeft(false)

                setPlayerPos((prev) => ({
                    x: Math.max(6, Math.min(94, prev.x + nx * speed)),
                    y: Math.max(30, Math.min(76, prev.y + ny * speed)),
                }))
            }

            rafId = requestAnimationFrame(tick)
        }

        rafId = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(rafId)
    }, [])

    // Deteksi pin wilayah terbuka terdekat dari posisi karakter
    const nearbyLevel = LEVELS.find((lvl) => {
        if (!unlockedLevels.includes(lvl.id)) return false
        const dist = Math.hypot(playerPos.x - lvl.x, playerPos.y - lvl.y)
        return dist <= 9
    })

    return (
        <div className="relative w-full h-full overflow-hidden rounded-2xl border border-white/15 bg-black/20">
            {/* Area peta bisa digeser horizontal di layar HP sempit */}
            <div className="w-full h-full overflow-x-auto overflow-y-hidden">
                <div
                    ref={mapRef}
                    className="relative h-full w-full min-w-[680px] sm:min-w-full"
                >
                    <svg
                        viewBox="0 0 1000 500"
                        preserveAspectRatio="xMidYMid meet"
                        className="w-full h-full pointer-events-none"
                    >
                        <defs>
                            <linearGradient id="seaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor={isNight ? '#0f172a' : '#0369a1'} />
                                <stop offset="100%" stopColor={isNight ? '#1e293b' : '#0e7490'} />
                            </linearGradient>
                            <linearGradient id="landGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor={isNight ? '#1e3a2f' : '#22c55e'} />
                                <stop offset="100%" stopColor={isNight ? '#14532d' : '#15803d'} />
                            </linearGradient>
                            <filter id="landShadow" x="-10%" y="-10%" width="120%" height="120%">
                                <feDropShadow
                                    dx="0"
                                    dy="8"
                                    stdDeviation="10"
                                    floodColor="#000000"
                                    floodOpacity="0.45"
                                />
                            </filter>
                        </defs>

                        <rect x="0" y="0" width="1000" height="500" fill="url(#seaGrad)" />

                        <path
                            d="M 55,220
                 Q 80,175 145,180
                 Q 200,185 240,175
                 Q 310,195 390,210
                 Q 470,220 545,205
                 Q 610,190 680,225
                 Q 755,245 830,240
                 Q 905,245 940,285
                 Q 930,320 880,325
                 Q 805,330 730,315
                 Q 655,310 615,345
                 Q 560,355 510,325
                 Q 440,310 350,315
                 Q 260,325 180,295
                 Q 105,290 60,255 Z"
                            fill="url(#landGrad)"
                            stroke={isNight ? '#4ade80' : '#bbf7d0'}
                            strokeWidth="3"
                            strokeOpacity="0.45"
                            filter="url(#landShadow)"
                        />

                        <path
                            d="M 760,205 Q 815,190 865,205 Q 840,222 765,220 Z"
                            fill="url(#landGrad)"
                            stroke={isNight ? '#4ade80' : '#bbf7d0'}
                            strokeWidth="2"
                            strokeOpacity="0.35"
                        />

                        <polyline
                            points={routePoints}
                            fill="none"
                            stroke="#fde68a"
                            strokeWidth="4"
                            strokeDasharray="10 8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity="0.75"
                        />
                    </svg>

                    {/* Partikel atmosfer ala Hoa */}
                    {FIREFLIES.map((f, i) => (
                        <span
                            key={i}
                            style={{ left: f.left, top: f.top, animationDelay: f.delay }}
                            className={`pointer-events-none absolute w-2 h-2 rounded-full animate-ping ${isNight ? 'bg-amber-300/60' : 'bg-yellow-100/70'
                                }`}
                        />
                    ))}

                    {/* Pin wilayah */}
                    {LEVELS.map((lvl) => {
                        const isUnlocked = unlockedLevels.includes(lvl.id)
                        const isCompleted = completedLevels.includes(lvl.id)

                        return (
                            <button
                                key={lvl.id}
                                type="button"
                                disabled={!isUnlocked}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    onSelectLevel(lvl)
                                }}
                                style={{
                                    left: `${lvl.x}%`,
                                    top: `${lvl.y}%`,
                                    transform: 'translate(-50%, -50%)',
                                }}
                                className={`absolute z-10 flex flex-col items-center gap-1 focus:outline-none active:scale-95 transition-transform ${isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
                                    }`}
                            >
                                <div
                                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border-2 shadow-lg ${lvl.isBoss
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
                                    {!isUnlocked ? (
                                        <Lock className="w-5 h-5 text-slate-200" />
                                    ) : lvl.isBoss ? (
                                        <Skull className="w-5 h-5 text-white" />
                                    ) : isCompleted ? (
                                        <CheckCircle2 className="w-5 h-5 text-white" />
                                    ) : (
                                        <MapPin className="w-5 h-5 text-slate-900" />
                                    )}
                                </div>

                                <span className="px-2 py-0.5 rounded-md bg-black/75 text-white text-[11px] font-bold whitespace-nowrap border border-white/15">
                                    {lvl.id}. {lvl.region}
                                </span>
                            </button>
                        )
                    })}

                    {/* Karakter 2D Petualang (ganti SVG ini dengan <img> kalau sprite asli sudah siap) */}
                    <div
                        style={{
                            left: `${playerPos.x}%`,
                            top: `${playerPos.y}%`,
                            transform: `translate(-50%, -90%) scaleX(${facingLeft ? -1 : 1})`,
                        }}
                        className="pointer-events-none absolute z-20 flex flex-col items-center"
                    >
                        <svg
                            viewBox="0 0 64 76"
                            className={`w-12 h-14 sm:w-14 sm:h-16 drop-shadow-md ${isMoving ? 'animate-bounce' : 'animate-breathe'
                                }`}
                        >
                            {/* Jubah belakang */}
                            <path
                                d="M 22 36 Q 8 48 12 62 L 26 56 Z"
                                fill="#0284c7"
                            />
                            {/* Kaki */}
                            <rect x="24" y="56" width="7" height="12" rx="3" fill="#1e293b" />
                            <rect x="34" y="56" width="7" height="12" rx="3" fill="#1e293b" />
                            {/* Badan / tunik */}
                            <path
                                d="M 20 34 Q 32 30 44 34 L 46 58 L 18 58 Z"
                                fill="#38bdf8"
                                stroke="#0f172a"
                                strokeWidth="2.5"
                            />
                            {/* Sabuk */}
                            <rect x="19" y="46" width="26" height="5" rx="2" fill="#f59e0b" />
                            {/* Kepala */}
                            <circle
                                cx="32"
                                cy="22"
                                r="13"
                                fill="#fde68a"
                                stroke="#0f172a"
                                strokeWidth="2.5"
                            />
                            {/* Rambut / topi petualang */}
                            <path
                                d="M 18 20 Q 32 2 46 20 Q 38 14 18 20 Z"
                                fill="#0f172a"
                            />
                            <path
                                d="M 14 21 Q 32 13 50 21 Q 32 18 14 21 Z"
                                fill="#0284c7"
                            />
                            {/* Mata menghadap kanan */}
                            <circle cx="37" cy="23" r="2.2" fill="#0f172a" />
                            {/* Pedang kecil / tongkat cahaya di tangan kanan */}
                            <rect x="46" y="32" width="4" height="22" rx="2" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
                            <rect x="43" y="45" width="10" height="3.5" rx="1.5" fill="#fbbf24" />
                        </svg>
                        {/* Bayangan pijakan */}
                        <div className="w-8 h-2 rounded-full bg-black/45 blur-[1px] -mt-1.5" />
                    </div>
                </div>
            </div>

            {/* Analog joystick di kiri bawah (diam, tidak ikut scroll peta) */}
            <div className="absolute bottom-3 left-3 z-30">
                <VirtualJoystick
                    size={88}
                    onMove={(vec) => {
                        joystickRef.current = vec
                    }}
                />
            </div>

            {/* Tombol interaksi di kanan bawah ala Mobile Legends saat dekat wilayah */}
            {nearbyLevel && (
                <button
                    type="button"
                    onClick={() => onSelectLevel(nearbyLevel)}
                    className="absolute bottom-4 right-4 z-30 flex items-center gap-2 px-4 py-2.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm border-2 border-white shadow-xl active:scale-95 animate-breathe"
                >
                    <Swords className="w-4 h-4" />
                    Masuk: {nearbyLevel.region}
                </button>
            )}
        </div>
    )
}