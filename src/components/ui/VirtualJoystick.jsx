import { useRef, useState } from 'react'

export default function VirtualJoystick({
    size = 86,
    disabled = false,
    onMove,
}) {
    const baseRef = useRef(null)
    const activePointerId = useRef(null)
    const [knob, setKnob] = useState({ x: 0, y: 0 })
    const maxRadius = size / 2 - 16

    const updateFromPointer = (clientX, clientY) => {
        const el = baseRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        // Kompensasi scale dari StageFrame agar koordinat sentuh akurat di HP & Laptop
        const renderScale = rect.width / size || 1

        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2

        let dx = (clientX - cx) / renderScale
        let dy = (clientY - cy) / renderScale
        const dist = Math.hypot(dx, dy)

        if (dist > maxRadius) {
            dx = (dx / dist) * maxRadius
            dy = (dy / dist) * maxRadius
        }

        setKnob({ x: dx, y: dy })
        onMove?.({ x: dx / maxRadius, y: dy / maxRadius })
    }

    const handlePointerDown = (e) => {
        if (disabled) return
        e.stopPropagation()
        activePointerId.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        updateFromPointer(e.clientX, e.clientY)
    }

    const handlePointerMove = (e) => {
        if (disabled || activePointerId.current !== e.pointerId) return
        updateFromPointer(e.clientX, e.clientY)
    }

    const handlePointerUp = (e) => {
        if (activePointerId.current !== e.pointerId) return
        activePointerId.current = null
        setKnob({ x: 0, y: 0 })
        onMove?.({ x: 0, y: 0 })
    }

    return (
        <div
            ref={baseRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ width: `${size}px`, height: `${size}px`, touchAction: 'none' }}
            className={`relative rounded-full border-2 border-white/30 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center shadow-lg transition-opacity ${disabled ? 'opacity-40 pointer-events-none' : 'opacity-100 cursor-grab active:cursor-grabbing'
                }`}
        >
            <div className="w-10 h-10 rounded-full border border-white/15 pointer-events-none" />
            <div
                style={{
                    transform: `translate(${knob.x}px, ${knob.y}px)`,
                }}
                className="absolute w-9 h-9 rounded-full bg-amber-400 border-2 border-white shadow-md pointer-events-none"
            />
        </div>
    )
}