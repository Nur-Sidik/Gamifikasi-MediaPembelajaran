import { useEffect, useState } from "react";

const EXPRESSIONS = ["idle", "blink", "talk1", "talk2"];

export default function DialogCharacter({
    gender = "female", // "male" | "female"
    isTalking = false,
    className = "",
}) {
    const [frame, setFrame] = useState("idle");

    // Preload semua 4 gambar agar transisi tidak berkedip
    useEffect(() => {
        EXPRESSIONS.forEach((exp) => {
            const img = new Image();
            img.src = `/characters/${gender}_${exp}.webp`;
        });
    }, [gender]);

    // Animasi bicara saat teks dialog sedang berjalan (isTalking === true)
    useEffect(() => {
        if (!isTalking) {
            setFrame("idle");
            return;
        }

        const talkFrames = ["talk1", "talk2", "idle", "talk1"];
        let idx = 0;

        const talkInterval = setInterval(() => {
            idx = (idx + 1) % talkFrames.length;
            setFrame(talkFrames[idx]);
        }, 140);

        return () => clearInterval(talkInterval);
    }, [isTalking]);

    // Kedipan mata acak (tetap aktif saat diam)
    useEffect(() => {
        let blinkTimeout;
        let resetTimeout;

        const scheduleBlink = () => {
            const delay = 2800 + Math.random() * 2600; // 2.8 - 5.4 detik
            blinkTimeout = setTimeout(() => {
                if (!isTalking) {
                    setFrame("blink");
                    resetTimeout = setTimeout(() => {
                        setFrame("idle");
                        scheduleBlink();
                    }, 150);
                } else {
                    scheduleBlink();
                }
            }, delay);
        };

        scheduleBlink();
        return () => {
            clearTimeout(blinkTimeout);
            clearTimeout(resetTimeout);
        };
    }, [isTalking]);

    return (
        <img
            src={`/characters/${gender}_${frame}.webp`}
            alt={`Karakter ${gender}`}
            draggable={false}
            className={`select-none object-contain ${className}`}
        />
    );
}