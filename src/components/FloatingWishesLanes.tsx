import { useState } from 'react';
import { THOUSAND_WISHES } from '../data/wishes';

interface ActiveWish {
  slotId: number;
  text: string;
  side: 'left' | 'right';
  offset: string;
  durationSec: number;
  startDelaySec: number;
  generation: number;
}

// Slow, serene uniform 34s speed for EVERY wish (~3.7vh/s — effortless to read).
// 4 evenly-spaced wishes per column (8.5s apart = ~31.5vh vertical clearance, zero overlap).
// Left and right columns alternate every 4.25s so the sky feels continuously poetic.
const UNIFORM_DURATION_SEC = 34;

const SLOTS_CONFIG: Array<{
  side: 'left' | 'right';
  offset: string;
  initialNegativeDelaySec: number;
  hideOnSmall?: boolean;
}> = [
  // Left single column (4 evenly spaced wishes at uniform 34s speed)
  { side: 'left', offset: '3%', initialNegativeDelaySec: -1.0 },
  { side: 'left', offset: '3%', initialNegativeDelaySec: -9.5, hideOnSmall: true },
  { side: 'left', offset: '3%', initialNegativeDelaySec: -18.0 },
  { side: 'left', offset: '3%', initialNegativeDelaySec: -26.5, hideOnSmall: true },
  // Right single column (alternating by +4.25s at identical 34s speed)
  { side: 'right', offset: '3%', initialNegativeDelaySec: -5.25 },
  { side: 'right', offset: '3%', initialNegativeDelaySec: -13.75, hideOnSmall: true },
  { side: 'right', offset: '3%', initialNegativeDelaySec: -22.25 },
  { side: 'right', offset: '3%', initialNegativeDelaySec: -30.75, hideOnSmall: true },
];

export function FloatingWishesLanes({ active }: { active: boolean }) {
  const [cursor, setCursor] = useState<number>(SLOTS_CONFIG.length);
  const [slots, setSlots] = useState<ActiveWish[]>(() =>
    SLOTS_CONFIG.map((cfg, idx) => ({
      slotId: idx,
      // Seed opening stream immediately with a tender mix including "Je t'aime" & happiness vow
      text:
        idx === 0
          ? THOUSAND_WISHES[3]
          : idx === 4
            ? THOUSAND_WISHES[7]
            : THOUSAND_WISHES[idx],
      side: cfg.side,
      offset: cfg.offset,
      durationSec: UNIFORM_DURATION_SEC,
      startDelaySec: cfg.initialNegativeDelaySec,
      generation: 0,
    }))
  );

  const handleCycleWish = (slotId: number) => {
    setCursor((prevCursor) => {
      const nextIndex = prevCursor % THOUSAND_WISHES.length;
      setSlots((prevSlots) =>
        prevSlots.map((slot) =>
          slot.slotId === slotId
            ? {
                ...slot,
                text: THOUSAND_WISHES[nextIndex],
                startDelaySec: 0,
                generation: slot.generation + 1,
              }
            : slot
        )
      );
      return (prevCursor + 1) % THOUSAND_WISHES.length;
    });
  };

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-15 overflow-hidden"
    >
      {slots.map((slot, idx) => {
        const cfg = SLOTS_CONFIG[idx];
        const posStyle =
          slot.side === 'left'
            ? { left: slot.offset }
            : { right: slot.offset };

        return (
          <div
            key={`${slot.slotId}-${slot.generation}`}
            onAnimationEnd={() => handleCycleWish(slot.slotId)}
            style={{
              ...posStyle,
              bottom: '-8rem',
              animationDuration: `${UNIFORM_DURATION_SEC}s`,
              animationDelay: `${slot.startDelaySec}s`,
            }}
            className={`animate-wish-ascend absolute max-w-[165px] text-center font-serif text-[13px] italic leading-[1.68] text-[#FBF9F5]/92 drop-shadow-[0_2px_14px_rgba(3,6,14,0.98)] sm:max-w-[230px] sm:text-[14px] lg:max-w-[265px] lg:text-[14.5px] ${
              cfg.hideOnSmall ? 'hidden md:block' : 'block'
            }`}
          >
            <p className="text-[#FBF9F5]/92">{slot.text}</p>
          </div>
        );
      })}
    </div>
  );
}
