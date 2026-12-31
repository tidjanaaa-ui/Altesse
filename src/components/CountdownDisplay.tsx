import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeCountdown(targetMs: number): CountdownState {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, arrived: false };
}

export function useCountdown(targetIso: string): CountdownState {
  const targetMs = new Date(targetIso).getTime();
  const [state, setState] = useState<CountdownState>(() => computeCountdown(targetMs));

  useEffect(() => {
    const update = () => {
      if (document.hidden) return;
      setState(computeCountdown(targetMs));
    };

    const intervalId = window.setInterval(update, 1000);
    const onVis = () => {
      if (!document.hidden) {
        setState(computeCountdown(targetMs));
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [targetMs]);

  return state;
}

interface CountdownDisplayProps {
  targetIso: string;
  arrivedMessage: string;
  variant?: 'sky' | 'parchment';
}

export function CountdownDisplay({
  targetIso,
  arrivedMessage,
  variant = 'sky',
}: CountdownDisplayProps) {
  const countdown = useCountdown(targetIso);

  if (countdown.arrived) {
    return (
      <p
        className={`text-center font-display text-xl italic tracking-wide sm:text-2xl ${
          variant === 'parchment' ? 'text-[#5C2029]' : 'text-[#E4C47C]'
        }`}
      >
        {arrivedMessage}
      </p>
    );
  }

  const units = [
    { label: 'Jours', value: countdown.days },
    { label: 'Heures', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Secondes', value: countdown.seconds },
  ];

  const numClass =
    variant === 'parchment'
      ? 'font-display text-3xl font-semibold text-[#4A2510] sm:text-4xl tabular-nums'
      : 'font-display text-3xl font-medium text-[#FBF9F5] sm:text-4xl tabular-nums';

  const labelClass =
    variant === 'parchment'
      ? 'mt-1 font-sans text-[11px] tracking-[0.14em] text-[#7A5124]'
      : 'mt-1 font-sans text-[11px] tracking-[0.16em] text-[#E4C47C]/85';

  const sepClass =
    variant === 'parchment'
      ? 'self-start pt-2 font-display text-2xl text-[#8A5A28]/55'
      : 'self-start pt-2 font-display text-2xl text-[#C9A45C]/55';

  return (
    <div className="flex items-start justify-center gap-4 sm:gap-7" aria-live="polite">
      {units.map((unit, idx) => (
        <div key={unit.label} className="flex items-start gap-4 sm:gap-7">
          <div className="flex min-w-[52px] flex-col items-center sm:min-w-[66px]">
            <span className={numClass}>{String(unit.value).padStart(2, '0')}</span>
            <span className={labelClass}>{unit.label}</span>
          </div>
          {idx < units.length - 1 && (
            <span aria-hidden="true" className={sepClass}>
              ·
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
