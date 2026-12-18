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
      if (rect.width === 0 || rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

      const eyeCenterX = rect.left + rect.width * 0.5;
      const eyeCenterY = rect.top + rect.height * 0.33;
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

      {/* Karakter Kucing Vektor 3D-Shaded Kreasiq ("Kiq") */}
      <svg
        viewBox="0 0 256 286"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Gradasi bulu tubuh (3D lighting dari kiri atas) */}
          <linearGradient id={`fur-${uid}`} x1="70" y1="60" x2="188" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#464D60" />
            <stop offset="35%" stopColor="#2B303D" />
            <stop offset="78%" stopColor="#1B1E28" />
            <stop offset="100%" stopColor="#12141B" />
          </linearGradient>

          {/* Gradasi bulu leher (pendek alami dengan bayangan tipis di bawah dagu) */}
          <linearGradient id={`neck-${uid}`} x1="128" y1="143" x2="128" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#12141B" />
            <stop offset="50%" stopColor="#252A38" />
            <stop offset="100%" stopColor="#353B4C" />
          </linearGradient>

          {/* Gradasi kepala 3D bervolume */}
          <radialGradient id={`head-${uid}`} cx="40%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#4C5468" />
            <stop offset="38%" stopColor="#2E3342" />
            <stop offset="78%" stopColor="#1D202B" />
            <stop offset="100%" stopColor="#13161E" />
          </radialGradient>

          {/* Gradasi jaket hoodie putih-krem dengan shading silinder 3D */}
          <linearGradient id={`hoodie-${uid}`} x1="82" y1="165" x2="176" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EAE5DC" />
            <stop offset="22%" stopColor="#FFFFFF" />
            <stop offset="56%" stopColor="#F9F6F1" />
            <stop offset="86%" stopColor="#EAE4DA" />
            <stop offset="100%" stopColor="#D7D0C4" />
          </linearGradient>

          {/* Gradasi kerah hood bagian dalam (oranye hangat dengan kedalaman) */}
          <linearGradient id={`hoodInner-${uid}`} x1="128" y1="142" x2="128" y2="164" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C43B00" />
            <stop offset="55%" stopColor="#FF5A0A" />
            <stop offset="100%" stopColor="#FF7D36" />
          </linearGradient>

          {/* Gradasi ribbing hem oranye berdimensi */}
          <linearGradient id={`ribOrange-${uid}`} x1="86" y1="216" x2="172" y2="228" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DF4A04" />
            <stop offset="30%" stopColor="#FF6B1E" />
            <stop offset="70%" stopColor="#FF5A0A" />
            <stop offset="100%" stopColor="#C83E00" />
          </linearGradient>

          {/* Gradasi lengan jaket kiri & kanan */}
          <linearGradient id={`sleeveL-${uid}`} x1="68" y1="154" x2="96" y2="184" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#EFEAE1" />
            <stop offset="100%" stopColor="#DCD5C9" />
          </linearGradient>
          <linearGradient id={`sleeveR-${uid}`} x1="158" y1="140" x2="192" y2="176" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#EAE4DA" />
            <stop offset="100%" stopColor="#CFC7BA" />
          </linearGradient>

          {/* Gradasi saku kangaroo (sedikit lebih teduh agar terlihat timbul) */}
          <linearGradient id={`pocket-${uid}`} x1="128" y1="196" x2="128" y2="219" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBF9F5" />
            <stop offset="100%" stopColor="#E8E2D8" />
          </linearGradient>

          {/* Gradasi telinga dalam & ujung ekor oranye berdimensi */}
          <radialGradient id={`earIn-${uid}`} cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FF9650" />
            <stop offset="55%" stopColor="#FF5A0A" />
            <stop offset="100%" stopColor="#B83500" />
          </radialGradient>

          {/* Gradasi putih mata (bayangan tipis di atas agar bola mata tampak bulat) */}
          <linearGradient id={`sclera-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DDE2EC" />
            <stop offset="22%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F7F8FA" />
          </linearGradient>

          {/* Gradasi iris mata amber 3D dengan limbal ring & pantulan bawah */}
          <radialGradient id={`iris-${uid}`} cx="44%" cy="56%" r="58%">
            <stop offset="0%" stopColor="#FFC773" />
            <stop offset="48%" stopColor="#E85E00" />
            <stop offset="82%" stopColor="#852E00" />
            <stop offset="100%" stopColor="#3B1200" />
          </radialGradient>

          {/* Gradasi bantalan kaki (toe beans) hangat */}
          <radialGradient id={`pawPad-${uid}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#C49A90" />
            <stop offset="70%" stopColor="#946B63" />
            <stop offset="100%" stopColor="#6D4B45" />
          </radialGradient>

          {/* Bayangan pijakan lantai */}
          <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#111318" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#111318" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#111318" stopOpacity="0" />
          </radialGradient>

          {/* ClipPath untuk ujung ekor oranye */}
          <clipPath id={`tailClip-${uid}`}>
            <path d="M98 218 C66 226, 35 208, 31 176 C28 154, 37 136, 29 121 C24 111, 11 114, 12 129 C13 148, 12 167, 18 187 C26 221, 61 241, 100 232 Z" />
          </clipPath>

          {/* ClipPath mata kiri & kanan agar pupil tidak keluar sclera */}
          <clipPath id={`eyeL-${uid}`}>
            <ellipse cx="105" cy="98" rx="14.5" ry="15.8" />
          </clipPath>
          <clipPath id={`eyeR-${uid}`}>
            <ellipse cx="151" cy="98" rx="14.5" ry="15.8" />
          </clipPath>
        </defs>

        {/* Bayangan lantai — menyatu dengan pijakan, mengecil saat melompat */}
        <ellipse
          cx="128"
          cy="271"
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
              d="M98 218 C66 226, 35 208, 31 176 C28 154, 37 136, 29 121 C24 111, 11 114, 12 129 C13 148, 12 167, 18 187 C26 221, 61 241, 100 232 Z"
              fill={`url(#fur-${uid})`}
            />
            {/* Ujung ekor oranye dengan batas bulu halus */}
            <g clipPath={`url(#tailClip-${uid})`}>
              <path
                d="M4 104 H52 V151 Q41 143 33 153 Q25 143 17 152 Q10 145 4 151 Z"
                fill={`url(#earIn-${uid})`}
              />
            </g>
            {/* Rim cahaya halus di lengkungan ekor */}
            <path
              d="M20 128 C20 147, 19 168, 25 186 C32 206, 51 221, 74 226"
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          {/* KAKI & TELAPAK (menapak mantap + bayangan hem jaket) */}
          <g className="mascot-legs">
            {/* Pinggul bawah */}
            <path d="M96 216 H160 V238 Q128 244 96 238 Z" fill={`url(#fur-${uid})`} />

            {/* Kaki kiri */}
            <path
              d="M96 219 C93 233, 94 247, 96 256 C97 262, 102 266, 110 266 C118 266, 123 262, 124 255 C125 246, 125 235, 125 227 Z"
              fill={`url(#fur-${uid})`}
            />
            {/* Highlight paha kiri */}
            <path d="M101 231 C100 240, 100 249, 102 255" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="2.5" strokeLinecap="round" />
            {/* Telapak kaki kiri */}
            <ellipse cx="109" cy="261" rx="16.5" ry="8.5" fill="#1A1E28" />
            <ellipse cx="105" cy="258.5" rx="7" ry="2.4" fill="#FFFFFF" fillOpacity="0.08" />
            <path d="M102 259 C102 264 103 267 103 268 M110 260 C110 265 110 267 110 269" stroke="#0E1016" strokeWidth="1.7" strokeLinecap="round" />

            {/* Kaki kanan */}
            <path
              d="M131 227 C131 235, 131 246, 132 255 C133 262, 138 266, 146 266 C154 266, 159 262, 160 256 C162 247, 163 233, 160 219 Z"
              fill={`url(#fur-${uid})`}
            />
            <path d="M138 232 C137 241, 137 249, 139 255" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="2.2" strokeLinecap="round" />
            {/* Telapak kaki kanan */}
            <ellipse cx="147" cy="261" rx="16.5" ry="8.5" fill="#1A1E28" />
            <ellipse cx="143" cy="258.5" rx="7" ry="2.4" fill="#FFFFFF" fillOpacity="0.08" />
            <path d="M146 260 C146 265 146 267 146 269 M154 259 C154 264 153 267 153 268" stroke="#0E1016" strokeWidth="1.7" strokeLinecap="round" />

            {/* Bayangan jatuh (cast shadow) dari hem jaket ke paha */}
            <path d="M94 223 Q128 231 162 223 L161 231 Q128 238 95 231 Z" fill="#0B0D12" fillOpacity="0.45" />
          </g>

          {/* BAGIAN ATAS TUBUH (bernapas lembut) */}
          <g className="mascot-breathe">
            {/* KOSTUM HOODIE STREETWEAR KREASIQ (badan + tudung; lengan jaket ikut bergerak bersama lengan kucing) */}
            <g className="mascot-hoodie-back">
              {/* Tudung hood terlipat rapi di belakang bahu & leher pendek */}
              <path
                d="M85 153 C83 141, 99 136, 128 136 C157 136, 173 141, 171 153 C169 164, 152 167, 128 167 C104 167, 87 164, 85 153 Z"
                fill="#EAE4DA"
                stroke="#CFC8BC"
                strokeWidth="1.2"
              />
              {/* Lapisan dalam hood warna oranye Kreasiq */}
              <path
                d="M92 150 C95 142, 110 139, 128 139 C146 139, 161 142, 164 150 C162 159, 146 163, 128 163 C110 163, 94 159, 92 150 Z"
                fill={`url(#hoodInner-${uid})`}
              />
            </g>

            {/* Lengan KIRI + lengan baju kiri menyatu agar ikut bergoyang serasi */}
            <g className="mascot-arm-left">
              {/* Lengan bulu kucing kiri */}
              <path
                d="M90 167 C77 174, 68 187, 65 203 C63 211, 75 215, 81 207 C86 197, 91 186, 97 179 Z"
                fill={`url(#fur-${uid})`}
              />
              <path
                d="M83 175 C75 182, 71 191, 69 201"
                stroke="#FFFFFF"
                strokeOpacity="0.14"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Telapak tangan kiri dengan jempol & 3 jari membulat */}
              <g transform="translate(70, 209) rotate(14)">
                <ellipse cx="0" cy="0" rx="11" ry="9.8" fill="#232835" />
                <ellipse cx="-2" cy="-3" rx="5.5" ry="3.2" fill="#FFFFFF" fillOpacity="0.07" />
                <ellipse cx="9.2" cy="-2" rx="4.4" ry="3.3" transform="rotate(-24 9.2 -2)" fill="#232835" />
                <circle cx="-6" cy="7.6" r="3.5" fill="#232835" />
                <circle cx="-0.3" cy="9.2" r="3.6" fill="#232835" />
                <circle cx="5.2" cy="7.6" r="3.4" fill="#232835" />
                <path
                  d="M-3.4 5.5 L-2.9 9.6 M2.3 5.8 L2.3 9.6"
                  stroke="#101219"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </g>
              {/* Lengan pendek hoodie kiri membungkus lengan atas kiri dengan pas */}
              <path
                d="M95 152 C82 155, 73 166, 70 179 C76 184, 85 185, 92 180 L97 162 Z"
                fill={`url(#sleeveL-${uid})`}
                stroke="#CFC8BC"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M70 178 C76 182.5, 84 183.5, 91 179.5"
                stroke="#FF5A0A"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </g>

            {/* Lengan KANAN melambai + lengan baju kanan terangkat searah & ikut melambai! */}
            {pose !== 'think' && (
              <g className="mascot-arm-wave">
                {/* Lengan bulu kucing kanan terangkat ke atas-kanan */}
                <path
                  d="M161 168 C179 160, 195 147, 206 132 C211 124, 201 115, 193 123 C184 133, 173 144, 158 153 Z"
                  fill={`url(#fur-${uid})`}
                />
                <path
                  d="M174 148 C184 141, 192 133, 198 125"
                  stroke="#FFFFFF"
                  strokeOpacity="0.13"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Telapak melambai + toe beans berdimensi */}
                <g transform="translate(204, 125) rotate(26)">
                  <ellipse cx="0" cy="0" rx="13.8" ry="12.2" fill="#232835" />
                  <circle cx="-10" cy="-9.2" r="4.4" fill="#232835" />
                  <circle cx="-3" cy="-13.2" r="4.4" fill="#232835" />
                  <circle cx="5" cy="-12.2" r="4.4" fill="#232835" />
                  <circle cx="11" cy="-6.2" r="4.2" fill="#232835" />
                  <ellipse cx="0" cy="1.6" rx="6.2" ry="5.1" fill={`url(#pawPad-${uid})`} />
                  <ellipse cx="-1.5" cy="0" rx="2.2" ry="1.2" fill="#FFFFFF" fillOpacity="0.22" />
                  <circle cx="-9.6" cy="-8.7" r="2.2" fill={`url(#pawPad-${uid})`} />
                  <circle cx="-3" cy="-12.2" r="2.2" fill={`url(#pawPad-${uid})`} />
                  <circle cx="4.8" cy="-11.7" r="2.2" fill={`url(#pawPad-${uid})`} />
                  <circle cx="10.2" cy="-5.9" r="2" fill={`url(#pawPad-${uid})`} />
                </g>
                {/* Lengan baju hoodie kanan mengarah KE ATAS mengikuti lengan yang melambai */}
                <path
                  d="M159 152 C167 146, 175 140, 181 135 C188 139, 192 146, 192 154 C184 161, 174 167, 163 171 Z"
                  fill={`url(#sleeveR-${uid})`}
                  stroke="#CFC8BC"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                {/* Manset oranye melingkar pas di lengan yang terangkat */}
                <path
                  d="M180.5 135.5 C186.5 139.5, 190.5 146, 191.2 153.5"
                  stroke="#FF5A0A"
                  strokeWidth="3.3"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Badan utama hoodie putih-krem */}
            <g className="mascot-hoodie">
              <path
                d="M93 151 C105 158, 116 161, 128 161 C140 161, 151 158, 163 151 C170 167, 172 192, 169 217 C168 223, 156 227, 128 227 C100 227, 88 223, 87 217 C84 192, 86 167, 93 151 Z"
                fill={`url(#hoodie-${uid})`}
                stroke="#CFC8BC"
                strokeWidth="1.2"
              />

              {/* Garis jahitan bahu raglan + lipatan kain halus di sisi badan */}
              <path
                d="M96 155 C93 166, 92 177, 94 186 M160 155 C163 166, 164 177, 162 186"
                stroke="#D8D1C6"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M91 205 Q96 208 100 206 M165 205 Q160 208 156 206"
                stroke="#CFC8BC"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Saku depan kangaroo pocket asli dengan bayangan halus & jahitan */}
              <path
                d="M102 198 H154 L160 215 C144 218, 112 218, 96 215 Z"
                fill={`url(#pocket-${uid})`}
                stroke="#D4CEC3"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M102 198 C99 203, 97 209, 96 214 M154 198 C157 203, 159 209, 160 214"
                stroke="#BDB6A8"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M104 200.5 H152"
                stroke="#D5CFC4"
                strokeWidth="1"
                strokeDasharray="3 2.5"
                strokeLinecap="round"
              />

              {/* Ribbing hem bawah warna oranye Kreasiq + garis tekstur rajut */}
              <path
                d="M87 215 C102 219, 154 219, 169 215 C170 222, 158 227, 128 227 C98 227, 86 222, 87 215 Z"
                fill={`url(#ribOrange-${uid})`}
              />
              <path
                d="M98 218 V225 M108 219 V226 M118 219.5 V226.5 M128 219.5 V226.5 M138 219.5 V226.5 M148 219 V226 M158 218 V225"
                stroke="#B83500"
                strokeOpacity="0.28"
                strokeWidth="1.1"
                strokeLinecap="round"
              />

              {/* LOGO KREASIQ ASLI di dada jaket (hitam #111318 + oranye #FF5A0A) */}
              <g transform="translate(113, 168) scale(0.3)">
                <path
                  d="M16 16 L70 16 L51 37 L35 37 L35 61 L51 61 L51 77 L16 77 Z"
                  fill="#111318"
                />
                <path d="M51 39 L70 58 L51 58 Z" fill="#FF5A0A" />
                <rect x="66" y="58" width="18" height="26" fill="#FF5A0A" />
              </g>

              {/* Leher kucing PENDEK & natural (tidak kepanjangan) di bukaan kerah hoodie */}
              <path
                d="M114 143 H142 L141 155 C135 160, 121 160, 115 155 Z"
                fill={`url(#neck-${uid})`}
              />
              <path
                d="M120 153 Q124 156.5 128 153.5 Q132 156.5 136 153"
                stroke="#3A4052"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Lipatan kerah depan hoodie yang memeluk leher pendek dengan pas */}
              <path
                d="M93 150 C104 160, 117 163, 128 163 C139 163, 152 160, 163 150"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M93 152 C104 162, 117 165, 128 165 C139 165, 152 162, 163 152"
                stroke="#D4CEC2"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              />

              {/* Bayangan lembut tali hoodie di kain putih */}
              <path
                d="M117 164 C115 172, 115 180, 116 186 M143 164 C145 172, 145 180, 144 186"
                stroke="#111318"
                strokeOpacity="0.12"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Lubang grommet logam + tali hoodie oranye melengkung alami */}
              <circle cx="115" cy="161" r="2.7" fill="#9CA3AF" stroke="#4B5563" strokeWidth="0.9" />
              <circle cx="141" cy="161" r="2.7" fill="#9CA3AF" stroke="#4B5563" strokeWidth="0.9" />
              <path
                d="M115 162 C113 170, 113.5 177, 114.5 184"
                stroke="#FF5A0A"
                strokeWidth="2.9"
                strokeLinecap="round"
              />
              <path
                d="M141 162 C143 170, 142.5 177, 141.5 184"
                stroke="#FF5A0A"
                strokeWidth="2.9"
                strokeLinecap="round"
              />
              {/* Ujung aglet tali hoodie */}
              <rect x="113" y="183" width="3.2" height="5" rx="1.4" fill="#1F2430" />
              <rect x="139.8" y="183" width="3.2" height="5" rx="1.4" fill="#1F2430" />
            </g>

            {/* KEPALA KUCING BERDIMENSI (mengikuti arah kursor + bayangan dagu ke leher) */}
            <g className={`mascot-head-base ${pose === 'think' ? 'mascot-head-think' : ''}`}>
              <g ref={headTiltRef} className="mascot-head-tilt">
                {/* Bayangan halus bawah dagu ke leher */}
                <ellipse cx="128" cy="148" rx="15" ry="4" fill="#0A0C12" fillOpacity="0.42" />

                {/* Telinga kiri (berkedut alami) */}
                <g className="mascot-ear-left">
                  <path
                    d="M78 79 C66 57, 67 32, 75 25 C84 19, 104 34, 115 54 Z"
                    fill={`url(#fur-${uid})`}
                    stroke="#141720"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  {/* Rim cahaya tipis di sisi luar telinga kiri */}
                  <path d="M74 68 C68 52, 69 34, 76 28" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.8" strokeLinecap="round" />
                  {/* Bagian dalam telinga oranye dengan kedalaman */}
                  <path
                    d="M82 73 C75 58, 76 40, 81 36 C86 32, 99 42, 108 57 Z"
                    fill={`url(#earIn-${uid})`}
                  />
                  {/* Bayangan rongga telinga + jambul bulu pangkal */}
                  <path d="M84 71 Q91 61 103 62 L98 69 Z" fill="#8C2800" fillOpacity="0.35" />
                  <path d="M81 73 Q88 64 97 67" stroke="#282C3A" strokeWidth="4.2" strokeLinecap="round" />
                </g>

                {/* Telinga kanan (berkedut alami) */}
                <g className="mascot-ear-right">
                  <path
                    d="M178 79 C190 57, 189 32, 181 25 C172 19, 152 34, 141 54 Z"
                    fill={`url(#fur-${uid})`}
                    stroke="#141720"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path d="M182 68 C188 52, 187 34, 180 28" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1.6" strokeLinecap="round" />
                  <path
                    d="M174 73 C181 58, 180 40, 175 36 C170 32, 157 42, 148 57 Z"
                    fill={`url(#earIn-${uid})`}
                  />
                  <path d="M172 71 Q165 61 153 62 L158 69 Z" fill="#8C2800" fillOpacity="0.35" />
                  <path d="M175 73 Q168 64 159 67" stroke="#282C3A" strokeWidth="4.2" strokeLinecap="round" />
                </g>

                {/* Bentuk kepala kucing yang lebih lembut, berbulu, & tirus alami ke dagu */}
                <path
                  d="M128 49
                     C123 41, 117 42, 119 50
                     C94 51, 74 69, 72 95
                     C66 100, 64 106, 70 110
                     C66 115, 70 122, 78 123
                     C87 139, 107 147, 128 147
                     C149 147, 169 139, 178 123
                     C186 122, 190 115, 186 110
                     C192 106, 190 100, 184 95
                     C182 69, 162 51, 138 50
                     C141 41, 134 39, 130 46
                     C129 47, 128.5 48, 128 49 Z"
                  fill={`url(#head-${uid})`}
                />

                {/* Cahaya dahi lembut agar kepala tampak bulat bervolume */}
                <ellipse cx="122" cy="66" rx="26" ry="11" fill="#FFFFFF" fillOpacity="0.08" />

                {/* Aksen garis pipi oranye khas maskot kucing Kreasiq */}
                <g opacity="0.95">
                  <rect x="79" y="109" width="12.5" height="4.4" rx="2.2" transform="rotate(-8 85 111)" fill="#FF6B1A" />
                  <rect x="82" y="118" width="9.8" height="3.8" rx="1.9" transform="rotate(-14 87 120)" fill="#FF5A0A" />
                  <rect x="164.5" y="109" width="12.5" height="4.4" rx="2.2" transform="rotate(8 171 111)" fill="#FF6B1A" />
                  <rect x="164" y="118" width="9.8" height="3.8" rx="1.9" transform="rotate(14 169 120)" fill="#FF5A0A" />
                </g>

                {/* Kumis tipis melengkung elegan */}
                <g stroke="#E5E7EB" strokeOpacity="0.58" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M91 116 Q76 113.5 62 116.5" />
                  <path d="M92 122 Q78 123 66 128" />
                  <path d="M165 116 Q180 113.5 194 116.5" />
                  <path d="M164 122 Q178 123 190 128" />
                </g>

                {/* Alis lembut berdimensi */}
                <path
                  d={pose === 'think' ? 'M94 77 Q105 73 115 77' : 'M95 78 Q105 74 115 78'}
                  stroke="#5B657C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d={pose === 'think' ? 'M141 73 Q152 68 163 74' : 'M141 78 Q151 74 161 78'}
                  stroke="#5B657C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* MATA BERDIMENSI (berubah ^ ^ saat senang/diklik, atau mata 3D melirik kursor & berkedip) */}
                {showHappyFace ? (
                  <g className="mascot-eyes-happy">
                    <ellipse cx="98" cy="112" rx="9.5" ry="5" fill="#FF6B2B" fillOpacity="0.28" />
                    <ellipse cx="158" cy="112" rx="9.5" ry="5" fill="#FF6B2B" fillOpacity="0.28" />
                    <path
                      d="M93 101 Q105 86 117 101"
                      stroke="#FFF7F2"
                      strokeWidth="4.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M139 101 Q151 86 163 101"
                      stroke="#FFF7F2"
                      strokeWidth="4.4"
                      strokeLinecap="round"
                    />
                  </g>
                ) : (
                  <g>
                    {/* Rongga kelopak mata tipis agar mata terasa masuk ke wajah */}
                    <ellipse cx="105" cy="99" rx="15.8" ry="16.8" fill="#141720" fillOpacity="0.55" />
                    <ellipse cx="151" cy="99" rx="15.8" ry="16.8" fill="#141720" fillOpacity="0.55" />

                    {/* Sclera putih bergradasi */}
                    <ellipse cx="105" cy="98" rx="14.5" ry="15.8" fill={`url(#sclera-${uid})`} />
                    <ellipse cx="151" cy="98" rx="14.5" ry="15.8" fill={`url(#sclera-${uid})`} />

                    {/* Mata kiri: iris 3D + limbal ring + kilau bawah + kelopak kedip */}
                    <g clipPath={`url(#eyeL-${uid})`}>
                      <g ref={pupilLeftRef} className="mascot-pupil-track">
                        <circle cx="106" cy="99" r="10.8" fill={`url(#iris-${uid})`} />
                        <path d="M99 104 Q106 109.5 113 104" stroke="#FFD699" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                        <circle cx="106" cy="99" r="6.2" fill="#0F1117" />
                        <circle cx="102.2" cy="94.2" r="3.1" fill="#FFFFFF" />
                        <circle cx="110" cy="103.2" r="1.4" fill="#FFFFFF" fillOpacity="0.88" />
                      </g>
                      <rect
                        x="88"
                        y="79"
                        width="34"
                        height="38"
                        fill="#2A2F3D"
                        className="mascot-eyelid"
                      />
                    </g>

                    {/* Mata kanan */}
                    <g clipPath={`url(#eyeR-${uid})`}>
                      <g ref={pupilRightRef} className="mascot-pupil-track">
                        <circle cx="150" cy="99" r="10.8" fill={`url(#iris-${uid})`} />
                        <path d="M143 104 Q150 109.5 157 104" stroke="#FFD699" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                        <circle cx="150" cy="99" r="6.2" fill="#0F1117" />
                        <circle cx="146.2" cy="94.2" r="3.1" fill="#FFFFFF" />
                        <circle cx="154" cy="103.2" r="1.4" fill="#FFFFFF" fillOpacity="0.88" />
                      </g>
                      <rect
                        x="134"
                        y="79"
                        width="34"
                        height="38"
                        fill="#2A2F3D"
                        className="mascot-eyelid"
                      />
                    </g>

                    {/* Garis bulu mata atas yang memeluk mata */}
                    <path
                      d="M90.5 96 C92 79, 118 79, 119.5 96"
                      stroke="#12141C"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M136.5 96 C138 79, 164 79, 165.5 96"
                      stroke="#12141C"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Bantalan moncong 3D (kiri-kanan lembut + dagu) */}
                <ellipse cx="121" cy="121" rx="9.5" ry="7.2" fill="#353B4B" fillOpacity="0.72" />
                <ellipse cx="135" cy="121" rx="9.5" ry="7.2" fill="#353B4B" fillOpacity="0.72" />
                <ellipse cx="128" cy="130" rx="8" ry="4.5" fill="#2A2F3D" fillOpacity="0.8" />

                {/* Hidung kucing 3D mengkilap */}
                <path
                  d="M123.2 113.2 C123.2 111, 132.8 111, 132.8 113.2 C132.8 116, 129.6 118.4, 128 118.4 C126.4 118.4, 123.2 116, 123.2 113.2 Z"
                  fill="#151318"
                />
                <ellipse cx="126.8" cy="113" rx="2.5" ry="1" fill="#FFFFFF" fillOpacity="0.45" />

                {/* Mulut ekspresif */}
                {showHappyFace ? (
                  <g>
                    <path
                      d="M117 121 Q128 134 139 121 Q128 124 117 121 Z"
                      fill="#12141B"
                    />
                    <ellipse cx="128" cy="126.8" rx="5.5" ry="3.2" fill="#FF7B89" />
                  </g>
                ) : pose === 'think' ? (
                  <path
                    d="M121 122.5 Q128 126.8 135.5 121.5"
                    stroke="#111318"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                ) : (
                  <g>
                    <path
                      d="M128 118.4 V121.6 M118.5 121.6 Q123.5 127.6 128 122.2 Q132.5 127.6 137.5 121.6"
                      stroke="#111318"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {isHovered && (
                      <ellipse cx="128" cy="125.8" rx="3.5" ry="2.2" fill="#FF7B89" />
                    )}
                  </g>
                )}
              </g>
            </g>

            {/* Lengan kanan pendek & proporsional terlipat ke dagu khusus pose "think" */}
            {pose === 'think' && (
              <g className="mascot-arm-think">
                {/* Siku pendek sejajar dada, langsung menekuk rapi ke dagu */}
                <path
                  d="M169 170 C176 175, 175 182, 167 182 C158 182, 152 170, 148 153"
                  stroke={`url(#fur-${uid})`}
                  strokeWidth="13.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d="M171 173 C174 176, 173 179, 168 180"
                  stroke="#FFFFFF"
                  strokeOpacity="0.14"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Lengan pendek hoodie kanan membungkus bahu ke arah siku */}
                <path
                  d="M161 152 C173 154, 181 162, 182 173 C176 177, 168 178, 162 174 L159 160 Z"
                  fill={`url(#sleeveR-${uid})`}
                  stroke="#CFC8BC"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M181.5 172.5 C176 176, 169 177, 163 173.5"
                  stroke="#FF5A0A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Telapak tangan bertumpu di dagu */}
                <g transform="translate(146, 148) rotate(-20)">
                  <ellipse cx="0" cy="0" rx="11" ry="9.5" fill="#232835" stroke="#13161E" strokeWidth="1.2" />
                  <path d="M-4.8 -4.5 V2 M0 -6.5 V2 M4.8 -4.5 V1" stroke="#12141B" strokeWidth="1.4" strokeLinecap="round" />
                </g>
              </g>
            )}
          </g>

          {/* AKSESORI MELAYANG SESUAI POSE */}
          {pose === 'think' && !isExcited && (
            <g className="mascot-float-icon" transform="translate(218, 48)">
              <circle cx="0" cy="0" r="19" fill="#FFF3EB" stroke="#FF5A0A" strokeOpacity="0.3" strokeWidth="1.6" />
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
            <g className="mascot-float-icon" transform="translate(218, 48)">
              <circle cx="0" cy="0" r="19" fill="#FFF3EB" stroke="#FF5A0A" strokeOpacity="0.3" strokeWidth="1.6" />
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
              <path d="M54 54 L57 46 L60 54 L68 57 L60 60 L57 68 L54 60 L46 57 Z" />
              <path d="M202 52 L204.5 45 L207 52 L214 54.5 L207 57 L204.5 64 L202 57 L195 54.5 Z" />
              <circle cx="188" cy="30" r="3.5" fill="#FF8A42" />
              <circle cx="70" cy="32" r="2.8" fill="#FF8A42" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

export default Mascot;
