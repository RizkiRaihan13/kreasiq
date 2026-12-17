import React, { useEffect, useId, useRef, useState } from 'react';

export type MascotPose = 'wave' | 'think' | 'idea';

interface MascotProps {
  className?: string;
  /** Pose maskot: "wave" (sapaan di Hero), "think" (berpikir di FAQ), "idea" (saat FAQ dibuka) */
  pose?: MascotPose;
  /** Nonaktifkan animasi diam & pelacakan kursor */
  animate?: boolean;
  /** Daftar pesan balon sapaan yang berganti saat maskot diklik */
  messages?: string[];
  /** Posisi balon sapaan terhadap maskot */
  bubblePosition?: 'top' | 'top-right' | 'top-left' | 'left';
  /** Tampilkan balon sapaan secara default (selain saat hover/klik) */
  showBubbleDefault?: boolean;
  /** Callback opsional saat maskot diklik */
  onMascotClick?: () => void;
}

export const Mascot: React.FC<MascotProps> = ({
  className = '',
  pose = 'wave',
  animate = true,
  messages,
  bubblePosition = 'top',
  showBubbleDefault = false,
  onMascotClick,
}) => {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const pupilLeftRef = useRef<SVGGElement>(null);
  const pupilRightRef = useRef<SVGGElement>(null);
  const headTiltRef = useRef<SVGGElement>(null);
  const exciteTimerRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isExcited, setIsExcited] = useState(false);
  const firstMessage = messages?.[0];
  const [msgState, setMsgState] = useState<{ key: string | undefined; index: number }>({
    key: firstMessage,
    index: 0,
  });
  const [bubblePinned, setBubblePinned] = useState(false);
  const msgIndex = msgState.key === firstMessage ? msgState.index : 0;

  // Bersihkan timer saat unmount
  useEffect(() => {
    return () => {
      if (exciteTimerRef.current) window.clearTimeout(exciteTimerRef.current);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  // Mata melirik + kepala sedikit miring mengikuti arah kursor (tanpa re-render React)
  useEffect(() => {
    if (!animate) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      const pupilTransform = `translate(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px)`;
      if (pupilLeftRef.current) pupilLeftRef.current.style.transform = pupilTransform;
      if (pupilRightRef.current) pupilRightRef.current.style.transform = pupilTransform;
      if (headTiltRef.current) {
        const tiltDeg = currentX * 0.55;
        const shiftX = currentX * 0.3;
        const shiftY = currentY * 0.25;
        headTiltRef.current.style.transform = `translate(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px) rotate(${tiltDeg.toFixed(2)}deg)`;
      }

      if (Math.abs(targetX - currentX) > 0.03 || Math.abs(targetY - currentY) > 0.03) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: MouseEvent) => {
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Hanya hitung bila elemen terlihat di layar
      if (rect.width === 0 || rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

      const eyeCenterX = rect.left + rect.width * 0.52;
      const eyeCenterY = rect.top + rect.height * 0.36;
      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      const dist = Math.hypot(dx, dy);
      const maxRange = 260;
      const ratio = Math.min(1, dist / maxRange);
      const angle = Math.atan2(dy, dx);

      targetX = Math.cos(angle) * 4.4 * ratio;
      targetY = Math.sin(angle) * 3.1 * ratio;

      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [animate]);

  const handleInteract = () => {
    setIsExcited(true);
    if (exciteTimerRef.current) window.clearTimeout(exciteTimerRef.current);
    exciteTimerRef.current = window.setTimeout(() => setIsExcited(false), 1150);

    if (messages && messages.length > 0) {
      setMsgState((prev) => {
        const current = prev.key === firstMessage ? prev.index : 0;
        return { key: firstMessage, index: (current + 1) % messages.length };
      });
      setBubblePinned(true);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = window.setTimeout(() => setBubblePinned(false), 4200);
    }

    onMascotClick?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleInteract();
    }
  };

  const activeMessage = messages && messages.length > 0 ? messages[msgIndex] : null;
  const showBubble = Boolean(activeMessage) && (showBubbleDefault || isHovered || bubblePinned);
  const showHappyFace = isExcited || pose === 'idea';

  const bubbleAlignClass =
    bubblePosition === 'left'
      ? 'right-full mr-2 top-3 origin-right'
      : bubblePosition === 'top-left'
        ? 'right-2 bottom-full mb-1.5 origin-bottom-right'
        : bubblePosition === 'top-right'
          ? 'left-2 bottom-full mb-1.5 origin-bottom-left'
          : 'left-1/2 -translate-x-1/2 bottom-full mb-1.5 origin-bottom';

  const bubbleTailClass =
    bubblePosition === 'left'
      ? 'left-full -ml-1.5 top-1/2 -translate-y-1/2 border-t border-r'
      : bubblePosition === 'top-left'
        ? 'right-7 top-full -mt-1.5 border-r border-b'
        : bubblePosition === 'top-right'
          ? 'left-7 top-full -mt-1.5 border-r border-b'
          : 'left-1/2 -translate-x-1/2 top-full -mt-1.5 border-r border-b';

  const ariaLabel =
    pose === 'think'
      ? 'Kiq, maskot Kreasiq sedang berpikir. Klik untuk menyapa.'
      : pose === 'idea'
        ? 'Kiq, maskot Kreasiq siap membantu. Klik untuk menyapa.'
        : 'Kiq, maskot Kreasiq melambaikan tangan. Klik untuk berinteraksi.';

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      onClick={handleInteract}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`mascot-root relative inline-block select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A] focus-visible:ring-offset-2 rounded-2xl ${
        animate ? 'mascot-animated' : ''
      } ${isHovered ? 'mascot-hovered' : ''} ${isExcited ? 'mascot-excited' : ''} ${className}`}
    >
      {/* Balon sapaan interaktif */}
      {activeMessage && (
        <div
          aria-live="polite"
          className={`pointer-events-none absolute z-30 w-max max-w-[210px] rounded-2xl bg-white px-3.5 py-2 text-[11px] sm:text-xs font-semibold text-[#111318] shadow-xl shadow-black/15 border border-orange-100 transition-all duration-300 ${bubbleAlignClass} ${
            showBubble
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-2 scale-95'
          }`}
        >
          <span className="leading-snug block">{activeMessage}</span>
          <span
            className={`absolute w-3 h-3 bg-white border-orange-100 rotate-45 ${bubbleTailClass}`}
          />
        </div>
      )}

      {/* Karakter Kucing Vektor Kreasiq ("Kiq") */}
      <svg
        viewBox="0 0 248 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Gradasi bulu gelap (charcoal lembut) */}
          <linearGradient id={`fur-${uid}`} x1="65" y1="30" x2="175" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B4150" />
            <stop offset="48%" stopColor="#232732" />
            <stop offset="100%" stopColor="#14171F" />
          </linearGradient>

          {/* Gradasi bulu wajah (sedikit lebih lembut agar ekspresi jelas) */}
          <radialGradient id={`head-${uid}`} cx="45%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#42495A" />
            <stop offset="55%" stopColor="#262A36" />
            <stop offset="100%" stopColor="#161922" />
          </radialGradient>

          {/* Gradasi putih-krem bersih untuk jaket hoodie (agar logo hitam+oren Kreasiq menonjol) */}
          <linearGradient id={`hoodie-${uid}`} x1="88" y1="150" x2="162" y2="225" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#F6F3ED" />
            <stop offset="100%" stopColor="#E7E1D6" />
          </linearGradient>

          {/* Gradasi oranye lembut untuk telinga dalam & ujung ekor */}
          <linearGradient id={`earIn-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF8A42" />
            <stop offset="100%" stopColor="#E64A00" />
          </linearGradient>

          {/* Gradasi iris mata amber hangat */}
          <radialGradient id={`iris-${uid}`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFB35C" />
            <stop offset="55%" stopColor="#E65C00" />
            <stop offset="100%" stopColor="#692300" />
          </radialGradient>

          {/* Bayangan pijakan lantai */}
          <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#111318" stopOpacity="0.26" />
            <stop offset="65%" stopColor="#111318" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#111318" stopOpacity="0" />
          </radialGradient>

          {/* ClipPath untuk ujung ekor oranye */}
          <clipPath id={`tailClip-${uid}`}>
            <path d="M95 215 C64 222, 34 205, 30 176 C27 156, 36 138, 28 124 C23 115, 11 118, 12 132 C13 150, 12 167, 17 186 C25 218, 59 237, 97 229 Z" />
          </clipPath>

          {/* ClipPath mata kiri & kanan agar pupil tidak keluar sclera */}
          <clipPath id={`eyeL-${uid}`}>
            <ellipse cx="101" cy="98" rx="14.5" ry="16" />
          </clipPath>
          <clipPath id={`eyeR-${uid}`}>
            <ellipse cx="147" cy="98" rx="14.5" ry="16" />
          </clipPath>
        </defs>

        {/* Bayangan lantai — menyatu dengan pijakan, mengecil saat melompat */}
        <ellipse
          cx="124"
          cy="265"
          rx="58"
          ry="10.5"
          fill={`url(#shadow-${uid})`}
          className="mascot-shadow"
        />

        {/* Grup seluruh tubuh agar bisa melompat saat diklik */}
        <g className="mascot-jump-wrap">
          {/* EKOR BERGOYANG (di belakang badan) */}
          <g className="mascot-tail">
            <path
              d="M95 215 C64 222, 34 205, 30 176 C27 156, 36 138, 28 124 C23 115, 11 118, 12 132 C13 150, 12 167, 17 186 C25 218, 59 237, 97 229 Z"
              fill={`url(#fur-${uid})`}
            />
            {/* Ujung ekor oranye cerah */}
            <g clipPath={`url(#tailClip-${uid})`}>
              <path
                d="M4 108 H48 V152 Q36 144 28 153 Q19 144 4 152 Z"
                fill={`url(#earIn-${uid})`}
              />
            </g>
            {/* Highlight tipis di lengkungan ekor */}
            <path
              d="M23 132 C24 148, 22 166, 26 182"
              stroke="#FFFFFF"
              strokeOpacity="0.16"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* KAKI & TELAPAK (menapak mantap) */}
          <g className="mascot-legs">
            {/* Pinggul bawah */}
            <path d="M92 210 H156 V232 Q124 238 92 232 Z" fill={`url(#fur-${uid})`} />

            {/* Kaki kiri (sedikit membulat agar serasi dengan badan) */}
            <path
              d="M92 214 C89 228, 90 242, 92 251 C93 257, 98 261, 106 261 C114 261, 119 257, 120 250 C121 241, 121 230, 121 222 Z"
              fill={`url(#fur-${uid})`}
            />
            {/* Telapak kaki kiri */}
            <ellipse cx="105" cy="256" rx="16.5" ry="8.5" fill="#1B1F29" />
            <path d="M98 254 C98 259 99 262 99 263 M106 255 C106 260 106 262 106 264" stroke="#101218" strokeWidth="1.7" strokeLinecap="round" />

            {/* Kaki kanan */}
            <path
              d="M127 222 C127 230, 127 241, 128 250 C129 257, 134 261, 142 261 C150 261, 155 257, 156 251 C158 242, 159 228, 156 214 Z"
              fill={`url(#fur-${uid})`}
            />
            {/* Telapak kaki kanan */}
            <ellipse cx="143" cy="256" rx="16.5" ry="8.5" fill="#1B1F29" />
            <path d="M142 255 C142 260 142 262 142 264 M150 254 C150 259 149 262 149 263" stroke="#101218" strokeWidth="1.7" strokeLinecap="round" />
          </g>

          {/* BAGIAN ATAS TUBUH (bernapas lembut) */}
          <g className="mascot-breathe">
            {/* Lengan kiri alami dengan telapak & jari kucing yang jelas */}
            <g className="mascot-arm-left">
              {/* Lengan atas ke pergelangan (ketebalan serasi dengan lengan kanan) */}
              <path
                d="M90 158 C75 164, 64 178, 60 197 C58 205, 71 210, 77 201 C82 190, 88 181, 95 174 Z"
                fill={`url(#fur-${uid})`}
              />
              {/* Highlight bulu lengan kiri */}
              <path
                d="M83 165 C73 172, 67 183, 65 194"
                stroke="#FFFFFF"
                strokeOpacity="0.14"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Telapak tangan kiri dengan jempol & jari-jari lucu */}
              <g transform="translate(65, 203) rotate(14)">
                {/* Telapak utama */}
                <ellipse cx="0" cy="0" rx="11" ry="10" fill="#232732" />
                {/* Jempol menghadap ke dalam */}
                <ellipse cx="9.5" cy="-2" rx="4.4" ry="3.4" transform="rotate(-24 9.5 -2)" fill="#232732" />
                {/* Tiga ujung jari membulat */}
                <circle cx="-6.2" cy="7.8" r="3.6" fill="#232732" />
                <circle cx="-0.4" cy="9.4" r="3.7" fill="#232732" />
                <circle cx="5.2" cy="7.8" r="3.5" fill="#232732" />
                {/* Garis pemisah jari tipis */}
                <path
                  d="M-3.5 5.6 L-3 9.8 M2.3 5.9 L2.3 9.8"
                  stroke="#12141B"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Lengan kanan (khusus pose melambai — di belakang bahu hoodie; pose think dirender di depan hoodie) */}
            {pose !== 'think' && (
              <g className="mascot-arm-wave">
                {/* Lengan kanan terangkat melambai */}
                <path
                  d="M155 172 C173 166, 188 153, 198 138 C203 130, 193 121, 185 129 C176 138, 166 148, 152 155 Z"
                  fill={`url(#fur-${uid})`}
                />
                {/* Telapak melambai + bantalan lucu (toe beans) */}
                <g transform="translate(195, 130) rotate(26)">
                  <ellipse cx="0" cy="0" rx="13.5" ry="12" fill="#232732" />
                  <circle cx="-10" cy="-9" r="4.3" fill="#232732" />
                  <circle cx="-3" cy="-13" r="4.3" fill="#232732" />
                  <circle cx="5" cy="-12" r="4.3" fill="#232732" />
                  <circle cx="11" cy="-6" r="4.1" fill="#232732" />
                  {/* Toe beans */}
                  <ellipse cx="0" cy="1.5" rx="6" ry="5" fill="#9E766E" />
                  <circle cx="-9.5" cy="-8.5" r="2.2" fill="#9E766E" />
                  <circle cx="-3" cy="-12" r="2.2" fill="#9E766E" />
                  <circle cx="4.8" cy="-11.5" r="2.2" fill="#9E766E" />
                  <circle cx="10.2" cy="-5.8" r="2" fill="#9E766E" />
                </g>
              </g>
            )}

            {/* HOODIE KREASIQ (putih krem bersih + aksen oranye + logo hitam & oranye asli) */}
            <g className="mascot-hoodie">
              {/* Kerah tudung di belakang leher (aksen oranye di bagian dalam) */}
              <path
                d="M89 152 C92 141, 156 141, 159 152 C162 162, 150 168, 124 168 C98 168, 86 162, 89 152 Z"
                fill="#FF5A0A"
              />
              <path
                d="M91 151 C97 145, 151 145, 157 151 C159 158, 146 164, 124 164 C102 164, 89 158, 91 151 Z"
                fill="#FFFFFF"
                stroke="#D8D1C5"
                strokeWidth="1.8"
              />

              {/* Badan rompi hoodie putih-krem */}
              <path
                d="M92 153 C106 159, 142 159, 156 153 C163 166, 167 190, 165 212 C164 218, 156 222, 124 222 C92 222, 84 218, 83 212 C81 190, 85 166, 92 153 Z"
                fill={`url(#hoodie-${uid})`}
                stroke="#D6CFC3"
                strokeWidth="1.3"
              />

              {/* Trim lubang lengan warna oranye Kreasiq */}
              <path
                d="M92 153 C87 164, 85 174, 86 184"
                stroke="#FF5A0A"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M156 153 C161 164, 163 174, 162 184"
                stroke="#FF5A0A"
                strokeWidth="4.2"
                strokeLinecap="round"
              />

              {/* Highlight halus sisi kiri hoodie */}
              <path
                d="M94 165 C91 180, 91 195, 93 207"
                stroke="#FFFFFF"
                strokeOpacity="0.85"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Garis saku depan (kangaroo pocket) */}
              <path
                d="M96 203 C100 198, 104 196, 108 196 M152 203 C148 198, 144 196, 140 196"
                stroke="#C9C1B4"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Ribbing hem bawah hoodie warna oranye Kreasiq */}
              <path
                d="M84 211 C98 215, 150 215, 164 211 C165 217, 156 222, 124 222 C92 222, 83 217, 84 211 Z"
                fill="#FF5A0A"
              />
              <path
                d="M86 212 C100 216, 148 216, 162 212"
                stroke="#C93D00"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />

              {/* LOGO KREASIQ ASLI (hitam #111318 + oranye #FF5A0A persis public/LOGO.png) */}
              <g transform="translate(108, 171) scale(0.32)">
                <path
                  d="M16 16 L70 16 L51 37 L35 37 L35 61 L51 61 L51 77 L16 77 Z"
                  fill="#111318"
                />
                <path d="M51 39 L70 58 L51 58 Z" fill="#FF5A0A" />
                <rect x="66" y="58" width="18" height="26" fill="#FF5A0A" />
              </g>

              {/* Kerah tudung melengkung di bawah dagu */}
              <path
                d="M90 153 C104 166, 144 166, 158 153"
                stroke="#D6CFC3"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />

              {/* Tali hoodie oranye + ujung aglet gelap */}
              <circle cx="111" cy="162" r="2.2" fill="#191C24" />
              <circle cx="137" cy="162" r="2.2" fill="#191C24" />
              <path
                d="M111 163 C110 170, 109 176, 110 183"
                stroke="#FF5A0A"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M137 163 C138 170, 139 176, 138 183"
                stroke="#FF5A0A"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="110" cy="184" r="2" fill="#191C24" />
              <circle cx="138" cy="184" r="2" fill="#191C24" />
            </g>

            {/* KEPALA (mengikuti arah kursor tipis & ekspresif) */}
            <g className={`mascot-head-base ${pose === 'think' ? 'mascot-head-think' : ''}`}>
              <g ref={headTiltRef} className="mascot-head-tilt">
                {/* Telinga kiri (bisa berkedut) */}
                <g className="mascot-ear-left">
                  <path
                    d="M74 79 C63 58, 63 34, 71 27 C79 21, 99 35, 111 55 Z"
                    fill={`url(#fur-${uid})`}
                    stroke="#161922"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M78 73 C71 58, 72 41, 76 37 C81 33, 94 43, 103 57 Z"
                    fill={`url(#earIn-${uid})`}
                  />
                  {/* Sedikit bulu menutupi pangkal telinga */}
                  <path d="M77 72 Q84 64 93 66" stroke="#262A36" strokeWidth="4" strokeLinecap="round" />
                </g>

                {/* Telinga kanan (bisa berkedut) */}
                <g className="mascot-ear-right">
                  <path
                    d="M174 79 C185 58, 185 34, 177 27 C169 21, 149 35, 137 55 Z"
                    fill={`url(#fur-${uid})`}
                    stroke="#161922"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M170 73 C177 58, 176 41, 172 37 C167 33, 154 43, 145 57 Z"
                    fill={`url(#earIn-${uid})`}
                  />
                  <path d="M171 72 Q164 64 155 66" stroke="#262A36" strokeWidth="4" strokeLinecap="round" />
                </g>

                {/* Bentuk kepala kucing lembut + bulu pipi & jambul atas */}
                <path
                  d="M124 50
                     C119 42, 113 44, 115 51
                     C90 52, 70 70, 68 95
                     C63 99, 60 105, 66 109
                     C62 114, 65 121, 73 122
                     C82 141, 102 149, 124 149
                     C146 149, 166 141, 175 122
                     C183 121, 186 114, 182 109
                     C188 105, 185 99, 180 95
                     C178 70, 158 52, 134 51
                     C137 42, 130 40, 126 47
                     C125 48, 124.5 49, 124 50 Z"
                  fill={`url(#head-${uid})`}
                />

                {/* Highlight lembut di dahi */}
                <ellipse cx="118" cy="68" rx="22" ry="10" fill="#FFFFFF" fillOpacity="0.06" />

                {/* Aksen garis pipi oranye khas maskot kucing Kreasiq */}
                <g opacity="0.95">
                  <rect x="75" y="109" width="12" height="4.5" rx="2.25" transform="rotate(-8 81 111)" fill="#FF6A1A" />
                  <rect x="78" y="118" width="9.5" height="4" rx="2" transform="rotate(-14 82 120)" fill="#FF5A0A" />
                  <rect x="161" y="109" width="12" height="4.5" rx="2.25" transform="rotate(8 167 111)" fill="#FF6A1A" />
                  <rect x="160.5" y="118" width="9.5" height="4" rx="2" transform="rotate(14 165 120)" fill="#FF5A0A" />
                </g>

                {/* Kumis halus di kedua sisi */}
                <g stroke="#E5E7EB" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M87 116 Q72 114 58 117" />
                  <path d="M88 122 Q74 123 62 128" />
                  <path d="M161 116 Q176 114 190 117" />
                  <path d="M160 122 Q174 123 186 128" />
                </g>

                {/* Alis ekspresif */}
                <path
                  d={pose === 'think' ? 'M90 77 Q101 73 111 77' : 'M91 78 Q101 74 111 78'}
                  stroke="#525B70"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d={pose === 'think' ? 'M137 73 Q148 68 159 74' : 'M137 78 Q147 74 157 78'}
                  stroke="#525B70"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />

                {/* MATA (berubah jadi ^ ^ saat senang/diklik, atau mata berkedip & melirik kursor) */}
                {showHappyFace ? (
                  <g className="mascot-eyes-happy">
                    {/* Pipi merona hangat */}
                    <ellipse cx="94" cy="112" rx="9" ry="5" fill="#FF6B2B" fillOpacity="0.28" />
                    <ellipse cx="154" cy="112" rx="9" ry="5" fill="#FF6B2B" fillOpacity="0.28" />
                    {/* Mata tersenyum ^ ^ */}
                    <path
                      d="M89 101 Q101 86 113 101"
                      stroke="#FFF7F2"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M135 101 Q147 86 159 101"
                      stroke="#FFF7F2"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </g>
                ) : (
                  <g>
                    {/* Sclera putih */}
                    <ellipse cx="101" cy="98" rx="14.5" ry="16" fill="#FFFFFF" />
                    <ellipse cx="147" cy="98" rx="14.5" ry="16" fill="#FFFFFF" />

                    {/* Pupil + iris mengikuti kursor (terpotong rapi di dalam mata) */}
                    <g clipPath={`url(#eyeL-${uid})`}>
                      <g ref={pupilLeftRef} className="mascot-pupil-track">
                        <circle cx="102" cy="99" r="10.8" fill={`url(#iris-${uid})`} />
                        <circle cx="102" cy="99" r="6.4" fill="#111318" />
                        <circle cx="98.5" cy="94.5" r="3" fill="#FFFFFF" />
                        <circle cx="106" cy="103" r="1.3" fill="#FFFFFF" fillOpacity="0.85" />
                      </g>
                      {/* Kelopak mata kedip kiri */}
                      <rect
                        x="84"
                        y="79"
                        width="34"
                        height="38"
                        fill="#262A36"
                        className="mascot-eyelid"
                      />
                    </g>

                    {/* Mata kanan */}
                    <g clipPath={`url(#eyeR-${uid})`}>
                      <g ref={pupilRightRef} className="mascot-pupil-track">
                        <circle cx="146" cy="99" r="10.8" fill={`url(#iris-${uid})`} />
                        <circle cx="146" cy="99" r="6.4" fill="#111318" />
                        <circle cx="142.5" cy="94.5" r="3" fill="#FFFFFF" />
                        <circle cx="150" cy="103" r="1.3" fill="#FFFFFF" fillOpacity="0.85" />
                      </g>
                      {/* Kelopak mata kedip kanan */}
                      <rect
                        x="130"
                        y="79"
                        width="34"
                        height="38"
                        fill="#262A36"
                        className="mascot-eyelid"
                      />
                    </g>

                    {/* Rim bulu mata atas tipis yang memeluk tepi atas mata */}
                    <path
                      d="M86.5 96 C88 79, 114 79, 115.5 96"
                      stroke="#14171F"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M132.5 96 C134 79, 160 79, 161.5 96"
                      stroke="#14171F"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Area moncong halus + hidung + mulut */}
                <ellipse cx="124" cy="121" rx="15" ry="10" fill="#2F3442" fillOpacity="0.65" />

                {/* Hidung kucing mungil */}
                <path
                  d="M119.5 113.5 C119.5 111.5, 128.5 111.5, 128.5 113.5 C128.5 116, 125.5 118.2, 124 118.2 C122.5 118.2, 119.5 116, 119.5 113.5 Z"
                  fill="#12141A"
                />
                <ellipse cx="123" cy="113.3" rx="2.2" ry="0.9" fill="#FFFFFF" fillOpacity="0.35" />

                {/* Mulut ekspresif */}
                {showHappyFace ? (
                  <g>
                    <path
                      d="M113 121 Q124 134 135 121 Q124 124 113 121 Z"
                      fill="#14161D"
                    />
                    <ellipse cx="124" cy="126.5" rx="5.5" ry="3.2" fill="#FF7B89" />
                  </g>
                ) : pose === 'think' ? (
                  <path
                    d="M117 122.5 Q124 126.8 131.5 121.5"
                    stroke="#111318"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                ) : (
                  <g>
                    <path
                      d="M124 118.2 V121.5 M114.5 121.5 Q119.5 127.5 124 122 Q128.5 127.5 133.5 121.5"
                      stroke="#111318"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {isHovered && (
                      <ellipse cx="124" cy="125.5" rx="3.4" ry="2.2" fill="#FF7B89" />
                    )}
                  </g>
                )}

                {/* Tangan berpikir: di-render di depan hoodie agar tersambung rapi ke dagu */}
              </g>
            </g>

            {/* Lengan kanan terlipat rapi ke dagu khusus pose "think" (di depan hoodie & dagu) */}
            {pose === 'think' && (
              <g className="mascot-arm-think">
                <path
                  d="M161 166 C174 170, 178 183, 168 189 C159 195, 146 184, 142 156"
                  stroke={`url(#fur-${uid})`}
                  strokeWidth="15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                {/* Highlight tipis di lengan terlipat */}
                <path
                  d="M164 166 C172 170, 174 180, 167 185"
                  stroke="#FFFFFF"
                  strokeOpacity="0.14"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Telapak tangan bertumpu di dagu */}
                <g transform="translate(141, 149) rotate(-18)">
                  <ellipse cx="0" cy="0" rx="11.5" ry="10" fill="#232732" stroke="#14171F" strokeWidth="1.2" />
                  <path d="M-5 -5 V2 M0 -7 V2 M5 -5 V1" stroke="#14171F" strokeWidth="1.4" strokeLinecap="round" />
                </g>
              </g>
            )}
          </g>

          {/* AKSESORI MELAYANG SESUAI POSE */}
          {pose === 'think' && !isExcited && (
            <g className="mascot-float-icon" transform="translate(212, 46)">
              <circle cx="0" cy="0" r="19" fill="#FFF3EB" stroke="#FF5A0A" strokeOpacity="0.28" strokeWidth="1.6" />
              <text
                x="0"
                y="7.5"
                textAnchor="middle"
                fill="#FF5A0A"
                fontSize="23"
                fontWeight="800"
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
              >
                ?
              </text>
            </g>
          )}

          {pose === 'idea' && (
            <g className="mascot-float-icon" transform="translate(212, 46)">
              <circle cx="0" cy="0" r="19" fill="#FFF3EB" stroke="#FF5A0A" strokeOpacity="0.28" strokeWidth="1.6" />
              <path
                d="M0 -11 C-6.5 -11, -10.5 -6.5, -10.5 -1 C-10.5 3, -8 5.8, -5.5 8 L-5 11 H5 L5.5 8 C8 5.8, 10.5 3, 10.5 -1 C10.5 -6.5, 6.5 -11, 0 -11 Z"
                fill="#FF6B1A"
              />
              <rect x="-4" y="12.5" width="8" height="2.6" rx="1.3" fill="#111318" />
              <path d="M-3 -4 C-3 -6.5, -1 -8, 1.5 -7.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          )}

          {/* Bintang/sparkle saat diklik */}
          {isExcited && (
            <g className="mascot-sparkles" fill="#FF5A0A">
              <path d="M52 54 L55 46 L58 54 L66 57 L58 60 L55 68 L52 60 L44 57 Z" />
              <path d="M196 52 L198.5 45 L201 52 L208 54.5 L201 57 L198.5 64 L196 57 L189 54.5 Z" />
              <circle cx="182" cy="30" r="3.5" fill="#FF8A42" />
              <circle cx="68" cy="32" r="2.8" fill="#FF8A42" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

export default Mascot;
