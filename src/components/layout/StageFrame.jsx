import { useEffect, useState } from 'react'

const VIRTUAL_W = 1280
const VIRTUAL_H = 720

export default function StageFrame({ children, className = '' }) {
    const [viewport, setViewport] = useState(() => ({
        w: typeof window !== 'undefined' ? window.innerWidth : VIRTUAL_W,
        h: typeof window !== 'undefined' ? window.innerHeight : VIRTUAL_H,
    }))

    useEffect(() => {
        const update = () => {
            setViewport({ w: window.innerWidth, h: window.innerHeight })
        }
        window.addEventListener('resize', update)
        window.addEventListener('orientationchange', update)
        return () => {
            window.removeEventListener('resize', update)
            window.removeEventListener('orientationchange', update)
        }
    }, [])

    const scale = Math.min(viewport.w / VIRTUAL_W, viewport.h / VIRTUAL_H)
    const scaledW = Math.round(VIRTUAL_W * scale)
    const scaledH = Math.round(VIRTUAL_H * scale)
    const isPortrait = viewport.h > viewport.w && viewport.w < 768

    return (
        <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center overflow-hidden select-none">
            <div
                style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
                className="relative overflow-hidden shadow-2xl"
            >
                <div
                    style={{
                        width: `${VIRTUAL_W}px`,
                        height: `${VIRTUAL_H}px`,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                    }}
                    className={`relative overflow-hidden ${className}`}
                >
                    {children}
                </div>
            </div>

            {isPortrait && (
                <p className="mt-3 px-3 py-1 rounded-full bg-white/10 text-white/75 text-[11px] font-semibold">
                    Putar HP ke posisi mendatar (landscape) agar tampilan penuh.
                </p>
            )}
        </div>
    )
}