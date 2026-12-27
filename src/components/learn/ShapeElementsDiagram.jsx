function pts(map, names) {
    return names.map((n) => map[n].join(',')).join(' ')
}

function VertexLabels({ vertices, active, labelOffsets = {} }) {
    return Object.entries(vertices).map(([label, [x, y]]) => {
        const [dx, dy] = labelOffsets[label] || [0, -10]
        return (
            <g key={label}>
                <circle
                    cx={x}
                    cy={y}
                    r={active ? 8 : 4.5}
                    fill={active ? '#34d399' : '#fde047'}
                    stroke="#0f172a"
                    strokeWidth="2"
                />
                <text
                    x={x + dx}
                    y={y + dy}
                    textAnchor="middle"
                    fill={active ? '#6ee7b7' : '#ffffff'}
                    fontSize="18"
                    fontWeight="800"
                >
                    {label}
                </text>
            </g>
        )
    })
}

function BoxDiagram({ isBalok = false, activeElement = null }) {
    const V = isBalok
        ? {
              A: [45, 200],
              B: [235, 200],
              C: [298, 152],
              D: [108, 152],
              E: [45, 98],
              F: [235, 98],
              G: [298, 50],
              H: [108, 50],
          }
        : {
              A: [70, 210],
              B: [210, 210],
              C: [275, 160],
              D: [135, 160],
              E: [70, 75],
              F: [210, 75],
              G: [275, 25],
              H: [135, 25],
          }

    const OFFSETS = {
        A: [-16, 18], B: [14, 18], C: [16, 12], D: [-16, -6],
        E: [-16, -6], F: [14, -8], G: [16, -6], H: [-16, -6],
    }

    const frontEdges = [
        { a: 'A', b: 'B', group: 'p' },
        { a: 'D', b: 'C', group: 'p', back: true },
        { a: 'E', b: 'F', group: 'p' },
        { a: 'H', b: 'G', group: 'p' },
        { a: 'B', b: 'C', group: 'l' },
        { a: 'A', b: 'D', group: 'l', back: true },
        { a: 'F', b: 'G', group: 'l' },
        { a: 'E', b: 'H', group: 'l' },
        { a: 'A', b: 'E', group: 't' },
        { a: 'B', b: 'F', group: 't' },
        { a: 'C', b: 'G', group: 't' },
        { a: 'D', b: 'H', group: 't', back: true },
    ]

    const diagBidang = [
        ['A', 'C'], ['B', 'D'], ['E', 'G'], ['F', 'H'],
        ['A', 'F'], ['B', 'E'], ['B', 'G'], ['C', 'F'],
        ['C', 'H'], ['D', 'G'], ['A', 'H'], ['D', 'E'],
    ]

    const diagRuang = [['A', 'G'], ['B', 'H'], ['C', 'E'], ['D', 'F']]

    const isSisi = activeElement === 'sisi'
    const isRusuk = activeElement === 'rusuk'
    const isTitik = activeElement === 'titik'
    const isDiagBidang = activeElement === 'diag_bidang'
    const isDiagRuang = activeElement === 'diag_ruang'
    const isBidangDiag = activeElement === 'bidang_diag'

    const edgeColor = (group, back) => {
        if (!isRusuk) return back ? 'rgba(255,255,255,0.55)' : '#ffffff'
        if (!isBalok) return '#fbbf24'
        if (group === 'p') return '#fbbf24' // Panjang (kuning)
        if (group === 'l') return '#34d399' // Lebar (hijau)
        return '#38bdf8' // Tinggi (biru)
    }

    return (
        <div className="flex flex-col items-center w-full">
            <svg viewBox="0 0 345 245" className="w-full max-w-[390px] h-auto select-none">
                {isBidangDiag && (
                    <>
                        <polygon points={pts(V, ['A', 'C', 'G', 'E'])} fill="rgba(251,191,36,0.3)" stroke="#fbbf24" strokeWidth="2.5" />
                        <polygon points={pts(V, ['B', 'D', 'H', 'F'])} fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="2.5" />
                    </>
                )}

                {isSisi && (
                    <>
                        <polygon points={pts(V, ['A', 'B', 'F', 'E'])} fill="rgba(56,189,248,0.38)" stroke="#38bdf8" strokeWidth="2" />
                        <polygon points={pts(V, ['B', 'C', 'G', 'F'])} fill="rgba(16,185,129,0.35)" stroke="#34d399" strokeWidth="2" />
                        <polygon points={pts(V, ['E', 'F', 'G', 'H'])} fill="rgba(251,191,36,0.35)" stroke="#fbbf24" strokeWidth="2" />
                    </>
                )}

                {frontEdges.map(({ a, b, group, back }) => (
                    <line
                        key={`${a}${b}`}
                        x1={V[a][0]}
                        y1={V[a][1]}
                        x2={V[b][0]}
                        y2={V[b][1]}
                        stroke={edgeColor(group, back)}
                        strokeWidth={isRusuk ? (back ? '4.8' : '5.5') : back ? '2.2' : '2.6'}
                        strokeDasharray={back ? '7 5' : undefined}
                        strokeLinecap="round"
                    />
                ))}

                {isDiagBidang &&
                    diagBidang.map(([a, b]) => (
                        <line
                            key={`${a}${b}`}
                            x1={V[a][0]}
                            y1={V[a][1]}
                            x2={V[b][0]}
                            y2={V[b][1]}
                            stroke="#38bdf8"
                            strokeWidth="2.6"
                            strokeDasharray="5 3"
                        />
                    ))}

                {isDiagRuang &&
                    diagRuang.map(([a, b]) => (
                        <line
                            key={`${a}${b}`}
                            x1={V[a][0]}
                            y1={V[a][1]}
                            x2={V[b][0]}
                            y2={V[b][1]}
                            stroke="#fb7185"
                            strokeWidth="3.8"
                        />
                    ))}

                <VertexLabels vertices={V} active={isTitik} labelOffsets={OFFSETS} />
            </svg>

            {isBalok && isRusuk && (
                <div className="flex flex-wrap justify-center gap-2 mt-1 text-base font-extrabold">
                    <span className="px-2.5 py-0.5 rounded bg-amber-400/20 text-amber-300">p: AB, DC, EF, HG</span>
                    <span className="px-2.5 py-0.5 rounded bg-emerald-400/20 text-emerald-300">l: BC, AD, FG, EH</span>
                    <span className="px-2.5 py-0.5 rounded bg-sky-400/20 text-sky-300">t: AE, BF, CG, DH</span>
                </div>
            )}
        </div>
    )
}

