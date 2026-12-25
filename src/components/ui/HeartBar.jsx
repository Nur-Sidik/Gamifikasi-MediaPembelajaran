import { Heart } from 'lucide-react'

export default function HeartBar({ hp = 5, maxHp = 5 }) {
    return (
        <div className="flex items-center gap-1" aria-label={`Nyawa ${hp} dari ${maxHp}`}>
            {Array.from({ length: maxHp }).map((_, idx) => {
                // Hitung persentase isi tiap hati (0% - 100%)
                const fillRatio = Math.max(0, Math.min(1, hp - idx))
                const fillPercent = Math.round(fillRatio * 100)

                return (
                    <div key={idx} className="relative w-5 h-5 sm:w-6 sm:h-6 shrink-0">
                        {/* Lapisan hati kosong */}
                        <Heart className="w-full h-full text-white/30 stroke-[2.2]" />
                        {/* Lapisan hati terisi sesuai pecahan */}
                        <div
                            className="absolute inset-0 overflow-hidden transition-all duration-300"
                            style={{ width: `${fillPercent}%` }}
                        >
                            <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-rose-500 fill-rose-500 stroke-[2]" />
                        </div>
                    </div>
                )
            })}
            <span className="ml-1 text-[11px] font-bold text-white/85 whitespace-nowrap">
                {Number(hp).toFixed(2).replace(/\.00$/, '')}/{maxHp}
            </span>
        </div>
    )
}