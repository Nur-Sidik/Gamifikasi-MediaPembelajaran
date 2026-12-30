import { useEffect, useState } from 'react'
import { RotateCw } from 'lucide-react'

const VIRTUAL_W = 1280
const VIRTUAL_H = 720

function readViewport() {
    if (typeof window === 'undefined') return { w: VIRTUAL_W, h: VIRTUAL_H }
    const vv = window.visualViewport
    return {
        w: vv ? vv.width : document.documentElement.clientWidth || window.innerWidth,
        h: vv ? vv.height : document.documentElement.clientHeight || window.innerHeight,
    }
}

export default function StageFrame({ children, className = '' }) {
    const [viewport, setViewport] = useState(readViewport)

    useEffect(() => {
        const update = () => setViewport(readViewport())
        update()
        window.addEventListener('resize', update)
        window.addEventListener('orientationchange', update)
        window.visualViewport?.addEventListener('resize', update)
        window.visualViewport?.addEventListener('scroll', update)
        return () => {
            window.removeEventListener('resize', update)
            window.removeEventListener('orientationchange', update)
            window.visualViewport?.removeEventListener('resize', update)
            window.visualViewport?.removeEventListener('scroll', update)
        }
    }, [])

    const scale = Math.min(viewport.w / VIRTUAL_W, viewport.h / VIRTUAL_H)
    const scaledW = Math.round(VIRTUAL_W * scale)
    const scaledH = Math.round(VIRTUAL_H * scale)
    const isPortrait = viewport.h > viewport.w && viewport.w < 900

    return (
        <div
            className="fixed inset-0 h-[100dvh] w-[100dvw] bg-slate-950 flex items-center justify-center overflow-hidden select-none"
            style={{
                paddingLeft: 'env(safe-area-inset-left)',
                paddingRight: 'env(safe-area-inset-right)',
                touchAction: 'manipulation',
            }}
        >
            <div
                style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
                className="relative overflow-hidden shadow-2xl shrink-0"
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
                <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full border border-amber-300/60 bg-slate-950/90 px-4 py-2 text-xs font-extrabold text-amber-200 shadow-2xl backdrop-blur-md whitespace-nowrap">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>Putar HP ke posisi mendatar (landscape) agar tampilan penuh.</span>
                </div>
            )}
        </div>
    )
}