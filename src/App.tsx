import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { BirthdaySurpriseModal } from './components/BirthdaySurpriseModal';
import { EditorialAct } from './components/EditorialAct';
import { EnvelopeAct } from './components/EnvelopeAct';
import { FloatingWishesLanes } from './components/FloatingWishesLanes';
import { GiftFinaleModal } from './components/GiftBoxFinale';
import { MidnightSkyCanvas, SkyController } from './components/MidnightSkyCanvas';
import { SecretManuscriptModal } from './components/SecretManuscriptModal';
import { audioEngine } from './lib/audioEngine';

type Act = 'arrivee' | 'revelation' | 'lettre';

const MOONLIT_SKY_IMAGE = '/src/assets/images/moonlit_night_sky_1798685792560.jpg';

export default function App() {
  const [act, setAct] = useState<Act>('arrivee');
  const [ambientPlaying, setAmbientPlaying] = useState(true);
  const [manuscriptOpen, setManuscriptOpen] = useState(false);
  const [birthdayOpen, setBirthdayOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);

  const skyRef = useRef<SkyController | null>(null);
  const actTimerRef = useRef<number | null>(null);
  const userMutedRef = useRef(false);
  const ambientPlayingRef = useRef(true);

  useEffect(() => {
    ambientPlayingRef.current = ambientPlaying;
  }, [ambientPlaying]);

  // Clean up audio & timers on unmount
  useEffect(() => {
    return () => {
      if (actTimerRef.current !== null) {
        window.clearTimeout(actTimerRef.current);
      }
      audioEngine.dispose();
    };
  }, []);

  // Silently preload Act III assets during idle time so opening the letter feels instantaneous
  useEffect(() => {
    const urls = [
      '/src/assets/images/sealed_white_letter_1798685411731.jpg',
      '/src/assets/images/triptych_lumiere_1798685413735.jpg',
      '/src/assets/images/triptych_rarete_1798685413125.jpg',
      '/src/assets/images/burgundy_velvet_texture_1798688142791.jpg',
      '/assets/aistudio/video_altesse_poster.jpg',
      '/assets/aistudio/IMG_20261231_162959_332_7321652d.jpg',
      '/assets/aistudio/photo_amies.jpg',
      '/assets/aistudio/photo_anniversaire.jpg',
    ];
    let cancelled = false;
    const warm = () => {
      if (cancelled) return;
      urls.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(warm, { timeout: 1400 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(id);
      };
    }
    const timerId = window.setTimeout(warm, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, []);

  // Start the Christmas music permanently from the very first moment and keep it unlocked
  // across every gesture and tab focus (browsers may suspend audio until first gesture).
  useEffect(() => {
    if (!userMutedRef.current) {
      audioEngine.startChristmasLoop();
    }

    const resumeChristmasAudio = (e?: Event) => {
      const target = e?.target as HTMLElement | null;
      if (target && target.closest('[data-audio-toggle="true"]')) {
        return;
      }
      if (!userMutedRef.current) {
        audioEngine.unlock();
      }
    };

    window.addEventListener('pointerdown', resumeChristmasAudio, { passive: true });
    window.addEventListener('touchstart', resumeChristmasAudio, { passive: true });
    window.addEventListener('click', resumeChristmasAudio, { passive: true });
    window.addEventListener('keydown', resumeChristmasAudio, { passive: true });
    window.addEventListener('scroll', resumeChristmasAudio, { passive: true });
    document.addEventListener('visibilitychange', resumeChristmasAudio);
    return () => {
      window.removeEventListener('pointerdown', resumeChristmasAudio);
      window.removeEventListener('touchstart', resumeChristmasAudio);
      window.removeEventListener('click', resumeChristmasAudio);
      window.removeEventListener('keydown', resumeChristmasAudio);
      window.removeEventListener('scroll', resumeChristmasAudio);
      document.removeEventListener('visibilitychange', resumeChristmasAudio);
    };
  }, []);

  // Global touch/click firework + petal shower + pure harmonic sound outside interactive controls
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (
        target.closest(
          'button, a, input, textarea, select, label, [role="dialog"], [role="button"], [data-interactive-modal="true"]'
        )
      ) {
        return;
      }

      audioEngine.unlock();
      audioEngine.playFireworkChime();
      skyRef.current?.burstAt(e.clientX, e.clientY, 14);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  const handleAutoFirework = useCallback(() => {
    if (ambientPlayingRef.current && !document.hidden) {
      audioEngine.playFireworkChime();
    }
  }, []);

  const handleToggleAmbient = useCallback(() => {
    const playing = audioEngine.toggleAmbient();
    userMutedRef.current = !playing;
    setAmbientPlaying(playing);
    if (playing) {
      audioEngine.unlock();
    }
  }, []);

  const handleBeginReveal = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playEnvelopeArpeggio();
    skyRef.current?.burstSidesAndTop(1.15);

    if (actTimerRef.current !== null) {
      window.clearTimeout(actTimerRef.current);
    }
    actTimerRef.current = window.setTimeout(() => {
      setAct('revelation');
      skyRef.current?.burstSidesAndTop(1.0);
      actTimerRef.current = null;
    }, 1650);
  }, []);

  const handleReplayExplosion = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playEnvelopeArpeggio();
    skyRef.current?.burstSidesAndTop(1.3);
  }, []);

  const handleEnterLetter = useCallback(() => {
    audioEngine.unlock();
    setAct('lettre');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    setManuscriptOpen(false);
    setBirthdayOpen(false);
    setAct('arrivee');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenManuscript = useCallback(() => {
    audioEngine.unlock();
    setManuscriptOpen(true);
    audioEngine.startManuscriptMusic();
    skyRef.current?.launchGoldenShower();
  }, []);

  const handleCloseManuscript = useCallback(() => {
    setManuscriptOpen(false);
    audioEngine.stopManuscriptMusic();
  }, []);

  const handleSealCrack = useCallback((step: 1 | 2 | 3) => {
    audioEngine.unlock();
    audioEngine.playSealCrack(step);
    if (step === 3) {
      skyRef.current?.launchGoldenShower();
    }
  }, []);

  const handleLockedBirthdayTap = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playLockedChime();
  }, []);

  const handleScratchTick = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playScratchGlint();
  }, []);

  const handleScratchRevealed = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playRevealLoveChord();
    skyRef.current?.launchGoldenShower();
  }, []);

  const isBirthdayUnlocked = useCallback(() => {
    return Date.now() >= new Date('2027-01-05T00:00:00Z').getTime();
  }, []);

  const handleSelectJanuaryBirthday = useCallback(() => {
    audioEngine.unlock();
    if (isBirthdayUnlocked()) {
      audioEngine.playBirthdayMelody();
      skyRef.current?.launchGoldenShower();
    } else {
      audioEngine.playLockedChime();
    }
  }, [isBirthdayUnlocked]);

  const handleOpenBirthdaySurprise = useCallback(() => {
    audioEngine.unlock();
    setBirthdayOpen(true);
    if (isBirthdayUnlocked()) {
      audioEngine.playBirthdayMelody();
    } else {
      audioEngine.playLockedChime();
    }
  }, [isBirthdayUnlocked]);

  const handleCloseBirthdaySurprise = useCallback(() => {
    setBirthdayOpen(false);
  }, []);

  const handleCandleBlown = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playCandleWishChord();
    audioEngine.playBirthdayMelody();
    skyRef.current?.burstSidesAndTop(1.2);
    skyRef.current?.launchGoldenShower();
  }, []);

  const handleLaunchWish = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playLanternTone();
    skyRef.current?.launchLantern();
  }, []);

  const handleTriggerFireworks = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playFireworkChime();
    skyRef.current?.burstSidesAndTop(1.25);
  }, []);

  const handleOpenGift = useCallback(() => {
    audioEngine.unlock();
    setGiftOpen(true);
    audioEngine.playEnvelopeArpeggio();
    audioEngine.playCandleWishChord();
    skyRef.current?.burstSidesAndTop(1.3);
    skyRef.current?.launchGoldenShower();
  }, []);

  const handleCloseGift = useCallback(() => {
    setGiftOpen(false);
  }, []);

  const handleReplayGift = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playEnvelopeArpeggio();
    skyRef.current?.burstSidesAndTop(1.3);
    skyRef.current?.launchGoldenShower();
  }, []);

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-clip transition-colors duration-700 ${
        act === 'lettre'
          ? 'bg-[#D7B162] text-[#241205]'
          : 'bg-[#070A12] text-[#FBF9F5]'
      }`}
    >
      {/* Real photorealistic moonlit night sky backdrop — moon framed at 71%/32% on ALL viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src={MOONLIT_SKY_IMAGE}
          alt=""
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="sync"
          className={`h-full w-full object-cover object-[71%_32%] transition-all duration-1000 ${
            act === 'lettre'
              ? 'opacity-72 brightness-125 contrast-98 saturate-135 sepia-[0.58]'
              : 'opacity-100 brightness-118 contrast-105'
          }`}
        />
        {/* Radiant lunar halo — silver-gold in Act I/II, sweeping golden moon-glow in Act III */}
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            background:
              act === 'lettre'
                ? 'radial-gradient(circle at 71% 32%, rgba(255,250,224,0.88) 0%, rgba(248,220,144,0.58) 18%, rgba(232,190,104,0.44) 44%, rgba(206,158,72,0.50) 76%, rgba(182,134,52,0.62) 100%)'
                : 'radial-gradient(circle at 71% 32%, rgba(255,244,210,0.22) 0%, rgba(228,196,124,0.08) 12%, transparent 32%)',
          }}
        />
        {/* Measured scrim: clear night sky in Act I/II, luminous golden veil preserving the moon in Act III */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            act === 'lettre'
              ? 'bg-gradient-to-br from-[#FFF4D2]/36 via-[#E9C474]/24 to-[#C7953C]/38'
              : 'bg-gradient-to-b from-[#050811]/38 via-transparent to-[#060912]/58'
          }`}
        />
      </div>

      {/* Fixed interactive sky canvas (rockets, bursts, shooting stars, petals, lanterns) */}
      <MidnightSkyCanvas
        ref={skyRef}
        mode={act}
        onAutoFirework={handleAutoFirework}
      />

      {/* Act I lateral lanes with 1 000 unique French wishes rising immediately */}
      <FloatingWishesLanes active={act === 'arrivee'} />

      {/* Discreet ambient piano toggle during Act I & II */}
      {act !== 'lettre' && (
        <button
          type="button"
          data-audio-toggle="true"
          onClick={handleToggleAmbient}
          aria-label={
            ambientPlaying
              ? 'Couper la musique de Noël'
              : 'Activer la musique de Noël'
          }
          title={ambientPlaying ? 'Couper la musique de Noël' : 'Musique de Noël'}
          className="fixed right-5 top-5 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#C9A45C]/45 bg-[#090D18]/65 text-[#E4C47C] backdrop-blur-sm transition-colors hover:border-[#E4C47C] hover:bg-[#C9A45C]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C]"
        >
          {ambientPlaying ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>
      )}

      {/* Act I & Act II OR Act III */}
      {act === 'lettre' ? (
        <EditorialAct
          ambientPlaying={ambientPlaying}
          onToggleAmbient={handleToggleAmbient}
          onLaunchWish={handleLaunchWish}
          onOpenManuscript={handleOpenManuscript}
          onSelectJanuaryBirthday={handleSelectJanuaryBirthday}
          onOpenBirthdaySurprise={handleOpenBirthdaySurprise}
          onOpenGift={handleOpenGift}
          onTriggerFireworks={handleTriggerFireworks}
          onReplayEnvelope={handleReplayEnvelope}
        />
      ) : (
        <EnvelopeAct
          act={act}
          onCrackStep={handleSealCrack}
          onBeginReveal={handleBeginReveal}
          onReplayExplosion={handleReplayExplosion}
          onEnterLetter={handleEnterLetter}
        />
      )}

      {/* Portal-mounted Secret Manuscript (aged golden parchment with 3-click wax seal) */}
      <SecretManuscriptModal
        open={manuscriptOpen}
        onClose={handleCloseManuscript}
        onSealCrack={handleSealCrack}
        onScratchTick={handleScratchTick}
        onScratchRevealed={handleScratchRevealed}
      />

      {/* Portal-mounted January 5 Birthday Double Surprise (strictly locked before Jan 5) */}
      <BirthdaySurpriseModal
        open={birthdayOpen}
        onClose={handleCloseBirthdaySurprise}
        onCandleBlown={handleCandleBlown}
        onLockedTap={handleLockedBirthdayTap}
      />

      {/* Portal-mounted Grand Gift Finale */}
      <GiftFinaleModal
        open={giftOpen}
        onClose={handleCloseGift}
        onReplayCelebration={handleReplayGift}
      />
    </main>
  );
}
