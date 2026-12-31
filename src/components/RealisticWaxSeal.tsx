import { useEffect, useState } from 'react';

const REAL_WAX_SEAL_IMAGE = '/src/assets/images/molten_gold_wax_seal_1798688141678.jpg';

const SEAL_CLIP =
  'polygon(50% 9%, 65% 10%, 78% 17%, 87% 28%, 90% 42%, 91% 56%, 86% 71%, 76% 83%, 63% 90%, 48% 92%, 34% 89%, 21% 81%, 13% 69%, 9% 54%, 10% 39%, 17% 25%, 29% 15%, 41% 10%)';

const LEFT_HALF_CLIP =
  'polygon(0% 0%, 51% 0%, 47% 24%, 54% 46%, 46% 68%, 52% 100%, 0% 100%)';

const RIGHT_HALF_CLIP =
  'polygon(51% 0%, 100% 0%, 100% 100%, 52% 100%, 46% 68%, 54% 46%, 47% 24%)';

interface WaxShard {
  id: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  color: string;
}

const SHARD_BURSTS: Record<1 | 2 | 3, WaxShard[]> = {
  1: [
    { id: 1, dx: -34, dy: -22, rot: -65, size: 7, color: '#D9B15E' },
    { id: 2, dx: 26, dy: -16, rot: 48, size: 5, color: '#F3D792' },
    { id: 3, dx: -12, dy: 28, rot: -110, size: 6, color: '#A57828' },
  ],
  2: [
    { id: 4, dx: -48, dy: -28, rot: -120, size: 8, color: '#E4C47C' },
    { id: 5, dx: 44, dy: -24, rot: 95, size: 7, color: '#C9A45C' },
    { id: 6, dx: -36, dy: 34, rot: -80, size: 9, color: '#8E621C' },
    { id: 7, dx: 32, dy: 30, rot: 140, size: 6, color: '#F6E0A2' },
    { id: 8, dx: 4, dy: -42, rot: 35, size: 5, color: '#D7AD56' },
  ],
  3: [
    { id: 9, dx: -76, dy: -40, rot: -180, size: 10, color: '#E4C47C' },
    { id: 10, dx: 78, dy: -36, rot: 165, size: 11, color: '#C9A45C' },
    { id: 11, dx: -64, dy: 52, rot: -145, size: 9, color: '#9B6F23' },
    { id: 12, dx: 66, dy: 58, rot: 190, size: 10, color: '#F5DD9E' },
    { id: 13, dx: -22, dy: -66, rot: -90, size: 8, color: '#DAB25A' },
    { id: 14, dx: 24, dy: -62, rot: 110, size: 7, color: '#FBF0CC' },
    { id: 15, dx: -92, dy: 12, rot: -210, size: 8, color: '#885D1A' },
    { id: 16, dx: 88, dy: 14, rot: 205, size: 8, color: '#E8C678' },
  ],
};

