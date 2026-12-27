import { Fragment, useState } from 'react'
import { GraduationCap, User } from 'lucide-react'

const BASE = import.meta.env.BASE_URL

// Ubah data profil di sini. Baris yang nilainya kosong tidak ditampilkan.
const PROFILE = [
    ['Nama', 'Latifa Cahya Nindarta'],
    ['NIM', '23030130088'],
    ['Program Studi', 'Pendidikan Matematika'],
    ['Fakultas / Kampus', 'FMIPA / Universitas Negeri Yogyakarta'],
    ['Dosen Pembimbing', ' '],
    ['Kontak / Email', 'latifa7905fmipa.2023@student.uny.ac.id'],
]

export default function DeveloperScreen({ onBack }) {
    // Simpan foto di public/developer.webp
    const [noPhoto, setNoPhoto] = useState(false)

    return (
        <div className="w-full h-full flex flex-col gap-3">
            <div className="flex items-center justify-between bg-black/40 px-4 py-2 rounded-xl shrink-0">
                <div className="flex items-center gap-2.5 font-extrabold text-xl text-amber-300">
                    <GraduationCap className="w-6 h-6" />
                    <span>Pengembang</span>
                </div>
                <button
                    type="button"
                    onClick={onBack}
                    className="min-h-[48px] px-5 rounded-xl bg-white/20 text-white font-bold text-lg active:scale-95"
                >
                    Kembali
                </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 shadow-2xl text-white p-8 space-y-6">
                <h2 className="text-3xl font-extrabold text-amber-300 drop-shadow">PROFIL PENGEMBANG MEDIA</h2>

                <div className="flex flex-row items-start gap-8">
                    <div className="w-60 h-72 shrink-0 rounded-2xl bg-white/15 border border-white/30 overflow-hidden flex items-center justify-center">
                        {noPhoto ? (
                            <User className="w-24 h-24 text-white/60" />
                        ) : (
                            <img
                                src={`${BASE}developer.webp`}
                                alt="Foto pengembang"
                                onError={() => setNoPhoto(true)}
                                className="w-full h-full object-cover"
                            />
                        )}
                    </div>

                    {/* Tiga kolom: label, titik dua, isi */}
                    <div
                        className="flex-1 min-w-0 text-xl"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'max-content max-content 1fr',
                            alignContent: 'start',
                            gridColumnGap: '14px',
                            gridRowGap: '14px',
                        }}
                    >
                        {PROFILE.filter(([, value]) => value).map(([label, value]) => (
                            <Fragment key={label}>
                                <span className="font-extrabold text-amber-200">{label}</span>
                                <span className="font-extrabold text-amber-200">:</span>
                                <span className="min-w-0 break-words font-bold">{value}</span>
                            </Fragment>
                        ))}
                    </div>
                </div>

                <p className="text-lg italic text-white/90">
                    Media pembelajaran ini dikembangkan sebagai tugas akhir (skripsi) untuk membantu murid SMP
                    memahami Bangun Ruang Sisi Datar dengan cara yang lebih interaktif dan menyenangkan.
                </p>
            </div>
        </div>
    )
}