function PrismaDiagram({ activeElement = null }) {
    const V = {
        A: [80, 200],
        B: [255, 200],
        C: [168, 148],
        D: [80, 72],
        E: [255, 72],
        F: [168, 22],
    }

    const OFFSETS = {
        A: [-16, 16], B: [16, 16], C: [16, -6],
        D: [-16, -6], E: [16, -6], F: [0, -12],
    }

    const edges = [
        ['A', 'B', false], ['D', 'E', false], ['E', 'F', false], ['F', 'D', false],
        ['A', 'D', false], ['B', 'E', false],
        ['A', 'C', true], ['B', 'C', true], ['C', 'F', true],
    ]

    const diagBidang = [['A', 'E'], ['B', 'D'], ['B', 'F'], ['C', 'E'], ['C', 'D'], ['A', 'F']]

    const isSisi = activeElement === 'sisi'
    const isRusuk = activeElement === 'rusuk'
    const isTitik = activeElement === 'titik'
    const isDiagBidang = activeElement === 'diag_bidang'

    return (
        <svg viewBox="0 0 345 240" className="w-full max-w-[390px] h-auto select-none">
            {isSisi && (
                <>
                    <polygon points={pts(V, ['D', 'E', 'F'])} fill="rgba(56,189,248,0.42)" stroke="#38bdf8" strokeWidth="2" />
                    <polygon points={pts(V, ['A', 'B', 'C'])} fill="rgba(56,189,248,0.25)" stroke="#38bdf8" strokeWidth="2" />
                    <polygon points={pts(V, ['A', 'B', 'E', 'D'])} fill="rgba(251,191,36,0.32)" stroke="#fbbf24" strokeWidth="2" />
                </>
            )}

            {edges.map(([a, b, back]) => (
                <line
                    key={`${a}${b}`}
                    x1={V[a][0]}
                    y1={V[a][1]}
                    x2={V[b][0]}
                    y2={V[b][1]}
                    stroke={isRusuk ? '#fbbf24' : back ? 'rgba(255,255,255,0.55)' : '#ffffff'}
                    strokeWidth={isRusuk ? '5' : back ? '2.2' : '2.6'}
                    strokeDasharray={back ? '7 5' : undefined}
                    strokeLinecap="round"
                />
            ))}

            {isDiagBidang &&
                diagBidang.map(([a, b]) => (
                    <line
                        key={`${a}${b}`}
                        x1={V[a][0]}
                        y1={V[a][1]}
                        x2={V[b][0]}
                        y2={V[b][1]}
                        stroke="#38bdf8"
                        strokeWidth="2.8"
                        strokeDasharray="5 3"
                    />
                ))}

            <VertexLabels vertices={V} active={isTitik} labelOffsets={OFFSETS} />
        </svg>
    )
}

