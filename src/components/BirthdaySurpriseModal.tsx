import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { AgedParchmentModal } from './AgedParchmentModal';
import { CountdownDisplay, useCountdown } from './CountdownDisplay';

const BIRTHDAY_PORTRAIT = '/assets/aistudio/photo_anniversaire.jpg';
const COTTON_PAPER_TEXTURE = '/src/assets/images/realistic_cotton_envelope_1798685791998.jpg';

interface BirthdaySurpriseModalProps {
  open: boolean;
  onClose: () => void;
  onCandleBlown: () => void;
  onLockedTap: () => void;
}

const BIRTHDAY_TARGET_ISO = '2027-01-05T00:00:00Z';

function BirthdayPhotoEnvelope({
  opened,
  onOpen,
  photoError,
  onPhotoError,
  closedLabel,
  openLabel,
  caption,
}: {
  opened: boolean;
  onOpen: () => void;
  photoError: boolean;
  onPhotoError: () => void;
  closedLabel: string;
  openLabel: string;
  caption: string;
}) {
  return (
    <div className="mt-8 flex flex-col items-center">
      <p className="mb-4 font-sans text-[11px] tracking-[0.2em] text-[#7A2D3A] uppercase">
        {opened ? openLabel : closedLabel}
      </p>

      {!opened ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Ouvrir l'enveloppe d'anniversaire contenant ta photo"
          className="group relative w-full max-w-[320px] cursor-pointer overflow-visible rounded-[3px] shadow-[0_22px_48px_rgba(62,36,8,0.28)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A4E22]"
        >
          <div
            className="relative aspect-[4/2.65] w-full overflow-hidden rounded-[3px] border border-[#8E622A]/45"
            style={{
              backgroundImage: `url(${COTTON_PAPER_TEXTURE})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFFDF7]/58 via-[#F6ECDA]/28 to-[#C4AA80]/45" />
            <svg
              viewBox="0 0 320 212"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <polygon points="0,0 160,118 0,212" fill="rgba(232,216,188,0.52)" />
              <polygon points="320,0 160,118 320,212" fill="rgba(202,178,138,0.52)" />
              <polygon points="0,212 160,104 320,212" fill="rgba(248,238,218,0.72)" />
              <polyline
                points="0,212 160,104 320,212"
                fill="none"
                stroke="rgba(122,78,34,0.28)"
                strokeWidth="1.2"
              />
              <polygon points="0,0 320,0 160,124" fill="rgba(252,244,228,0.88)" />
              <polyline
                points="0,0 160,124 320,0"
                fill="none"
                stroke="rgba(122,78,34,0.34)"
                strokeWidth="1.2"
              />
            </svg>
            {/* Golden wax seal button */}
            <span className="absolute left-1/2 top-[56%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#8E622A]/65 bg-gradient-to-br from-[#F7E09E] via-[#CFA24B] to-[#8F631F] font-display text-xs font-semibold tracking-[0.08em] text-[#3B2105] shadow-[0_8px_18px_rgba(48,26,6,0.38),inset_0_2px_4px_rgba(255,248,218,0.75)] transition-transform duration-300 group-hover:scale-108">
              5 janv.
            </span>
            <span className="absolute inset-x-0 bottom-3 text-center font-display text-sm italic text-[#4E2A10]">
              Cliquer pour ouvrir
            </span>
          </div>
        </button>
      ) : (
        <figure className="animate-parchment-in w-full max-w-[330px] rounded-[2px] border border-[#8E622A]/45 bg-[#FFFDF8] p-3 shadow-[0_24px_56px_rgba(58,32,12,0.28)]">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1px] bg-[#EFE4CC]">
            {!photoError ? (
              <img
                src={BIRTHDAY_PORTRAIT}
                alt="Mame Anna Diop rayonnante en robe brodée ivoire et voile doré"
                onError={onPhotoError}
                className="h-full w-full object-cover object-[50%_26%]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-center font-display text-xl text-[#5B1D27]">
                Mame Anna Diop · 5 janvier 2027
              </div>
            )}
          </div>
          <figcaption className="mt-3 pb-1 text-center font-script text-2xl text-[#5B1D27]">
            {caption}
          </figcaption>
        </figure>
      )}
    </div>
  );
}

export function BirthdaySurpriseModal({
  open,
  onClose,
  onCandleBlown,
  onLockedTap,
}: BirthdaySurpriseModalProps) {
  const countdown = useCountdown(BIRTHDAY_TARGET_ISO);
  const [extinguished, setExtinguished] = useState(false);
  const [peekAttempt, setPeekAttempt] = useState(false);
  const [lockShake, setLockShake] = useState(false);
  const [photoEnvelopeOpen, setPhotoEnvelopeOpen] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    if (!open) {
      setPhotoEnvelopeOpen(false);
    }
  }, [open]);

  const handleBlowCandle = () => {
    if (extinguished) return;
    setExtinguished(true);
    onCandleBlown();
  };

  const handleTryOpenLocked = () => {
    setPeekAttempt(true);
    setLockShake(true);
    onLockedTap();
    window.setTimeout(() => setLockShake(false), 380);
  };

  return (
    <AgedParchmentModal
      open={open}
      onClose={onClose}
      ariaLabel="Surprise d'anniversaire du 5 janvier 2027 pour Mame Anna Diop"
      maxWidthClass="max-w-[740px]"
    >
      {!countdown.arrived ? (
        /* Birthday letter & candle stay strictly locked before January 5; photo envelope is visible while waiting */
        <div className="mx-auto flex max-w-[54ch] flex-col items-center py-6 text-center text-[#3A210C]">
          <p className="font-sans text-[11px] tracking-[0.24em] text-[#7A2D3A] uppercase">
            Surprise scellée · 5 janvier 2027
          </p>

          <h2 className="mt-3 font-script text-4xl leading-snug text-[#4E2216] sm:text-5xl">
            Patience, mon Altesse…
          </h2>

          <div className="mx-auto my-5 h-px w-28 bg-gradient-to-r from-transparent via-[#7A4E22]/55 to-transparent" />

          {/* Interactive golden padlock medallion */}
          <button
            type="button"
            onClick={handleTryOpenLocked}
            aria-label="Surprise verrouillée jusqu'au 5 janvier 2027"
            className={`my-3 flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#7A4E22]/55 bg-gradient-to-br from-[#F6DFA2] via-[#D4AB54] to-[#986B22] text-[#3F2406] shadow-[0_14px_30px_rgba(62,36,8,0.32),inset_0_2px_6px_rgba(255,248,218,0.75)] transition-transform duration-200 hover:scale-105 ${
              lockShake ? 'animate-seal-shake' : ''
            }`}
          >
            <Lock className="h-7 w-7 stroke-[1.7]" />
            <span className="mt-1 font-display text-xs font-semibold tracking-[0.14em] uppercase">
              5 janv.
            </span>
          </button>

          {/* Live countdown toward January 5 midnight */}
          <div className="mt-5 w-full py-2">
            <CountdownDisplay
              targetIso={BIRTHDAY_TARGET_ISO}
              arrivedMessage="Le 5 janvier est arrivé, mon Altesse."
              variant="parchment"
            />
          </div>

          <p className="mt-6 font-hand text-[22px] leading-[1.75] text-[#3B220D] sm:text-[23px]">
            La lettre et la bougie restent scellées jusqu’au 5 janvier 2027 à minuit. En
            attendant ce jour sacré, voici déjà une enveloppe que tu peux ouvrir dès maintenant.
          </p>

          <BirthdayPhotoEnvelope
            opened={photoEnvelopeOpen}
            onOpen={() => setPhotoEnvelopeOpen(true)}
            photoError={photoError}
            onPhotoError={() => setPhotoError(true)}
            closedLabel="En attendant le 5 janvier · Une enveloppe pour toi"
            openLabel="Aperçu gardé pour ton anniversaire"
            caption="En attendant le 5 janvier 2027"
          />

          <button
            type="button"
            onClick={handleTryOpenLocked}
            className="mt-8 cursor-pointer rounded-sm border border-[#7A4E22]/60 bg-[#F2DFB4]/65 px-7 py-2.5 font-sans text-xs font-medium tracking-[0.16em] text-[#4E2216] uppercase transition-colors hover:bg-[#7A4E22] hover:text-[#FBF4E4] whitespace-nowrap shrink-0"
          >
            Tenter d’ouvrir la surprise
          </button>

          {peekAttempt && (
            <p
              role="status"
              className="animate-parchment-in mt-5 max-w-md border-t border-[#7A4E22]/30 pt-4 font-hand text-[21px] italic text-[#6E222A]"
            >
              Pas encore, mon Altesse… Reviens le 5 janvier pour découvrir la lettre et souffler
              ta bougie.
            </p>
          )}
        </div>
      ) : (
        /* UNLOCKED automatically on or after January 5, 2027 at midnight! */
        <div className="mx-auto max-w-[58ch] text-center text-[#3A210C]">
          <p className="font-sans text-[11px] tracking-[0.22em] text-[#7A2D3A] uppercase">
            Jour sacré · 5 janvier 2027
          </p>

          <h2 className="mt-3 font-script text-4xl leading-snug text-[#4E2216] sm:text-[54px]">
            Joyeux Anniversaire, mon Altesse
          </h2>

          <div className="mx-auto my-5 h-px w-32 bg-gradient-to-r from-transparent via-[#7A4E22]/55 to-transparent" />

          <div className="mt-5 space-y-4 font-hand text-[22px] leading-[1.78] text-[#3B220D] sm:text-[23px]">
            <p>
              Le 5 janvier n’est pas une simple date sur le calendrier : quelques jours à peine après
              le lever de la nouvelle année, c’est le jour où le ciel du Sénégal a offert au monde une
              âme d’une rare lumière. Sous la brise fraîche des alizés, jusqu’à la lune, tout semble
              briller plus doucement pour honorer ta naissance.
            </p>
            <p>
              Aujourd’hui plus que jamais, je rends grâce pour ta vie, pour ta beauté calme et
              majestueuse, pour la clarté de ton esprit et la générosité de ton cœur. Mon souhait le
              plus cher pour cette bougie nouvelle reste simple et entier : te voir rayonner en paix,
              et faire de toi la femme la plus heureuse du monde, ma reine.
            </p>
          </div>

          <BirthdayPhotoEnvelope
            opened={photoEnvelopeOpen}
            onOpen={() => {
              setPhotoEnvelopeOpen(true);
              onCandleBlown();
            }}
            photoError={photoError}
            onPhotoError={() => setPhotoError(true)}
            closedLabel="Une enveloppe rien que pour toi"
            openLabel="Portrait conservé pour ce jour sacré"
            caption="À ma reine, en ce 5 janvier 2027"
          />

          {/* Interactive Golden Birthday Candle */}
          <div className="mt-9 flex flex-col items-center">
            <button
              type="button"
              onClick={handleBlowCandle}
              disabled={extinguished}
              aria-label={
                extinguished
                  ? 'Bougie soufflée et vœu scellé'
                  : 'Souffler la bougie dorée pour faire un vœu'
              }
              className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E471C] disabled:cursor-default"
            >
              <div className="relative flex h-20 w-16 items-end justify-center">
                {!extinguished ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 h-16 w-16 rounded-full bg-[#E8A93A]/38 blur-lg transition-transform duration-300 group-hover:scale-110"
                    />
                    <svg
                      viewBox="0 0 36 58"
                      aria-hidden="true"
                      className="animate-flame relative z-10 h-14 w-9 drop-shadow-[0_0_12px_rgba(245,180,52,0.85)]"
                    >
                      <path
                        d="M18 3 C24 18 33 28 31 41 C29 51 24 56 18 56 C12 56 7 51 5 41 C3 28 12 18 18 3 Z"
                        fill="#E58B24"
                      />
                      <path
                        d="M18 16 C22 26 27 33 26 42 C25 49 22 53 18 53 C14 53 11 49 10 42 C9 33 14 26 18 16 Z"
                        fill="#F9D56E"
                      />
                      <path
                        d="M18 30 C20 36 22 40 21.5 45 C21 49 19.6 51 18 51 C16.4 51 15 49 14.5 45 C14 40 16 36 18 30 Z"
                        fill="#FFF8DF"
                      />
                    </svg>
                  </>
                ) : (
                  <div aria-hidden="true" className="relative h-16 w-12">
                    <span className="animate-smoke absolute bottom-0 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#6D5A46]/45 blur-[3px]" />
                    <span
                      className="animate-smoke absolute bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#8D7A63]/35 blur-[4px]"
                      style={{ animationDelay: '0.28s' }}
                    />
                  </div>
                )}
              </div>

              <span className="h-3 w-[2px] bg-[#2D1A0B]" />

              <div className="relative h-28 w-12 rounded-t-[4px] border border-[#8E622A]/45 bg-gradient-to-r from-[#B8893A] via-[#F2D58E] to-[#9E7028] shadow-[inset_0_2px_4px_rgba(255,248,220,0.6),0_10px_20px_rgba(58,32,12,0.28)]">
                <div className="absolute inset-x-0 top-1 h-2.5 rounded-full bg-[#FFF0C6]/75" />
                <div className="absolute left-2 top-3 h-8 w-1.5 rounded-full bg-[#F5DD9E]/80" />
                <div className="absolute right-2.5 top-2.5 h-5 w-1 rounded-full bg-[#F2D48A]/70" />
              </div>

              <div className="h-3 w-28 rounded-full border border-[#6E471C]/50 bg-gradient-to-r from-[#7B521D] via-[#D8B262] to-[#6E471C] shadow-[0_6px_12px_rgba(40,22,8,0.28)]" />
            </button>

            {!extinguished ? (
              <button
                type="button"
                onClick={handleBlowCandle}
                className="mt-6 cursor-pointer rounded-sm border border-[#7F2D3A] bg-[#7F2D3A] px-7 py-2.5 font-sans text-xs font-medium tracking-[0.16em] text-[#FBF9F5] uppercase transition-colors duration-200 hover:bg-[#5B1D27] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7F2D3A] whitespace-nowrap shrink-0"
              >
                Souffler la bougie
              </button>
            ) : (
              <div className="animate-parchment-in mt-6 max-w-md border-t border-[#7A4E22]/35 pt-5">
                <p className="font-script text-3xl text-[#5B1D27]">Vœu secret confié aux étoiles</p>
                <p className="mt-2 font-hand text-[21px] leading-relaxed text-[#3B220D]">
                  Que le Très Haut protège chacun de tes pas, bénisse ta santé, comble ton cœur de
                  paix et réalise au delà de tes rêves tout ce que tu désires en secret. Joyeux
                  anniversaire, mon amour, ma reine.
                </p>
                <button
                  type="button"
                  onClick={() => setExtinguished(false)}
                  className="mt-4 cursor-pointer font-sans text-[11px] tracking-[0.16em] text-[#7A4E22] underline underline-offset-4 transition-colors hover:text-[#4E2216]"
                >
                  Rallumer la bougie
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </AgedParchmentModal>
  );
}
