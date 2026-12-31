import { PointerEvent, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const VELVET_TEXTURE = '/src/assets/images/burgundy_velvet_texture_1798688142791.jpg';

interface GiftBoxSectionProps {
  onOpenGift: () => void;
}

/**
 * Genuine interactive CSS 3D luxury burgundy-velvet & gold-satin gift box.
 * Uses full 3D geometry (preserve-3d) with 6 textured velvet base walls,
 * overhanging 3D lid, wrapping metallic gold ribbons on every face,
 * sculpted multi-loop satin bow, internal golden light, and animated 3D lid opening.
 */
export function GiftBoxSection({ onOpenGift }: GiftBoxSectionProps) {
  const [tilt, setTilt] = useState({ rx: -20, ry: -28 });
  const [opening, setOpening] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (opening) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -20 - ny * 14,
      ry: -28 + nx * 24,
    });
  };

  const handlePointerLeave = () => {
    if (!opening) {
      setTilt({ rx: -20, ry: -28 });
    }
  };

  const handleTriggerOpen = () => {
    if (opening) return;
    setOpening(true);
    const t1 = window.setTimeout(() => {
      onOpenGift();
      const t2 = window.setTimeout(() => setOpening(false), 600);
      timersRef.current.push(t2);
    }, 520);
    timersRef.current.push(t1);
  };

  // Shared realistic plush burgundy velvet face style
  const velvetFace = (brightness: string) => ({
    backgroundImage: `linear-gradient(${brightness}, ${brightness}), url(${VELVET_TEXTURE})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  });

  return (
    <section
      id="dernier-cadeau"
      aria-labelledby="gift-heading"
      className="relative overflow-hidden border-t border-[#C9A45C]/25 bg-gradient-to-b from-[#0A0F1D] via-[#0B1020] to-[#070A12] px-6 py-24 text-center sm:px-10 sm:py-32"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <p className="font-sans text-[11px] tracking-[0.24em] text-[#E4C47C]/90 uppercase">
          Dernière surprise
        </p>
        <h2
          id="gift-heading"
          className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#FBF9F5]"
        >
          Ce n’est pas encore fini…
        </h2>
        <p className="mt-3 max-w-md font-serif text-[16px] leading-relaxed text-[#FBF9F5]/78">
          Avant de refermer cette nuit sous la lune, il te reste un dernier cadeau à ouvrir.
        </p>

        {/* True 3D Interactive Gift Box Stage */}
        <button
          type="button"
          onClick={handleTriggerOpen}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label="Ouvrir la boîte à cadeau en 3D"
          className="group relative mt-14 flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#E4C47C]"
        >
          {/* Warm ambient halo beneath the 3D box */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[46%] left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A45C]/20 blur-3xl transition-transform duration-500 group-hover:scale-125 group-hover:bg-[#E4C47C]/30"
          />

          {/* 3D Perspective Viewport */}
          <div className="gift-scene relative flex h-[250px] w-[260px] items-center justify-center sm:h-[270px] sm:w-[290px]">
            {/* Grounded studio contact shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-1/2 h-12 w-44 -translate-x-1/2 rounded-full bg-[#010308]/90 blur-xl transition-transform duration-500 group-hover:scale-105"
            />

            {/* Rotating 3D Cube Assembly (base 152x112x152) */}
            <div
              className="relative h-[112px] w-[152px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
              style={{
                transform: `rotateX(${opening ? -26 : tilt.rx}deg) rotateY(${opening ? -16 : tilt.ry}deg) translateY(${opening ? 10 : 0}px)`,
              }}
            >
              {/* Warm golden interior glow emerging when lid opens */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 top-0 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,244,196,0.95)_0%,rgba(228,196,124,0.5)_38%,transparent_72%)] blur-md transition-opacity duration-500 [transform:rotateX(90deg)_translateZ(20px)] ${
                  opening ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* BASE: Front Face */}
              <div
                className="absolute inset-0 overflow-hidden border border-[#E4C47C]/18"
                style={{
                  ...velvetFace('rgba(20,4,8,0.12)'),
                  transform: 'translateZ(76px)',
                }}
              >
                <span className="absolute inset-y-0 left-1/2 w-[26px] -translate-x-1/2 bg-gradient-to-r from-[#8F6520] via-[#F4D992] to-[#9E7024] shadow-[0_0_8px_rgba(20,10,2,0.5)]" />
                <span className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#160306]/70 to-transparent" />
              </div>

              {/* BASE: Back Face */}
              <div
                className="absolute inset-0 overflow-hidden border border-[#E4C47C]/15"
                style={{
                  ...velvetFace('rgba(16,3,6,0.45)'),
                  transform: 'rotateY(180deg) translateZ(76px)',
                }}
              >
                <span className="absolute inset-y-0 left-1/2 w-[26px] -translate-x-1/2 bg-gradient-to-r from-[#7D5618] via-[#C9A04E] to-[#7D5618]" />
              </div>

              {/* BASE: Right Face */}
              <div
                className="absolute inset-0 overflow-hidden border border-[#E4C47C]/15"
                style={{
                  ...velvetFace('rgba(12,2,5,0.34)'),
                  transform: 'rotateY(90deg) translateZ(76px)',
                }}
              >
                <span className="absolute inset-y-0 left-1/2 w-[26px] -translate-x-1/2 bg-gradient-to-r from-[#765018] via-[#D9B462] to-[#7D5518]" />
                <span className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#160306]/75 to-transparent" />
              </div>

              {/* BASE: Left Face */}
              <div
                className="absolute inset-0 overflow-hidden border border-[#E4C47C]/18"
                style={{
                  ...velvetFace('rgba(255,215,215,0.06)'),
                  transform: 'rotateY(-90deg) translateZ(76px)',
                }}
              >
                <span className="absolute inset-y-0 left-1/2 w-[26px] -translate-x-1/2 bg-gradient-to-r from-[#A57828] via-[#F7DFA0] to-[#986B22]" />
                <span className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#160306]/60 to-transparent" />
              </div>

              {/* BASE: Bottom Face (shadow base) */}
              <div
                className="absolute left-0 top-0 h-[152px] w-[152px] bg-[#1E050A]"
                style={{
                  transform: 'rotateX(-90deg) translateZ(36px)',
                }}
              />

              {/* BASE: Inside Dark Golden Hollow */}
              <div
                className="absolute left-0 top-0 h-[152px] w-[152px] bg-[radial-gradient(circle,rgba(244,210,126,0.45)_0%,#2E0D15_58%,#130306_100%)]"
                style={{
                  transform: 'rotateX(90deg) translateZ(75px)',
                }}
              />

              {/* OVERHANGING 3D LID ASSEMBLY (164 x 34 x 164) — lifts & hinges open smoothly */}
              <div
                className="absolute -left-[6px] -top-[20px] h-[34px] w-[164px] origin-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
                style={{
                  transform: opening
                    ? 'translateY(-78px) translateZ(-36px) rotateX(58deg) rotateZ(-6deg)'
                    : 'translateY(0px) translateZ(0px) rotateX(0deg)',
                }}
              >
                {/* LID: Front Rim */}
                <div
                  className="absolute inset-0 overflow-hidden border border-[#E4C47C]/26 shadow-[0_6px_12px_rgba(4,2,6,0.45)]"
                  style={{
                    ...velvetFace('rgba(24,5,9,0.06)'),
                    transform: 'translateZ(82px)',
                  }}
                >
                  <span className="absolute inset-y-0 left-1/2 w-[28px] -translate-x-1/2 bg-gradient-to-r from-[#9E7024] via-[#F7DF9C] to-[#986B22]" />
                </div>

                {/* LID: Back Rim */}
                <div
                  className="absolute inset-0 overflow-hidden border border-[#E4C47C]/20"
                  style={{
                    ...velvetFace('rgba(16,3,6,0.45)'),
                    transform: 'rotateY(180deg) translateZ(82px)',
                  }}
                >
                  <span className="absolute inset-y-0 left-1/2 w-[28px] -translate-x-1/2 bg-gradient-to-r from-[#7D5518] via-[#C9A04E] to-[#7D5518]" />
                </div>

                {/* LID: Right Rim */}
                <div
                  className="absolute inset-0 overflow-hidden border border-[#E4C47C]/22"
                  style={{
                    ...velvetFace('rgba(14,3,6,0.28)'),
                    transform: 'rotateY(90deg) translateZ(82px)',
                  }}
                >
                  <span className="absolute inset-y-0 left-1/2 w-[28px] -translate-x-1/2 bg-gradient-to-r from-[#7D5518] via-[#E1BD6E] to-[#7D5518]" />
                </div>

                {/* LID: Left Rim */}
                <div
                  className="absolute inset-0 overflow-hidden border border-[#E4C47C]/24"
                  style={{
                    ...velvetFace('rgba(255,220,220,0.10)'),
                    transform: 'rotateY(-90deg) translateZ(82px)',
                  }}
                >
                  <span className="absolute inset-y-0 left-1/2 w-[28px] -translate-x-1/2 bg-gradient-to-r from-[#A57828] via-[#F8E2A6] to-[#986B22]" />
                </div>

                {/* LID: Top Cap with Crossing Gold Satin Ribbons */}
                <div
                  className="absolute left-0 top-0 h-[164px] w-[164px] border border-[#E4C47C]/30 [transform-style:preserve-3d]"
                  style={{
                    ...velvetFace('rgba(255,232,232,0.12)'),
                    transform: 'rotateX(90deg) translateZ(82px)',
                  }}
                >
                  {/* Vertical crossing satin ribbon */}
                  <span className="absolute inset-y-0 left-1/2 w-[28px] -translate-x-1/2 bg-gradient-to-r from-[#9B6E22] via-[#FBE8B0] to-[#9B6E22] shadow-sm" />
                  {/* Horizontal crossing satin ribbon */}
                  <span className="absolute inset-x-0 top-1/2 h-[28px] -translate-y-1/2 bg-gradient-to-b from-[#9B6E22] via-[#FBE8B0] to-[#9B6E22] shadow-sm" />

                  {/* Sculpted multi-loop 3D Satin Bow standing upright on top of the lid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 flex h-16 w-28 -translate-x-1/2 -translate-y-1/2 items-end justify-center [transform:rotateX(-90deg)_translateY(-30px)]"
                  >
                    <svg
                      viewBox="0 0 140 68"
                      className="h-full w-full drop-shadow-[0_6px_12px_rgba(12,6,2,0.62)]"
                    >
                      <defs>
                        <linearGradient id="bow3dL" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FFF0C4" />
                          <stop offset="48%" stopColor="#DAB25A" />
                          <stop offset="100%" stopColor="#895E1B" />
                        </linearGradient>
                        <linearGradient id="bow3dR" x1="100%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#FFF0C4" />
                          <stop offset="48%" stopColor="#CFA54B" />
                          <stop offset="100%" stopColor="#7C5316" />
                        </linearGradient>
                      </defs>
                      {/* Back secondary loops */}
                      <path
                        d="M70 54 C36 52 14 26 32 10 C48 -2 62 20 68 48 Z"
                        fill="url(#bow3dL)"
                        opacity="0.88"
                      />
                      <path
                        d="M70 54 C104 52 126 26 108 10 C92 -2 78 20 72 48 Z"
                        fill="url(#bow3dR)"
                        opacity="0.88"
                      />
                      {/* Front wide sculpted satin loops */}
                      <path
                        d="M68 58 C34 62 8 44 12 24 C16 6 44 12 68 46 Z"
                        fill="url(#bow3dL)"
                        stroke="rgba(104,68,14,0.45)"
                        strokeWidth="0.9"
                      />
                      <path
                        d="M72 58 C106 62 132 44 128 24 C124 6 96 12 72 46 Z"
                        fill="url(#bow3dR)"
                        stroke="rgba(104,68,14,0.45)"
                        strokeWidth="0.9"
                      />
                      {/* Inner shadow folds */}
                      <path
                        d="M62 52 C44 46 24 38 24 26 C26 18 42 22 60 44"
                        fill="rgba(78,48,10,0.28)"
                      />
                      <path
                        d="M78 52 C96 46 116 38 116 26 C114 18 98 22 80 44"
                        fill="rgba(78,48,10,0.28)"
                      />
                      {/* Central wrapped satin knot */}
                      <rect
                        x="58"
                        y="41"
                        width="24"
                        height="20"
                        rx="6"
                        fill="url(#bow3dL)"
                        stroke="rgba(96,62,12,0.55)"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <span className="mt-6 inline-flex rounded-sm border border-[#E4C47C]/75 bg-[#C9A45C]/15 px-8 py-3 font-sans text-xs font-medium tracking-[0.2em] text-[#FBF9F5] uppercase transition-all duration-200 group-hover:bg-[#C9A45C] group-hover:text-[#070A12] whitespace-nowrap shrink-0">
            Ouvrir mon cadeau
          </span>
        </button>
      </div>
    </section>
  );
}

interface GiftFinaleModalProps {
  open: boolean;
  onClose: () => void;
  onReplayCelebration: () => void;
}

const FINALE_PETALS = [
  { left: '6%', dur: '9s', delay: '-0.5s', drift: '48px', spin: '240deg', color: '#E4C47C' },
  { left: '16%', dur: '10.6s', delay: '-3.2s', drift: '-34px', spin: '270deg', color: '#9B3A4A' },
  { left: '28%', dur: '8.7s', delay: '-1.8s', drift: '38px', spin: '210deg', color: '#F5DEA4' },
  { left: '42%', dur: '11.2s', delay: '-4.9s', drift: '-42px', spin: '280deg', color: '#7F2D3A' },
  { left: '58%', dur: '9.4s', delay: '-2.1s', drift: '44px', spin: '250deg', color: '#E4C47C' },
  { left: '72%', dur: '10.8s', delay: '-5.5s', drift: '-36px', spin: '230deg', color: '#B45364' },
  { left: '84%', dur: '9.1s', delay: '-0.9s', drift: '30px', spin: '260deg', color: '#F2D692' },
  { left: '93%', dur: '11.0s', delay: '-3.8s', drift: '-52px', spin: '220deg', color: '#8E2F3E' },
];

/**
 * Majestic full-screen portal animation unveiled when opening the 3D gift box:
 * "Je t'aime, Altesse · Bonne et joyeuse année 2027"
 */
export function GiftFinaleModal({
  open,
  onClose,
  onReplayCelebration,
}: GiftFinaleModalProps) {
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    onReplayCelebration();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cadeau final : Je t’aime Altesse, Bonne et joyeuse année 2027"
      data-interactive-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="animate-veil-in fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-[#050811]/90 p-6 backdrop-blur-md"
    >
      {/* Top-right subtle close icon */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer le cadeau"
        className="fixed right-5 top-5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E4C47C]/40 bg-[#0A0F1D]/70 text-[#E4C47C] transition-colors hover:border-[#E4C47C] hover:bg-[#C9A45C] hover:text-[#070A12]"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Golden burst rays radiating from behind the message */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="animate-finale-halo h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(244,214,138,0.28)_0%,rgba(201,164,92,0.12)_35%,transparent_70%)] blur-2xl" />
      </div>

      {/* Drifting rose petals & gold leaf */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {FINALE_PETALS.map((p, idx) => (
          <span
            key={idx}
            style={{
              left: p.left,
              backgroundColor: p.color,
              ['--dur' as string]: p.dur,
              ['--delay' as string]: p.delay,
              ['--drift-x' as string]: p.drift,
              ['--spin' as string]: p.spin,
            }}
            className="animate-modal-petal absolute -top-6 h-3 w-4 rounded-[65%_35%_60%_40%] opacity-0"
          />
        ))}
      </div>

      {/* Choreographed grand calligraphy reveal */}
      <div
        key={replayKey}
        className="relative z-10 mx-auto my-auto flex max-w-3xl flex-col items-center px-4 text-center"
      >
        <div
          aria-hidden="true"
          className="animate-finale-step-1 mb-6 flex items-center gap-4"
        >
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#E4C47C]" />
          <span className="h-2 w-2 rotate-45 border border-[#E4C47C] bg-[#7F2D3A]" />
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#E4C47C]" />
        </div>

        <h2 className="animate-finale-step-1 font-script text-[clamp(3.6rem,9.5vw,6.8rem)] leading-[1.08] text-[#FBF4E2] drop-shadow-[0_6px_30px_rgba(228,196,124,0.45)]">
          <span className="gold-shimmer-text">Je t’aime, Altesse</span>
        </h2>

        <p className="animate-finale-step-2 mt-4 font-display text-[clamp(1.9rem,4.5vw,3.4rem)] font-medium tracking-[0.04em] text-[#FBF9F5]">
          Bonne et joyeuse année 2027
        </p>

        <div className="animate-finale-step-3 gold-rule my-7 h-px w-44" />

        <p className="animate-finale-step-3 max-w-lg font-serif text-[17px] italic leading-[1.82] text-[#FBF9F5]/86 sm:text-[18px]">
          Mame Anna Diop, ma reine et mon éclat de lune. Que cette année soit aussi douce, noble et
          lumineuse que la place que tu occupes dans mon cœur.
        </p>

        <button
          type="button"
          onClick={handleReplay}
          className="animate-finale-step-4 mt-9 cursor-pointer rounded-sm border border-[#E4C47C]/65 bg-[#C9A45C]/14 px-7 py-2.5 font-sans text-xs font-medium tracking-[0.18em] text-[#E4C47C] uppercase transition-colors hover:bg-[#C9A45C] hover:text-[#070A12] whitespace-nowrap shrink-0"
        >
          Rejouer l’animation
        </button>

        {/* Small discreet bottom arrow to leave */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Quitter le cadeau"
          className="animate-finale-step-4 group mt-10 inline-flex cursor-pointer flex-col items-center gap-1.5 text-[#E4C47C]/80 transition-colors hover:text-[#FBF9F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4C47C]/45 bg-[#0A0F1D]/60 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:border-[#E4C47C] group-hover:bg-[#C9A45C] group-hover:text-[#070A12]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M12 5v14" />
              <path d="m18 13-6 6-6-6" />
            </svg>
          </span>
          <span className="font-sans text-[10px] tracking-[0.18em] uppercase">Quitter</span>
        </button>
      </div>
    </div>,
    document.body
  );
}
