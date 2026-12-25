import { useEffect, useState } from 'react'

const EXPRESSIONS = ['idle', 'blink', 'talk1', 'talk2']
const BASE = import.meta.env.BASE_URL

export default function DialogCharacter({
    characterId = 'female', // 'male' | 'female' | 'fairy' | 'monster_1' ...
    animated = true,        // true = 4 ekspresi, false = 1 gambar statis (monster)
    isTalking = false,
    className = '',
}) {
    const [frame, setFrame] = useState('idle')
    const [imgError, setImgError] = useState(false)

    // Reset error setiap ganti karakter
    useEffect(() => {
        setImgError(false)
        setFrame('idle')
    }, [characterId])

    // Preload 4 ekspresi khusus karakter yang beranimasi
    useEffect(() => {
        if (!animated) return
        EXPRESSIONS.forEach((exp) => {
            const img = new Image()
            img.src = `${BASE}characters/${characterId}_${exp}.webp`
        })
    }, [characterId, animated])

    // Animasi mulut bicara
    useEffect(() => {
        if (!animated || !isTalking) {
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
    }, [isTalking, animated])

    // Kedip mata acak saat diam
    useEffect(() => {
        if (!animated) return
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
    }, [isTalking, animated])

    const src = animated
        ? `${BASE}characters/${characterId}_${frame}.webp`
        : `${BASE}characters/${characterId}.webp`

    // Placeholder aman sementara sebelum gambar Peri / Monster di-generate
    if (imgError) {
        return (
            <div className="flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-white/10 border-2 border-dashed border-white/30 text-center px-3 text-xs font-bold text-white/75 mb-6">
                Aset &ldquo;{characterId}&rdquo; belum dipasang
            </div>
        )
    }

    return (
        <img
            src={src}
            alt={`Karakter ${characterId}`}
            draggable={false}
            onError={() => setImgError(true)}
            className={`select-none object-contain ${!animated && isTalking ? 'scale-[1.03]' : 'scale-100'
                } ${className}`}
        />
    )
}