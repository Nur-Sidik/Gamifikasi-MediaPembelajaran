import { useEffect, useState } from 'react';
import IndicatorHud from '../ui/IndicatorHud';
import HeartBar from '../ui/HeartBar';
import { KB_INDICATORS, PK_INDICATORS } from '../../data/indicators';
import { getMuted, setMuted, sfx } from '../../utils/sfx';

export default function BattleArena({
    playerName = 'Dika',
    regionTitle = 'Wilayah 1: Banten — Gerbang Kubus',
    monsterName = 'Slime Kubik',
    questions = [],
    heroSprites = {
        ready: '/characters/male_ready.webp',
        attack: '/characters/male_attack.webp',
        victory: '/characters/male_victory.webp',
    },
    monsterSprites = {
        idle: '/characters/kubus_idle.webp',
        hit: '/characters/kubus_hit.webp',
        defeated: '/characters/kubus_defeated.webp',
    },
    bgImage = '/maps/banten_arena.webp',
    onFinish,
    onBackToMap,
}) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [selected, setSelected] = useState(null);
    const [heroHp, setHeroHp] = useState(100);
    const [monsterHp, setMonsterHp] = useState(100);
    const [hearts, setHearts] = useState(5);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [showHint, setShowHint] = useState(false);
    const [muted, setMutedState] = useState(getMuted());

    const [heroPose, setHeroPose] = useState('ready');
    const [monsterPose, setMonsterPose] = useState('idle');
    const [showBeam, setShowBeam] = useState(false);
    const [floatingText, setFloatingText] = useState(null);
    const [shakeArena, setShakeArena] = useState(false);
    const [completedPkIds, setCompletedPkIds] = useState([]);
    const [kbSignals, setKbSignals] = useState({
        senang: false,
        tertarik: false,
        perhatian: false,
        terlibat: true,
    });

    const isVictory = monsterHp <= 0 || currentIdx >= questions.length;
    const activeQ = questions[currentIdx] || questions[0];
    const activePk = PK_INDICATORS.find((p) => p.id === (activeQ?.indicatorId ?? 1));

    useEffect(() => {
        if (isVictory) return;
        if (timeLeft <= 0) return;
        const timer = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
        return () => clearInterval(timer);
    }, [timeLeft, isVictory]);

    const toggleMute = () => {
        const next = !muted;
        setMuted(next);
        setMutedState(next);
    };

    const handleSubmit = () => {
        if (selected === null || isVictory) return;
        sfx.click();

        const isCorrect = selected === activeQ.correctIndex;
        const dmg = Math.ceil(100 / Math.max(1, questions.length));

        if (isCorrect) {
            const nextCombo = combo + 1;
            const bonus = nextCombo >= 2 ? 20 : 0;
            const gained = 30 + bonus;

            setHeroPose('attack');
            setShowBeam(true);
            setShakeArena(true);
            setMonsterPose('hit');
            sfx.attack();
            if (nextCombo >= 2) sfx.combo();

            setFloatingText({ text: `-${dmg} HP`, sub: `+${gained} Poin! COMBO x${nextCombo}`, type: 'hit' });
            setScore((s) => s + gained);
            setCombo(nextCombo);
            setCompletedPkIds((prev) =>
                prev.includes(activeQ.indicatorId) ? prev : [...prev, activeQ.indicatorId]
            );
            setKbSignals((prev) => ({
                ...prev,
                senang: true,
                perhatian: timeLeft > 5 || prev.perhatian,
                terlibat: true,
            }));

            setMonsterHp((hp) => {
                const nextHp = Math.max(0, hp - dmg);
                if (nextHp <= 0) {
                    setTimeout(() => {
                        setMonsterPose('defeated');
                        setHeroPose('victory');
                        setKbSignals((prev) => ({ ...prev, tertarik: true }));
                        sfx.victory();
                    }, 550);
                }
                return nextHp;
            });

            setTimeout(() => {
                setShowBeam(false);
                setShakeArena(false);
                setFloatingText(null);
                if (currentIdx + 1 < questions.length && monsterHp - dmg > 0) {
                    setHeroPose('ready');
                    setMonsterPose('idle');
                    setCurrentIdx((i) => i + 1);
                    setSelected(null);
                    setShowHint(false);
                    setTimeLeft(30);
                }
            }, 900);
        } else {
            sfx.wrong();
            setCombo(0);
            setShakeArena(true);
            setHeroHp((hp) => Math.max(0, hp - 20));
            setHearts((h) => Math.max(0, h - 1));
            setFloatingText({ text: 'SALAH!', sub: 'Coba amati sifat bangunnya lagi!', type: 'miss' });

            setTimeout(() => {
                setShakeArena(false);
                setFloatingText(null);
            }, 850);
        }
    };

    return (
        <div className="relative h-screen w-screen overflow-hidden bg-slate-950 text-white select-none">
            {/* Layer 0: Background */}
            <img
                src={bgImage}
                alt="Arena"
                className="absolute inset-0 h-full w-full object-cover"
                onError={(e) => {
                    e.currentTarget.style.display = 'none';
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-900/30 to-slate-950/85" />

            {/* Main Content */}
            <div className={`relative z-10 flex h-full flex-col justify-between p-4 ${shakeArena ? 'animate-battle-shake' : ''}`}>
                {/* Layer 1: Top HUD */}
                <div className="flex items-start justify-between gap-4">
                    <div className="rounded-2xl border border-amber-300/30 bg-slate-900/80 px-4 py-2 backdrop-blur-md">
                        <div className="text-sm font-bold text-amber-200">{playerName} • Kelas IX</div>
                        <HeartBar hearts={hearts} maxHearts={5} />
                        <div className="mt-1 text-xs font-semibold text-slate-200">
                            ⭐ {score} Poin | {regionTitle}
                        </div>
                    </div>

                    <IndicatorHud
                        activePkId={activeQ?.indicatorId ?? 1}
                        completedPkIds={completedPkIds}
                        rmePhase={activeQ?.rmePhase ?? 'Use of Context'}
                    />

                    <div className="flex flex-col items-end gap-1.5">
                        <div className="rounded-2xl border border-emerald-400/40 bg-slate-900/80 px-3 py-2 text-right backdrop-blur-md">
                            <div className="text-xs font-bold text-emerald-300">Ketertarikan Belajar (KB)</div>
                            <div className="text-[11px] text-slate-200">
                                {combo >= 2 ? 'Sangat Aktif (Antusias)' : 'Aktif & Terlibat'}
                            </div>
                        </div>
                        <button
                            onClick={toggleMute}
                            className="rounded-lg border border-slate-600 bg-slate-800/80 px-2.5 py-1 text-xs font-semibold hover:bg-slate-700"
                        >
                            {muted ? '🔇 Audio Mati' : '🔊 Audio Hidup'}
                        </button>
                    </div>
                </div>

                {/* Layer 2: Battle Stage */}
                <div className="relative flex flex-1 items-center justify-between px-8 md:px-16">
                    {/* Hero */}
                    <div className="flex flex-col items-center">
                        <div className="mb-2 w-40 rounded-lg border border-emerald-400/50 bg-slate-900/85 p-1.5 text-center">
                            <div className="text-xs font-bold">{playerName} (Hero)</div>
                            <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-700">
                                <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${heroHp}%` }} />
                            </div>
                            <div className="text-[10px] text-emerald-200">HP: {heroHp}/100</div>
                        </div>
                        <img
                            src={heroSprites[heroPose]}
                            alt="Hero"
                            className={`h-52 object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)] ${heroPose === 'ready' ? 'animate-idle-bob' : ''
                                }`}
                        />
                    </div>

                    {/* Attack Beam & Floating Damage */}
                    {showBeam && (
                        <div className="pointer-events-none absolute left-[24%] right-[24%] top-1/2 h-3 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-300 via-white to-amber-300 shadow-[0_0_24px_rgba(56,189,248,0.9)] animate-beam-shoot" />
                    )}
                    {floatingText && (
                        <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 text-center animate-float-damage">
                            <div
                                className={`text-4xl font-black drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] ${floatingText.type === 'hit' ? 'text-amber-300' : 'text-rose-400'
                                    }`}
                            >
                                {floatingText.text}
                            </div>
                            <div className="text-sm font-bold text-white drop-shadow">{floatingText.sub}</div>
                        </div>
                    )}

                    {/* Monster */}
                    <div className="flex flex-col items-center">
                        <div className="mb-2 w-44 rounded-lg border border-rose-400/50 bg-slate-900/85 p-1.5 text-center">
                            <div className="text-xs font-bold">{monsterName}</div>
                            <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-700">
                                <div className="h-full bg-rose-500 transition-all duration-300" style={{ width: `${monsterHp}%` }} />
                            </div>
                            <div className="text-[10px] text-rose-200">HP: {monsterHp}/100</div>
                        </div>
                        <img
                            src={monsterSprites[monsterPose]}
                            alt={monsterName}
                            className={`h-52 object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)] ${monsterPose === 'idle' ? 'animate-idle-bob' : ''
                                }`}
                        />
                    </div>
                </div>

                {/* Layer 3 & 4: Panel Soal atau Panel Kemenangan (KB) */}
                {!isVictory ? (
                    <div className="rounded-2xl border-2 border-amber-400/50 bg-slate-900/85 p-4 backdrop-blur-md shadow-2xl">
                        <div className="mb-2 flex items-center justify-between border-b border-slate-700 pb-2">
                            <div className="rounded-md bg-purple-700/80 px-2.5 py-0.5 text-xs font-bold text-purple-100">
                                INDIKATOR PK {activePk?.id}/5: {activePk?.full.toUpperCase()}
                            </div>
                            <div className="text-xs font-bold text-amber-300">Waktu: {timeLeft} detik</div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                            <div className="md:col-span-3">
                                <p className="mb-3 text-base font-semibold text-white">{activeQ?.prompt}</p>
                                <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
                                    {activeQ?.options?.map((opt, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                sfx.click();
                                                setSelected(idx);
                                            }}
                                            className={`rounded-xl border-2 p-2.5 text-left transition-all ${selected === idx
                                                    ? 'border-amber-400 bg-amber-500/25 shadow-md'
                                                    : 'border-slate-700 bg-slate-800/80 hover:border-cyan-400/60'
                                                }`}
                                        >
                                            <div className="text-xs font-black text-amber-300">{String.fromCharCode(65 + idx)}.</div>
                                            <div className="mt-0.5 text-sm font-bold text-white">{opt.label}</div>
                                            {opt.sub && <div className="text-[11px] text-slate-300">{opt.sub}</div>}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col justify-between gap-2">
                                <button
                                    onClick={handleSubmit}
                                    disabled={selected === null}
                                    className="rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 py-3 text-sm font-black text-slate-950 shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    ⚔️ SERANG!
                                </button>
                                <button
                                    onClick={() => {
                                        sfx.click();
                                        setShowHint((v) => !v);
                                        setKbSignals((prev) => ({ ...prev, perhatian: true }));
                                    }}
                                    className="rounded-xl border border-indigo-400/50 bg-indigo-900/60 py-2 text-xs font-bold text-indigo-100 hover:bg-indigo-800/70"
                                >
                                    ✨ Petunjuk Peri Lila
                                </button>
                                <button
                                    onClick={onBackToMap}
                                    className="rounded-xl border border-slate-600 bg-slate-800 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                                >
                                    Kembali ke Peta
                                </button>
                            </div>
                        </div>

                        {showHint && (
                            <div className="mt-2 rounded-lg border border-indigo-400/40 bg-indigo-950/80 px-3 py-1.5 text-xs text-indigo-100">
                                <strong>Peri Lila:</strong> {activeQ?.hint}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 rounded-2xl border-2 border-emerald-400/60 bg-slate-900/90 p-5 backdrop-blur-md md:grid-cols-3">
                        <div className="md:col-span-2">
                            <div className="text-lg font-black text-emerald-300">MENANG! {monsterName} Berhasil Dikalahkan!</div>
                            <p className="mt-1 text-sm text-slate-100">
                                Peri Lila: "Keren banget, {playerName}! Kamu sudah menuntaskan tantangan Kubus dan bikin warga Banten
                                senang. Siap lanjut ke wilayah berikutnya?"
                            </p>
                            <div className="mt-4 flex gap-3">
                                <button
                                    onClick={() => onFinish?.({ score, completedPkIds, kbSignals })}
                                    className="rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-2.5 text-sm font-black text-slate-950"
                                >
                                    LANJUT PETUALANGAN ▶
                                </button>
                                <button
                                    onClick={onBackToMap}
                                    className="rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-200"
                                >
                                    Kembali ke Peta
                                </button>
                            </div>
                        </div>

                        <div className="rounded-xl border border-emerald-400/40 bg-slate-950/70 p-3">
                            <div className="mb-2 text-xs font-bold text-emerald-300">PANEL KETERTARIKAN BELAJAR (KB)</div>
                            <ul className="space-y-1.5 text-xs">
                                {KB_INDICATORS.map((kb) => (
                                    <li key={kb.id} className="flex items-start gap-2">
                                        <span className={kbSignals[kb.id] ? 'text-emerald-400' : 'text-slate-500'}>
                                            {kbSignals[kb.id] ? '✓' : '○'}
                                        </span>
                                        <div>
                                            <div className="font-bold text-white">{kb.label}</div>
                                            <div className="text-[11px] text-slate-300">{kb.desc}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}