function Limas3Diagram({ activeElement = null }) {
    const V = {
        T: [172, 34],
        A: [72, 198],
        B: [216, 214],
        C: [278, 152],
    }

    const OFFSETS = {
        T: [0, -14], A: [-16, 16], B: [0, 22], C: [18, 6],
    }

    const edges = [
        ['A', 'B', false], ['B', 'C', false],
        ['T', 'A', false], ['T', 'B', false], ['T', 'C', false],
        ['A', 'C', true],
    ]

    const isSisi = activeElement === 'sisi'
    const isRusuk = activeElement === 'rusuk'
    const isTitik = activeElement === 'titik'

    return (
        <svg viewBox="0 0 345 245" className="w-full max-w-[390px] h-auto select-none">
            {isSisi && (
                <>
                    <polygon points={pts(V, ['T', 'A', 'B'])} fill="rgba(244,114,182,0.38)" stroke="#f472b6" strokeWidth="2" />
                    <polygon points={pts(V, ['T', 'B', 'C'])} fill="rgba(167,139,250,0.32)" stroke="#a78bfa" strokeWidth="2" />
                    <polygon points={pts(V, ['A', 'B', 'C'])} fill="rgba(52,211,153,0.28)" stroke="#34d399" strokeWidth="2" />
                </>
            )}

            {edges.map(([a, b, back]) => (
                <line
                    key={`${a}${b}`}
                    x1={V[a][0]}
                    y1={V[a][1]}
                    x2={V[b][0]}
                    y2={V[b][1]}
                    stroke={isRusuk ? '#fbbf24' : back ? 'rgba(255,255,255,0.55)' : '#ffffff'}
                    strokeWidth={isRusuk ? '5' : back ? '2.2' : '2.6'}
                    strokeDasharray={back ? '7 5' : undefined}
                    strokeLinecap="round"
                />
            ))}

            <VertexLabels vertices={V} active={isTitik} labelOffsets={OFFSETS} />
        </svg>
    )
}

function Limas4Diagram({ activeElement = null }) {
    const V = {
        T: [172, 30],
        A: [65, 206],
        B: [216, 206],
        C: [276, 152],
        D: [125, 152],
    }

    const OFFSETS = {
        T: [0, -14], A: [-16, 16], B: [14, 16], C: [16, 6], D: [-18, -6],
    }

    const edges = [
        ['A', 'B', false], ['B', 'C', false],
        ['T', 'A', false], ['T', 'B', false], ['T', 'C', false],
        ['A', 'D', true], ['D', 'C', true], ['T', 'D', true],
    ]

    const isSisi = activeElement === 'sisi'
    const isRusuk = activeElement === 'rusuk'
    const isTitik = activeElement === 'titik'
    const isDiagAlas = activeElement === 'diag_bidang'
    const isBidangDiag = activeElement === 'bidang_diag'

    return (
        <svg viewBox="0 0 345 245" className="w-full max-w-[390px] h-auto select-none">
            {isBidangDiag && (
                <>
                    <polygon points={pts(V, ['T', 'A', 'C'])} fill="rgba(251,191,36,0.34)" stroke="#fbbf24" strokeWidth="2.5" />
                    <polygon points={pts(V, ['T', 'B', 'D'])} fill="rgba(56,189,248,0.3)" stroke="#38bdf8" strokeWidth="2.5" />
                </>
            )}

            {isSisi && (
                <>
                    <polygon points={pts(V, ['T', 'A', 'B'])} fill="rgba(167,139,250,0.4)" stroke="#a78bfa" strokeWidth="2" />
                    <polygon points={pts(V, ['T', 'B', 'C'])} fill="rgba(124,58,237,0.35)" stroke="#c4b5fd" strokeWidth="2" />
                    <polygon points={pts(V, ['A', 'B', 'C', 'D'])} fill="rgba(52,211,153,0.25)" stroke="#34d399" strokeWidth="2" />
                </>
            )}

            {isDiagAlas && (
                <>
                    <line x1={V.A[0]} y1={V.A[1]} x2={V.C[0]} y2={V.C[1]} stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="6 4" />
                    <line x1={V.B[0]} y1={V.B[1]} x2={V.D[0]} y2={V.D[1]} stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="6 4" />
                </>
            )}

            {edges.map(([a, b, back]) => (
                <line
                    key={`${a}${b}`}
                    x1={V[a][0]}
                    y1={V[a][1]}
                    x2={V[b][0]}
                    y2={V[b][1]}
                    stroke={isRusuk ? '#fbbf24' : back ? 'rgba(255,255,255,0.55)' : '#ffffff'}
                    strokeWidth={isRusuk ? '5' : back ? '2.2' : '2.6'}
                    strokeDasharray={back ? '7 5' : undefined}
                    strokeLinecap="round"
                />
            ))}

            <VertexLabels vertices={V} active={isTitik} labelOffsets={OFFSETS} />
        </svg>
    )
}

export default function ShapeElementsDiagram({ levelId = 1, activeElement = null }) {
    if (levelId === 2) return <BoxDiagram isBalok activeElement={activeElement} />
    if (levelId === 3) return <PrismaDiagram activeElement={activeElement} />
    if (levelId === 4) return <Limas3Diagram activeElement={activeElement} />
    if (levelId === 5) return <Limas4Diagram activeElement={activeElement} />
    return <BoxDiagram isBalok={false} activeElement={activeElement} />
}