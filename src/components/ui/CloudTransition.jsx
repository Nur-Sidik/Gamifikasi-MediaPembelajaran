const BASE = import.meta.env.BASE_URL

export default function CloudTransition({ stage = 'idle', label = '' }) {
    const isClosed = stage === 'closing' || stage === 'covered'
    const isVisible = stage !== 'idle'

    return (
        <div
            aria-hidden={!isVisible}
            className={`pointer-events-none absolute inset-0 z-50 overflow-hidden flex items-center justify-center transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'
                }`}
        >
            {/* Kabut langit lembut muncul belakangan setelah pinggiran awan mulai menutup */}
            <div
                className={`absolute inset-0 bg-gradient-to-b from-slate-200/90 via-sky-100/95 to-white/95 backdrop-blur-sm transition-opacity duration-[950ms] ${isClosed ? 'opacity-90 delay-200' : 'opacity-0 delay-0'
                    }`}
            />

            {/* Gumpalan Awan Sisi Kiri Atas */}
            <img
                src={`${BASE}maps/cloud2.webp`}
                alt=""
                draggable={false}
                className={`absolute -top-24 -left-24 w-[860px] max-w-none transition-all duration-[1100ms] ease-in-out ${isClosed
                        ? 'translate-x-[120px] translate-y-[40px] scale-110 opacity-95'
                        : '-translate-x-[760px] -translate-y-[120px] scale-95 opacity-0'
                    }`}
            />

            {/* Gumpalan Awan Sisi Kiri Bawah */}
            <img
                src={`${BASE}maps/cloud1.webp`}
                alt=""
                draggable={false}
                className={`absolute -bottom-28 -left-28 w-[840px] max-w-none transition-all duration-[1200ms] ease-in-out ${isClosed
                        ? 'translate-x-[150px] -translate-y-[30px] scale-115 opacity-95'
                        : '-translate-x-[780px] translate-y-[140px] scale-95 opacity-0'
                    }`}
            />

            {/* Gumpalan Awan Sisi Kanan Atas */}
            <img
                src={`${BASE}maps/cloud1.webp`}
                alt=""
                draggable={false}
                className={`absolute -top-20 -right-24 w-[840px] max-w-none transition-all duration-[1150ms] ease-in-out ${isClosed
                        ? '-translate-x-[120px] translate-y-[45px] scale-110 opacity-95'
                        : 'translate-x-[760px] -translate-y-[120px] scale-95 opacity-0'
                    }`}
            />

            {/* Gumpalan Awan Sisi Kanan Bawah */}
            <img
                src={`${BASE}maps/cloud2.webp`}
                alt=""
                draggable={false}
                className={`absolute -bottom-24 -right-28 w-[900px] max-w-none transition-all duration-[1050ms] ease-in-out ${isClosed
                        ? '-translate-x-[140px] -translate-y-[35px] scale-110 opacity-95'
                        : 'translate-x-[800px] translate-y-[140px] scale-95 opacity-0'
                    }`}
            />

            {/* Gumpalan Awan Pengisi Tengah Kiri & Kanan */}
            <img
                src={`${BASE}maps/cloud2.webp`}
                alt=""
                draggable={false}
                className={`absolute top-1/2 -left-16 -translate-y-1/2 w-[780px] max-w-none transition-all duration-[1000ms] ease-in-out ${isClosed
                        ? 'translate-x-[220px] scale-110 opacity-95'
                        : '-translate-x-[720px] scale-90 opacity-0'
                    }`}
            />
            <img
                src={`${BASE}maps/cloud1.webp`}
                alt=""
                draggable={false}
                className={`absolute top-1/2 -right-16 -translate-y-1/2 w-[780px] max-w-none transition-all duration-[1050ms] ease-in-out ${isClosed
                        ? '-translate-x-[220px] scale-110 opacity-95'
                        : 'translate-x-[720px] scale-90 opacity-0'
                    }`}
            />

            {/* Teks Nama Wilayah di Tengah Awan */}
            <div
                className={`relative z-10 text-center px-8 py-4 rounded-2xl bg-white/55 backdrop-blur-md border border-white/70 shadow-xl transition-all duration-500 ${stage === 'covered'
                        ? 'opacity-100 scale-100 translate-y-0'
                        : 'opacity-0 scale-95 translate-y-2'
                    }`}
            >
                <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-sky-800">
                    Memasuki Wilayah
                </p>
                <h2 className="text-3xl font-extrabold text-slate-900 mt-1">
                    {label}
                </h2>
            </div>
        </div>
    )
}