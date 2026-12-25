import { useEffect, useState } from 'react'
import { Crown, Sparkles, UserRound, ShieldAlert, Skull } from 'lucide-react'

const EXPRESSIONS = ['idle', 'blink', 'talk1', 'talk2']
const BASE = import.meta.env.BASE_URL

function NeutralPortrait({ role, speaker, isTalking }) {
    const config = {
        princess: {
            Icon: Crown,
            ring: 'border-pink-300/60 bg-pink-500/20 text-pink-200',
            subtitle: 'Putri Kerajaan',
        },
        villager: {
            Icon: UserRound,
            ring: 'border-emerald-300/60 bg-emerald-500/20 text-emerald-200',
            subtitle: 'Warga Desa',
        },
        fairy: {
            Icon: Sparkles,
            ring: 'border-cyan-300/60 bg-cyan-400/20 text-cyan-200',
            subtitle: 'Peri Pemandu',
        },
        monster: {
            Icon: ShieldAlert,
            ring: 'border-amber-300/60 bg-amber-500/20 text-amber-200',
            subtitle: 'Penjaga Wilayah',
        },
        boss: {
            Icon: Skull,
            ring: 'border-rose-300/60 bg-rose-600/25 text-rose-200',
            subtitle: 'Boss Evaluasi',
        },
    }[role] || {
        Icon: UserRound,
        ring: 'border-white/30 bg-white/10 text-white/80',
        subtitle: 'Tokoh Cerita',
    }

    const IconComponent = config.Icon

    return (
        <div
            className={`mb-8 flex flex-col items-center justify-center rounded-3xl border-2 px-8 py-7 backdrop-blur-md shadow-2xl transition-transform duration-200 ${config.ring} ${
                isTalking ? 'scale-105' : 'scale-100'
            }`}
        >
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-current/40 bg-slate-950/40">
                <IconComponent className="h-12 w-12" />
            </div>
            <p className="mt-3 text-xl font-extrabold text-white">{speaker}</p>
            <p className="text-base font-semibold opacity-85">{config.subtitle}</p>
        </div>
    )
}

export default function DialogCharacter({
    role = 'hero',
    speaker = '',
    characterId = 'male',
    animated = true,
    isTalking = false,
    className = '',
}) {
    const [frame, setFrame] = useState('idle')
    const [imgError, setImgError] = useState(false)

    // Narator tidak menampilkan gambar karakter
    const shouldHide = role === 'narrator'
    // Putri dan warga menggunakan placeholder netral (bukan avatar pemain)
    const useNeutralOnly = role === 'villager' || role === 'princess'

    useEffect(() => {
        setImgError(false)
        setFrame('idle')
    }, [characterId, role])

    useEffect(() => {
        if (shouldHide || useNeutralOnly || !animated) return
        EXPRESSIONS.forEach((exp) => {
            const img = new Image()
            img.src = `${BASE}characters/${characterId}_${exp}.webp`
        })
    }, [characterId, animated, shouldHide, useNeutralOnly])

    useEffect(() => {
        if (shouldHide || useNeutralOnly || !animated || !isTalking) {
            setFrame('idle')
            return
        }

        const talkFrames = ['talk1', 'talk2', 'idle', 'talk1']
        let idx = 0

        const talkInterval = setInterval(() => {
            idx = (idx + 1) % talkFrames.length
            setFrame(talkFrames[idx])
        }, 140)

        return () => clearInterval(talkInterval)
    }, [isTalking, animated, shouldHide, useNeutralOnly])

    useEffect(() => {
        if (shouldHide || useNeutralOnly || !animated) return
        let blinkTimeout
        let resetTimeout

        const scheduleBlink = () => {
            const delay = 2800 + Math.random() * 2600
            blinkTimeout = setTimeout(() => {
                if (!isTalking) {
                    setFrame('blink')
                    resetTimeout = setTimeout(() => {
                        setFrame('idle')
                        scheduleBlink()
                    }, 150)
                } else {
                    scheduleBlink()
                }
            }, delay)
        }

        scheduleBlink()
        return () => {
            clearTimeout(blinkTimeout)
            clearTimeout(resetTimeout)
        }
    }, [isTalking, animated, shouldHide, useNeutralOnly])

    if (shouldHide) {
        return null
    }

    if (useNeutralOnly || imgError) {
        return <NeutralPortrait role={role} speaker={speaker} isTalking={isTalking} />
    }

    const src = animated
        ? `${BASE}characters/${characterId}_${frame}.webp`
        : `${BASE}characters/${characterId}.webp`

    return (
        <img
            src={src}
            alt={`Karakter ${speaker || characterId}`}
            draggable={false}
            onError={() => setImgError(true)}
            className={`select-none object-contain ${!animated && isTalking ? 'scale-[1.03]' : 'scale-100'} ${className}`}
        />
    )
}