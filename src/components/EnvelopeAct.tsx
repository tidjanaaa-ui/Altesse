import { useEffect, useRef, useState } from 'react';
import { CountdownDisplay } from './CountdownDisplay';
import { RealisticWaxSeal } from './RealisticWaxSeal';

const COTTON_PAPER_TEXTURE = '/src/assets/images/realistic_cotton_envelope_1798685791998.jpg';

type OpenStage = 'sealed' | 'flapping' | 'rising';

interface EnvelopeActProps {
  act: 'arrivee' | 'revelation';
  onCrackStep: (step: 1 | 2 | 3) => void;
  onBeginReveal: () => void;
  onReplayExplosion: () => void;
  onEnterLetter: () => void;
}

export function EnvelopeAct({
  act,
  onCrackStep,
  onBeginReveal,
  onReplayExplosion,
  onEnterLetter,
}: EnvelopeActProps) {
  const [crackStep, setCrackStep] = useState<0 | 1 | 2 | 3>(0);
  const [stage, setStage] = useState<OpenStage>('sealed');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (act === 'arrivee') {
      setCrackStep(0);
      setStage('sealed');
    }
  }, [act]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleAdvanceSeal = () => {
    if (crackStep !== 0) return;

    // Single click triggers the full progressive realistic seal-breaking sequence automatically
    setCrackStep(1);
    onCrackStep(1);

    const t1 = window.setTimeout(() => {
      setCrackStep(2);
      onCrackStep(2);
    }, 320);

    const t2 = window.setTimeout(() => {
      setCrackStep(3);
      onCrackStep(3);
      onBeginReveal();
    }, 660);

    const t3 = window.setTimeout(() => {
      setStage('flapping');
    }, 960);

    const t4 = window.setTimeout(() => {
      setStage('rising');
    }, 1400);

    timersRef.current.push(t1, t2, t3, t4);
  };

  const flapOpen = stage === 'flapping' || stage === 'rising';
  const letterRisen = stage === 'rising';

  return (
    <section
      aria-label="Ouverture de l'enveloppe 2027"
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-between px-6 py-10 sm:py-12"
    >
      {/* Top center live countdown + poetic moonlight dedication */}
      <div className="w-full max-w-2xl text-center">
        <p className="mb-3 font-sans text-[11px] tracking-[0.22em] text-[#E4C47C]/92">
          Vers minuit · 1er janvier 2027
        </p>
        <CountdownDisplay
          targetIso="2027-01-01T00:00:00Z"
          arrivedMessage="L'année 2027 est arrivée, mon Altesse."
          variant="sky"
        />
        <div className="gold-rule mx-auto mt-5 h-px w-48" />
        <p className="mx-auto mt-4 max-w-xl font-display text-[19px] italic leading-relaxed text-[#FBF9F5]/92 drop-shadow-[0_2px_12px_rgba(4,6,14,0.9)] sm:text-[22px]">
          Sous ce ciel nocturne, tu es l’éclat de la lune, mon Altesse.
        </p>
      </div>

      {/* Center Stage: Photorealistic 3D Cotton Envelope OR Act II Revelation */}
      <div className="my-auto flex w-full max-w-2xl flex-col items-center justify-center py-6 sm:py-8">
        {act === 'arrivee' ? (
          <div className="flex w-full flex-col items-center">
            <div className="envelope-stage relative w-full max-w-[476px]">
              {/* Soft grounded moonlight drop shadow underneath */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 left-1/2 h-12 w-[88%] -translate-x-1/2 rounded-full bg-[#02040A]/85 blur-2xl"
              />

              {/* Outer tactile envelope container with subtle 3D posture */}
              <div
                className={`relative aspect-[4/2.62] w-full overflow-visible rounded-[3px] shadow-[0_44px_92px_rgba(2,5,12,0.88),0_0_0_1px_rgba(255,244,218,0.25),0_16px_40px_rgba(201,164,92,0.18)] transition-transform duration-700 ease-out [transform-style:preserve-3d] ${
                  flapOpen
                    ? '[transform:rotateX(7deg)_translateY(14px)]'
                    : crackStep > 0
                      ? '[transform:rotateX(2.5deg)_scale(1.01)]'
                      : 'hover:-translate-y-1 hover:[transform:rotateX(3deg)]'
                }`}
                style={{
                  backgroundImage: `url(${COTTON_PAPER_TEXTURE})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* Warm silver-gold moonlight sheen across envelope backing */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[3px] bg-gradient-to-br from-[#FFFDF7]/52 via-[#F5EDE0]/22 to-[#B59D79]/42"
                />

                {/* Recessed deep pocket interior lining (midnight blue & gold shimmer) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[4px] top-[4px] bottom-[4px] rounded-[2px] bg-gradient-to-b from-[#090F20] via-[#131C36] to-[#0A0F1F]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(228,196,124,0.24),transparent_65%)]" />
                </div>

                {/* Inner thick folded cotton letter emerging gracefully out of the pocket */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-5 top-3 bottom-3 z-[15] flex flex-col items-center justify-center rounded-[2px] border border-[#D4B06A]/65 bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#EFE5D1] px-7 text-center shadow-[0_18px_42px_rgba(4,7,14,0.45)] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    letterRisen
                      ? '-translate-y-[66%] scale-[1.03] opacity-100'
                      : flapOpen
                        ? '-translate-y-[22%] opacity-95'
                        : 'translate-y-2 opacity-0'
                  }`}
                >
                  <div className="absolute inset-2.5 rounded-[1px] border border-[#C9A45C]/35" />
                  <p className="font-sans text-[9px] tracking-[0.26em] text-[#9A7431] uppercase">
                    Nouvel An · 2027
                  </p>
                  <p className="mt-2 font-script text-4xl text-[#7F2D3A]">Pour mon Altesse</p>
                  <div className="my-2.5 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A45C]/70 to-transparent" />
                  <p className="font-display text-[19px] italic text-[#2D2115]">
                    Tu es l’éclat de la lune
                  </p>
                </div>

                {/* Front pocket folds (left, right, bottom) textured with real handmade cotton paper */}
                <svg
                  viewBox="0 0 476 312"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-hidden rounded-[3px]"
                >
                  <defs>
                    <pattern id="cottonFoldReal" patternUnits="userSpaceOnUse" width="476" height="312">
                      <image
                        href={COTTON_PAPER_TEXTURE}
                        x="0"
                        y="0"
                        width="476"
                        height="312"
                        preserveAspectRatio="xMidYMid slice"
                      />
                    </pattern>
                    <linearGradient id="wingLeftShade" x1="0%" y1="0%" x2="100%" y2="55%">
                      <stop offset="0%" stopColor="rgba(255,253,246,0.34)" />
                      <stop offset="70%" stopColor="rgba(210,192,162,0.16)" />
                      <stop offset="100%" stopColor="rgba(122,96,62,0.30)" />
                    </linearGradient>
                    <linearGradient id="wingRightShade" x1="100%" y1="0%" x2="0%" y2="55%">
                      <stop offset="0%" stopColor="rgba(244,234,216,0.12)" />
                      <stop offset="70%" stopColor="rgba(168,144,108,0.22)" />
                      <stop offset="100%" stopColor="rgba(98,76,46,0.36)" />
                    </linearGradient>
                    <linearGradient id="wingBottomShade" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255,252,244,0.38)" />
                      <stop offset="28%" stopColor="rgba(232,218,194,0.08)" />
                      <stop offset="100%" stopColor="rgba(126,100,66,0.28)" />
                    </linearGradient>
                    <filter id="seamDrop" x="-10%" y="-15%" width="120%" height="135%">
                      <feDropShadow dx="0" dy="-4" stdDeviation="5" floodColor="#231708" floodOpacity="0.26" />
                    </filter>
                  </defs>

                  <polygon points="0,0 238,162 0,312" fill="url(#cottonFoldReal)" />
                  <polygon points="0,0 238,162 0,312" fill="url(#wingLeftShade)" />
                  <line x1="0" y1="0" x2="238" y2="162" stroke="rgba(110,84,48,0.22)" strokeWidth="1" />

                  <polygon points="476,0 238,162 476,312" fill="url(#cottonFoldReal)" />
                  <polygon points="476,0 238,162 476,312" fill="url(#wingRightShade)" />
                  <line x1="476" y1="0" x2="238" y2="162" stroke="rgba(110,84,48,0.24)" strokeWidth="1" />

                  <g filter="url(#seamDrop)">
                    <polygon points="0,312 238,144 476,312" fill="url(#cottonFoldReal)" />
                    <polygon points="0,312 238,144 476,312" fill="url(#wingBottomShade)" />
                    <polyline
                      points="0,312 238,144 476,312"
                      fill="none"
                      stroke="rgba(255,250,238,0.72)"
                      strokeWidth="1.2"
                    />
                  </g>
                </svg>

                {/* True two-sided 3D triangular top flap (cotton outer + midnight gold-foil inner) */}
                <div
                  className={`envelope-flap absolute inset-x-0 top-0 h-[58%] ${
                    flapOpen ? 'z-[5] envelope-flap-open' : 'z-30'
                  }`}
                >
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    <svg
                      viewBox="0 0 476 181"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="h-full w-full drop-shadow-[0_14px_20px_rgba(20,14,6,0.38)]"
                    >
                      <defs>
                        <pattern id="cottonFlapReal" patternUnits="userSpaceOnUse" width="476" height="312">
                          <image
                            href={COTTON_PAPER_TEXTURE}
                            x="0"
                            y="0"
                            width="476"
                            height="312"
                            preserveAspectRatio="xMidYMid slice"
                          />
                        </pattern>
                        <linearGradient id="flapTopShade" x1="25%" y1="0%" x2="75%" y2="100%">
                          <stop offset="0%" stopColor="rgba(255,253,246,0.44)" />
                          <stop offset="60%" stopColor="rgba(226,210,182,0.16)" />
                          <stop offset="100%" stopColor="rgba(142,114,72,0.32)" />
                        </linearGradient>
                      </defs>
                      <polygon points="0,0 476,0 238,177" fill="url(#cottonFlapReal)" />
                      <polygon points="0,0 476,0 238,177" fill="url(#flapTopShade)" />
                      <polyline
                        points="20,6 238,162 456,6"
                        fill="none"
                        stroke="rgba(176,138,68,0.42)"
                        strokeWidth="0.95"
                      />
                      <polyline
                        points="0,0 238,177 476,0"
                        fill="none"
                        stroke="rgba(116,88,48,0.34)"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>

                  <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateX(180deg)]">
                    <svg
                      viewBox="0 0 476 181"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="h-full w-full"
                    >
                      <defs>
                        <linearGradient id="innerFlapVelvet" x1="50%" y1="0%" x2="50%" y2="100%">
                          <stop offset="0%" stopColor="#090F20" />
                          <stop offset="100%" stopColor="#1A2444" />
                        </linearGradient>
                      </defs>
                      <polygon points="0,0 476,0 238,177" fill="url(#innerFlapVelvet)" />
                      <polyline
                        points="24,8 238,158 452,8"
                        fill="none"
                        stroke="rgba(228,196,124,0.48)"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </div>

                {/* Addressee inscription embossed along lower fold */}
                <div className="pointer-events-none absolute inset-x-6 bottom-5 z-30 text-center sm:bottom-6">
                  <p className="font-display text-[25px] font-semibold tracking-[0.025em] text-[#261B10] drop-shadow-[0_1px_0_rgba(255,250,238,0.88)] sm:text-[29px]">
                    Mame Anna Diop · Altesse
                  </p>
                </div>

                {/* 3-CLICK PROGRESSIVE REALISTIC WAX SEAL */}
                <div className="absolute left-1/2 top-[54%] z-40 -translate-x-1/2 -translate-y-1/2">
                  <RealisticWaxSeal
                    crackStep={crackStep}
                    onCrackClick={handleAdvanceSeal}
                    label="2027"
                    ariaLabel="Briser le sceau de cire dorée en trois clics"
                  />
                </div>
              </div>
            </div>

            {/* Primary CTA — strictly NO caption/helper text beneath */}
            <div className="mt-12">
              <button
                type="button"
                onClick={handleAdvanceSeal}
                disabled={crackStep >= 3}
                className="cursor-pointer rounded-sm border border-[#E4C47C]/80 bg-[#090E1A]/55 px-9 py-3.5 font-sans text-xs font-medium tracking-[0.2em] text-[#FBF9F5] uppercase backdrop-blur-sm transition-all duration-200 hover:border-[#E4C47C] hover:bg-[#C9A45C] hover:text-[#070A12] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C] whitespace-nowrap shrink-0"
              >
                Ouvrir l’enveloppe
              </button>
            </div>
          </div>
        ) : (
          /* Act II — La Grande Révélation on a velvety dark veil */
          <div className="animate-parchment-in w-full max-w-xl rounded-sm border border-[#C9A45C]/40 bg-[#080C17]/84 px-7 py-10 text-center shadow-[0_30px_90px_rgba(3,5,10,0.82)] backdrop-blur-md sm:px-12 sm:py-14">
            <p className="font-sans text-[11px] tracking-[0.24em] text-[#E4C47C]/92 uppercase">
              La Grande Révélation · 2027
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.35rem)] font-medium leading-[1.14] text-[#FBF9F5]">
              Bienvenue dans l’année 2027, mon Altesse
            </h1>
            <div className="gold-rule mx-auto my-6 h-px w-28" />
            <p className="mx-auto max-w-md font-serif text-[16px] leading-[1.82] text-[#FBF9F5]/88">
              Sous ce ciel éclairé où tu es l’éclat de la lune, que cette nouvelle page s’écrive
              avec la douceur des alizés de janvier au Sénégal, la chaleur de notre complicité et
              la beauté singulière de ton sourire, Mame Anna Diop.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onEnterLetter}
                className="cursor-pointer rounded-sm border border-[#E4C47C] bg-[#C9A45C] px-7 py-3 font-sans text-xs font-semibold tracking-[0.18em] text-[#070A12] uppercase transition-all duration-200 hover:bg-[#E4C47C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C] whitespace-nowrap shrink-0"
              >
                Découvrir ma lettre
              </button>
              <button
                type="button"
                onClick={onReplayExplosion}
                className="cursor-pointer rounded-sm border border-[#C9A45C]/60 bg-transparent px-7 py-3 font-sans text-xs font-medium tracking-[0.18em] text-[#FBF9F5] uppercase transition-all duration-200 hover:border-[#E4C47C] hover:bg-[#C9A45C]/12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C] whitespace-nowrap shrink-0"
              >
                Rejouer l’explosion
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="h-4" aria-hidden="true" />
    </section>
  );
}
