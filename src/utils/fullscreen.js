export async function enterFullscreenLandscape() {
    const docEl = document.documentElement
    try {
        if (!document.fullscreenElement && docEl.requestFullscreen) {
            await docEl.requestFullscreen()
        } else if (!document.webkitFullscreenElement && docEl.webkitRequestFullscreen) {
            await docEl.webkitRequestFullscreen()
        }
    } catch {
        // Abaikan jika browser menolak fullscreen
    }

    try {
        if (window.screen?.orientation?.lock) {
            await window.screen.orientation.lock('landscape')
        }
    } catch {
        // iOS Safari / desktop biasanya tidak mendukung lock orientation
    }
}

export async function exitFullscreenSafe() {
    try {
        if (document.fullscreenElement && document.exitFullscreen) {
            await document.exitFullscreen()
        }
        if (window.screen?.orientation?.unlock) {
            window.screen.orientation.unlock()
        }
    } catch {
        // Abaikan
    }
}