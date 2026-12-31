import { ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface AgedParchmentModalProps {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  children: ReactNode;
  maxWidthClass?: string;
}

const PETALS = [
  { left: '8%', dur: '9.5s', delay: '-1.2s', drift: '44px', spin: '240deg', color: '#8A2D3C' },
  { left: '22%', dur: '11s', delay: '-4.0s', drift: '-32px', spin: '280deg', color: '#C9A45C' },
  { left: '38%', dur: '8.8s', delay: '-2.5s', drift: '28px', spin: '220deg', color: '#A54857' },
  { left: '54%', dur: '10.4s', delay: '-6.0s', drift: '-40px', spin: '260deg', color: '#DFBA6E' },
  { left: '70%', dur: '9.2s', delay: '-0.8s', drift: '36px', spin: '250deg', color: '#7F2D3A' },
  { left: '85%', dur: '11.4s', delay: '-3.4s', drift: '-28px', spin: '270deg', color: '#C9A45C' },
  { left: '92%', dur: '10.0s', delay: '-5.2s', drift: '-48px', spin: '230deg', color: '#B45D6A' },
];

function CornerOrnament({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 42 42"
      aria-hidden="true"
      className={`pointer-events-none h-9 w-9 text-[#764C1E]/75 ${className}`}
    >
      <path
        d="M4 38V14C4 8.477 8.477 4 14 4H38"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M9 32V16C9 12.134 12.134 9 16 9H32"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" />
      <path
        d="M19 4C19 9 9 19 4 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

export function AgedParchmentModal({
  open,
  onClose,
  ariaLabel,
  children,
  maxWidthClass = 'max-w-[740px]',
}: AgedParchmentModalProps) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      data-interactive-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="animate-veil-in fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#05070E]/82 p-4 backdrop-blur-md sm:p-8"
    >
      {/* Subtle falling petals inside modal backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {PETALS.map((p, idx) => (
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
            className="animate-modal-petal absolute -top-6 h-2.5 w-3.5 rounded-[65%_35%_60%_40%] opacity-0"
          />
        ))}
      </div>

      {/* Aged golden parchment sheet */}
      <div
        className={`aged-parchment animate-parchment-in relative my-auto w-full ${maxWidthClass} max-h-[88vh] overflow-y-auto rounded-[4px] border border-[#8E622A]/55 p-4 text-[#3A220D] sm:p-6`}
      >
        {/* Inner double sepia hairline border */}
        <div className="relative rounded-[2px] border border-[#6E471C]/50 p-1.5">
          <div className="relative rounded-[2px] border border-[#6E471C]/30 px-6 py-8 sm:px-12 sm:py-12">
            {/* Ornate corners */}
            <CornerOrnament className="absolute left-2 top-2" />
            <CornerOrnament className="absolute right-2 top-2 -scale-x-100" />
            <CornerOrnament className="absolute bottom-2 left-2 -scale-y-100" />
            <CornerOrnament className="absolute bottom-2 right-2 -scale-x-100 -scale-y-100" />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le parchemin"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#6E471C]/35 bg-[#F2DFB4]/65 text-[#4A2A0E] transition-colors duration-200 hover:bg-[#6E471C] hover:text-[#FBF4E4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E471C]"
            >
              <X className="h-4 w-4" />
            </button>

            {children}

            {/* Small discreet bottom arrow to close after reading */}
            <div className="mt-10 flex justify-center border-t border-[#7A4E22]/22 pt-6">
              <button
                type="button"
                onClick={onClose}
                aria-label="Quitter le parchemin"
                className="group inline-flex cursor-pointer flex-col items-center gap-1.5 text-[#6E471C]/85 transition-colors duration-200 hover:text-[#4E2216] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E471C]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6E471C]/40 bg-[#F2DFB4]/55 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:border-[#4E2216] group-hover:bg-[#6E471C] group-hover:text-[#FBF4E4]">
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
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