interface RealisticWaxSealProps {
  /** 0 = intact, 1 = hairline crack, 2 = deep split with glowing seam, 3 = shattered in two halves */
  crackStep: 0 | 1 | 2 | 3;
  onCrackClick: () => void;
  label?: string;
  sizeClass?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function RealisticWaxSeal({
  crackStep,
  onCrackClick,
  label = '2027',
  sizeClass = 'h-[104px] w-[104px] sm:h-[116px] sm:w-[116px]',
  disabled = false,
  ariaLabel = 'Briser le sceau de cire dorée',
}: RealisticWaxSealProps) {
  const [shaking, setShaking] = useState(false);
  const [activeShards, setActiveShards] = useState<WaxShard[]>([]);

  useEffect(() => {
    if (crackStep === 0) {
      setActiveShards([]);
      return;
    }

    setShaking(true);
    setActiveShards(SHARD_BURSTS[crackStep]);

    const t1 = window.setTimeout(() => setShaking(false), 380);
    const t2 = window.setTimeout(() => setActiveShards([]), 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [crackStep]);

  const shattered = crackStep === 3;

  return (
    <button
      type="button"
      onClick={onCrackClick}
      disabled={disabled || shattered}
      aria-label={ariaLabel}
      className={`group relative flex cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C] disabled:cursor-default ${sizeClass} ${
        shaking ? 'animate-seal-shake' : ''
      } ${!shattered ? 'transition-transform duration-200 hover:scale-[1.06] active:scale-[0.96]' : ''}`}
    >
      {/* Ambient contact shadow pressing wax down onto cotton paper */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2 rounded-full shadow-[0_12px_28px_rgba(24,14,4,0.72),0_4px_10px_rgba(40,26,8,0.52)] transition-opacity duration-500 ${
          shattered ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Warm golden inner light leaking progressively from behind the cracking seal */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,244,196,0.92)_0%,rgba(228,196,124,0.5)_38%,transparent_72%)] blur-md transition-all duration-500 ${
          crackStep === 0
            ? 'scale-75 opacity-0'
            : crackStep === 1
              ? 'scale-95 opacity-35'
              : crackStep === 2
                ? 'scale-120 opacity-75'
                : 'scale-175 opacity-0'
        }`}
      />

      {/* Wax seal body split visually into two realistic halves on shatter */}
      <div className="relative h-full w-full">
        {/* LEFT HALF */}
        <div
          className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            clipPath: LEFT_HALF_CLIP,
            transform: shattered
              ? 'translate3d(-34px, 28px, 0) rotate(-28deg) scale(0.92)'
              : crackStep === 2
                ? 'translate3d(-2px, 0.5px, 0) rotate(-2deg)'
                : 'translate3d(0, 0, 0)',
            opacity: shattered ? 0 : 1,
          }}
        >
          <div className="h-full w-full overflow-hidden" style={{ clipPath: SEAL_CLIP }}>
            <img
              src={REAL_WAX_SEAL_IMAGE}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.06] object-cover object-center brightness-105 contrast-105"
            />
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[21px] font-semibold tracking-[0.14em] text-[#2F1B04] drop-shadow-[0_1px_0_rgba(255,232,164,0.72)] sm:text-[23px] tabular-nums"
          >
            {label}
          </span>
        </div>

        {/* RIGHT HALF */}
        <div
          className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            clipPath: RIGHT_HALF_CLIP,
            transform: shattered
              ? 'translate3d(36px, 32px, 0) rotate(30deg) scale(0.92)'
              : crackStep === 2
                ? 'translate3d(2px, -0.5px, 0) rotate(2deg)'
                : 'translate3d(0, 0, 0)',
            opacity: shattered ? 0 : 1,
          }}
        >
          <div className="h-full w-full overflow-hidden" style={{ clipPath: SEAL_CLIP }}>
            <img
              src={REAL_WAX_SEAL_IMAGE}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.06] object-cover object-center brightness-105 contrast-105"
            />
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[21px] font-semibold tracking-[0.14em] text-[#2F1B04] drop-shadow-[0_1px_0_rgba(255,232,164,0.72)] sm:text-[23px] tabular-nums"
          >
            {label}
          </span>
        </div>

        {/* Progressive realistic fracture lines & glowing amber seam */}
        {crackStep >= 1 && !shattered && (
          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          >
            {/* Click 1: Initial jagged fissure across top & center */}
            <path
              d="M61 10 L56 34 L63 54"
              fill="none"
              stroke="rgba(36,18,4,0.92)"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M61 10 L56 34 L63 54"
              fill="none"
              stroke="rgba(255,236,174,0.72)"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <path
              d="M56 34 L42 42"
              fill="none"
              stroke="rgba(42,22,5,0.82)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Click 2: Full branching split down the entire seal with bright golden light peeking through */}
            {crackStep >= 2 && (
              <>
                <path
                  d="M63 54 L55 82 L62 110"
                  fill="none"
                  stroke="rgba(26,12,2,0.96)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M61 10 L56 34 L63 54 L55 82 L62 110"
                  fill="none"
                  stroke="rgba(255,244,194,0.95)"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M63 54 L84 62 L94 74"
                  fill="none"
                  stroke="rgba(38,20,4,0.86)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M55 82 L34 90"
                  fill="none"
                  stroke="rgba(38,20,4,0.84)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>
        )}
      </div>

      {/* Flying golden wax chips/shards burst on every crack click */}
      {activeShards.map((shard) => (
        <span
          key={shard.id}
          aria-hidden="true"
          style={{
            width: `${shard.size}px`,
            height: `${Math.round(shard.size * 0.72)}px`,
            backgroundColor: shard.color,
            ['--sx' as string]: `${shard.dx}px`,
            ['--sy' as string]: `${shard.dy}px`,
            ['--sr' as string]: `${shard.rot}deg`,
          }}
          className="animate-wax-shard pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[35%_65%_50%_50%] shadow-sm"
        />
      ))}
    </button>
  );
}
