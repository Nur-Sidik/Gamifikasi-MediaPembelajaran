const V = {
    A: [70, 210],
    B: [210, 210],
    C: [275, 160],
    D: [135, 160],
    E: [70, 75],
    F: [210, 75],
    G: [275, 25],
    H: [135, 25],
}

const FRONT_EDGES = [
    ['A', 'B'], ['B', 'F'], ['F', 'E'], ['E', 'A'],
    ['B', 'C'], ['C', 'G'], ['G', 'F'], ['E', 'H'], ['H', 'G'],
]

const BACK_EDGES = [
    ['A', 'D'], ['D', 'C'], ['D', 'H'],
]

const DIAG_BIDANG = [
    ['A', 'C'], ['B', 'D'], ['E', 'G'], ['F', 'H'],
    ['A', 'F'], ['B', 'E'], ['B', 'G'], ['C', 'F'],
    ['C', 'H'], ['D', 'G'], ['A', 'H'], ['D', 'E'],
]

const DIAG_RUANG = [
    ['A', 'G'], ['B', 'H'], ['C', 'E'], ['D', 'F'],
]

function pts(names) {
    return names.map((n) => V[n].join(',')).join(' ')
}

export default function CubeElementsDiagram({ activeElement = null }) {
    const isSisi = activeElement === 'sisi'
    const isRusuk = activeElement === 'rusuk'
    const isTitik = activeElement === 'titik'
    const isDiagBidang = activeElement === 'diag_bidang'
    const isDiagRuang = activeElement === 'diag_ruang'
    const isBidangDiag = activeElement === 'bidang_diag'

    return (
        <svg viewBox="0 0 345 245" className="w-full max-w-[390px] h-auto select-none">
            {/* Highlight Bidang Diagonal */}
            {isBidangDiag && (
                <>
                    <polygon points={pts(['A', 'C', 'G', 'E'])} fill="rgba(251, 191, 36, 0.32)" stroke="#fbbf24" strokeWidth="2.5" />
                    <polygon points={pts(['B', 'D', 'H', 'F'])} fill="rgba(56, 189, 248, 0.28)" stroke="#38bdf8" strokeWidth="2.5" />
                </>
            )}

            {/* Highlight Sisi */}
            {isSisi && (
                <>
                    <polygon points={pts(['A', 'B', 'F', 'E'])} fill="rgba(56, 189, 248, 0.38)" stroke="#38bdf8" strokeWidth="2" />
                    <polygon points={pts(['B', 'C', 'G', 'F'])} fill="rgba(16, 185, 129, 0.35)" stroke="#34d399" strokeWidth="2" />
                    <polygon points={pts(['E', 'F', 'G', 'H'])} fill="rgba(251, 191, 36, 0.35)" stroke="#fbbf24" strokeWidth="2" />
                </>
            )}

            {/* Rusuk belakang putus-putus */}
            {BACK_EDGES.map(([a, b]) => (
                <line
                    key={`${a}${b}`}
                    x1={V[a][0]}
                    y1={V[a][1]}
                    x2={V[b][0]}
                    y2={V[b][1]}
                    stroke={isRusuk ? '#fbbf24' : 'rgba(255,255,255,0.55)'}
                    strokeWidth={isRusuk ? '5' : '2.2'}
                    strokeDasharray="7 5"
                    strokeLinecap="round"
                />
            ))}

            {/* Rusuk depan tegas */}
            {FRONT_EDGES.map(([a, b]) => (
                <line
                    key={`${a}${b}`}
                    x1={V[a][0]}
                    y1={V[a][1]}
                    x2={V[b][0]}
                    y2={V[b][1]}
                    stroke={isRusuk ? '#fbbf24' : '#ffffff'}
                    strokeWidth={isRusuk ? '5.5' : '2.6'}
                    strokeLinecap="round"
                />
            ))}

            {/* Diagonal Bidang */}
            {isDiagBidang &&
                DIAG_BIDANG.map(([a, b]) => (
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

            {/* Diagonal Ruang */}
            {isDiagRuang &&
                DIAG_RUANG.map(([a, b]) => (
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

            {/* Titik sudut & Label huruf A-H */}
            {Object.entries(V).map(([label, [x, y]]) => {
                const dx = label === 'A' || label === 'E' || label === 'D' || label === 'H' ? -18 : 14
                const dy = label === 'E' || label === 'F' || label === 'G' || label === 'H' ? -8 : 18
                return (
                    <g key={label}>
                        <circle
                            cx={x}
                            cy={y}
                            r={isTitik ? 8.5 : 4.5}
                            fill={isTitik ? '#34d399' : '#fde047'}
                            stroke="#0f172a"
                            strokeWidth="2"
                        />
                        <text
                            x={x + dx}
                            y={y + dy}
                            textAnchor="middle"
                            fill={isTitik ? '#6ee7b7' : '#ffffff'}
                            fontSize="18"
                            fontWeight="800"
                        >
                            {label}
                        </text>
                    </g>
                )
            })}
        </svg>
    )
}