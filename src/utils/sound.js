let audioCtx = null

function getContext() {
    if (typeof window === 'undefined') return null
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return null
    if (!audioCtx) {
        try {
            audioCtx = new Ctx()
        } catch {
            return null
        }
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {})
    }
    return audioCtx
}

function playTone(freq, duration, type, volume, delay = 0) {
    const ctx = getContext()
    if (!ctx) return
    try {
        const now = ctx.currentTime + delay
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(freq, now)
        gain.gain.setValueAtTime(0.001, now)
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.015)
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + duration + 0.02)
    } catch {
        // Abaikan jika browser memblokir autoplay audio
    }
}

export function playSound(kind, muted = false) {
    if (muted) return
    if (kind === 'click') {
        playTone(520, 0.07, 'sine', 0.06)
    } else if (kind === 'correct') {
        playTone(523.25, 0.12, 'triangle', 0.09, 0)
        playTone(659.25, 0.16, 'triangle', 0.09, 0.09)
    } else if (kind === 'wrong') {
        playTone(240, 0.14, 'sawtooth', 0.05, 0)
        playTone(195, 0.18, 'sawtooth', 0.05, 0.1)
    } else if (kind === 'success') {
        playTone(523.25, 0.12, 'triangle', 0.09, 0)
        playTone(659.25, 0.12, 'triangle', 0.09, 0.1)
        playTone(783.99, 0.22, 'triangle', 0.1, 0.2)
    }
}