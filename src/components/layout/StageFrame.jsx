import { useEffect, useState } from 'react'

export default function StageFrame({ children, className = '' }) {
    const [layout, setLayout] = useState({ isPortrait: false, width: 0, height: 0 })

    useEffect(() => {
        const updateSize = () => {
            const vw = window.innerWidth
            const vh = window.innerHeight
            const isPortrait = vh > vw && vw < 768

            if (isPortrait) {
                setLayout({ isPortrait: true, width: vw, height: vh })
                return
            }

            // Landscape / tablet / desktop / IFP: kunci rasio 16:9
            const ratio = 16 / 9
            let width = vw
            let height = vw / ratio

            if (height > vh) {
                height = vh
                width = vh * ratio
            }

            setLayout({
                isPortrait: false,
                width: Math.floor(width),
                height: Math.floor(height),
            })
        }

        updateSize()
        window.addEventListener('resize', updateSize)
        return () => window.removeEventListener('resize', updateSize)
    }, [])

    return (
        <div className="w-full h-full bg-slate-950 flex items-center justify-center overflow-hidden">
            <div
                style={{
                    width: layout.isPortrait
                        ? '100%'
                        : layout.width
                            ? `${layout.width}px`
                            : '100%',
                    height: layout.isPortrait
                        ? '100%'
                        : layout.height
                            ? `${layout.height}px`
                            : '100%',
                }}
                className={`relative overflow-hidden shadow-2xl ${className}`}
            >
                {children}
            </div>
        </div>
    )
}