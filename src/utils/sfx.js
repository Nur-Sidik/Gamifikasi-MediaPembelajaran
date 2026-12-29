let audioCtx = null;
let isMuted = false;

const getCtx = () => {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioCtx = new AudioContext();
    }
    return audioCtx;
};

export const setMuted = (value) => {
    isMuted = Boolean(value);
};

export const getMuted = () => isMuted;

const playTone = (freq, duration, type = 'sine', endFreq = null, volume = 0.15) => {
    if (isMuted) return;
    const ctx = getCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);
    }
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
};

export const sfx = {
    click: () => playTone(520, 0.06, 'triangle', 640, 0.08),
    attack: () => playTone(420, 0.18, 'sawtooth', 120, 0.14),
    hit: () => playTone(160, 0.22, 'square', 60, 0.16),
    combo: () => {
        playTone(523, 0.09, 'triangle', null, 0.12);
        setTimeout(() => playTone(659, 0.12, 'triangle', null, 0.14), 70);
    },
    wrong: () => playTone(210, 0.28, 'sawtooth', 110, 0.14),
    victory: () => {
        [523, 659, 784, 1046].forEach((f, i) => {
            setTimeout(() => playTone(f, 0.22, 'triangle', null, 0.15), i * 110);
        });
    },
};