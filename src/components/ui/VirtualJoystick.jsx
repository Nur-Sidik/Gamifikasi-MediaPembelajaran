import { useRef, useState } from 'react'

export default function VirtualJoystick({ onMove, size = 96 }) {
    const baseRef = useRef(null)
    const [knob, setKnob] = useState({ x: 0, y: 0 })
    const activeIdRef = useRef(null)

    const maxRadius = size / 2 - 16

    const updateFromPointer = (clientX, clientY) => {
        const rect = baseRef.current?.getBoundingClientRect()
        if (!rect) return

        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const rawX = clientX - centerX
        const rawY = clientY - centerY
        const dist = Math.hypot(rawX, rawY)

        const clampedDist = Math.min(dist, maxRadius)
        const angle = Math.atan2(rawY, rawX)
        const offsetX = dist === 0 ? 0 : Math.cos(angle) * clampedDist
        const offsetY = dist === 0 ? 0 : Math.sin(angle) * clampedDist

        setKnob({ x: offsetX, y: offsetY })

        // Kirim vektor arah ter-normalisasi (-1 sampai 1)
        onMove?.({
            x: maxRadius ? offsetX / maxRadius : 0,
            y: maxRadius ? offsetY / maxRadius : 0,
        })
    }

    const handlePointerDown = (e) => {
        e.stopPropagation()
        activeIdRef.current = e.pointerId
        e.currentTarget.setPointerCapture?.(e.pointerId)
        updateFromPointer(e.clientX, e.clientY)
    }

    const handlePointerMove = (e) => {
        if (activeIdRef.current !== e.pointerId) return
        e.stopPropagation()
        updateFromPointer(e.clientX, e.clientY)
    }

    const handlePointerEnd = (e) => {
        if (activeIdRef.current !== e.pointerId) return
        e.stopPropagation()
        activeIdRef.current = null
        setKnob({ x: 0, y: 0 })
        onMove?.({ x: 0, y: 0 })
    }

    return (
        <div
            ref={baseRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            style={{ width: size, height: size, touchAction: 'none' }}
            className="relative rounded-full bg-slate-950/45 border-2 border-white/30 backdrop-blur-sm flex items-center justify-center shadow-xl select-none"
        >
            {/* Tanda arah halus */}
            <div className="absolute inset-2 rounded-full border border-white/15 pointer-events-none" />

            {/* Tuas analog tengah */}
            <div
                style={{
                    transform: `translate(${knob.x}px, ${knob.y}px)`,
                }}
                className="w-10 h-10 rounded-full bg-amber-400/90 border-2 border-white shadow-lg pointer-events-none transition-transform duration-75"
            />
        </div>
    )
}