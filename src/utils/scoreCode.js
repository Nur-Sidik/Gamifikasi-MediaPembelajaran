const SALT = 'GV26'

// Hanya izinkan huruf/angka tanpa spasi dan tanpa titik, maksimal 12 karakter
export function sanitizePlayerName(raw = '') {
    return String(raw)
        .replace(/[^a-zA-Z0-9]/g, '')
        .slice(0, 12)
}

export function computeScoreChecksum(name, evalScore, score, badgeCount) {
    const cleanName = sanitizePlayerName(name).toUpperCase()
    const payload = `${cleanName}.${evalScore}.${score}.${badgeCount}.${SALT}`
    let hash = 2166136261
    for (let i = 0; i < payload.length; i += 1) {
        hash ^= payload.charCodeAt(i)
        hash = Math.imul(hash, 16777619)
    }
    // Checksum pendek 4 karakter (base36 huruf besar)
    return (hash >>> 0).toString(36).toUpperCase().slice(-4).padStart(4, '0')
}

export function createScoreCode(name, evalScore, score, badgeCount) {
    const cleanName = sanitizePlayerName(name).toUpperCase() || 'PEMAIN'
    const e = Math.max(0, Math.round(Number(evalScore) || 0))
    const p = Math.max(0, Math.round(Number(score) || 0))
    const b = Math.max(0, Math.round(Number(badgeCount) || 0))
    const check = computeScoreChecksum(cleanName, e, p, b)
    return `${cleanName}.${e}.${p}.${b}.${check}`
}

export function parseAndVerifyScoreCode(rawCode = '') {
    const trimmed = String(rawCode).trim().toUpperCase()
    const parts = trimmed.split('.')

    if (parts.length !== 5) {
        return {
            valid: false,
            error: 'Format harus: NAMA.SKOREVALUASI.POIN.JUMLAHLENCANA.CEK',
        }
    }

    const [name, evalStr, scoreStr, badgeStr, check] = parts

    if (!/^[A-Z0-9]{1,12}$/.test(name)) {
        return {
            valid: false,
            error: 'Nama panggilan hanya boleh huruf/angka (maks. 12 karakter).',
        }
    }

    if (!/^\d+$/.test(evalStr) || !/^\d+$/.test(scoreStr) || !/^\d+$/.test(badgeStr)) {
        return {
            valid: false,
            error: 'Skor evaluasi, poin, dan jumlah lencana harus berupa angka.',
        }
    }

    const evalScore = Number(evalStr)
    const score = Number(scoreStr)
    const badgeCount = Number(badgeStr)
    const expectedCheck = computeScoreChecksum(name, evalScore, score, badgeCount)

    if (check !== expectedCheck) {
        return {
            valid: false,
            error: 'Kode Skor tidak valid (checksum salah). Periksa kembali ketikanmu.',
        }
    }

    return {
        valid: true,
        entry: {
            name,
            evalScore,
            score,
            badgeCount,
            updatedAt: Date.now(),
        },
    }
}

export function sortLeaderboard(list = []) {
    return [...list].sort((a, b) => {
        if (b.evalScore !== a.evalScore) return b.evalScore - a.evalScore
        if (b.score !== a.score) return b.score - a.score
        if (b.badgeCount !== a.badgeCount) return b.badgeCount - a.badgeCount
        return (a.name || '').localeCompare(b.name || '')
    })
}