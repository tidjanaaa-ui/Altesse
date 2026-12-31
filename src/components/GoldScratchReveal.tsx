import { PointerEvent as ReactPointerEvent, useCallback, useEffect, useRef, useState } from 'react';

interface FoilFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
  color: string;
}

interface GoldScratchRevealProps {
  onScratchTick: () => void;
  onRevealed: () => void;
}

const FLAKE_COLORS = ['#FFF0BE', '#E4C47C', '#C9A45C', '#A67A2C', '#F7E2A4'];
const MAX_DPR = 1.75;
const CARD_WIDTH = 340;
const CARD_HEIGHT = 122;

function paintBrushedGoldFoil(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  // 1. Rich multi-stop metallic antique-gold base
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0.0, '#A57B30');
  baseGrad.addColorStop(0.22, '#DFBC6B');
  baseGrad.addColorStop(0.42, '#F7E5AE');
  baseGrad.addColorStop(0.58, '#C89F4F');
  baseGrad.addColorStop(0.78, '#ECCB7C');
  baseGrad.addColorStop(1.0, '#8E6620');
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Deterministic fine brushed metallic foil striations (zero grain noise artifacts)
  for (let y = 0; y < h; y += 2) {
    const shade = ((y * 17) % 10) / 10;
    ctx.fillStyle =
      shade > 0.55
        ? `rgba(255, 248, 220, ${(shade * 0.12).toFixed(3)})`
        : `rgba(88, 56, 12, ${((1 - shade) * 0.09).toFixed(3)})`;
    ctx.fillRect(0, y, w, 1);
  }

  // 3. Soft diagonal specular sheen band catching candlelight
  const sheen = ctx.createLinearGradient(w * 0.18, 0, w * 0.55, h);
  sheen.addColorStop(0, 'rgba(255,252,238,0)');
  sheen.addColorStop(0.46, 'rgba(255,252,238,0.28)');
  sheen.addColorStop(0.54, 'rgba(255,252,238,0.34)');
  sheen.addColorStop(1, 'rgba(255,252,238,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // 4. Delicate stamped metallic inner frame
  ctx.strokeStyle = 'rgba(92, 58, 12, 0.42)';
  ctx.lineWidth = 1;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.strokeStyle = 'rgba(255, 244, 206, 0.45)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(10.5, 10.5, w - 21, h - 21);

  // 5. Subtle debossed hint directly on the foil
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(255, 246, 212, 0.5)';
  ctx.fillText('GRATTER DOUCEMENT', w / 2, h / 2 + 1);
  ctx.fillStyle = 'rgba(72, 44, 8, 0.72)';
  ctx.fillText('GRATTER DOUCEMENT', w / 2, h / 2);
}

export function GoldScratchReveal({ onScratchTick, onRevealed }: GoldScratchRevealProps) {
  const foilCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const flakeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastCheckMsRef = useRef(0);
  const lastTickSoundRef = useRef(0);
  const flakesRef = useRef<FoilFlake[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef(0);

  const [revealed, setRevealed] = useState(false);

  const startFlakeLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    const flakeCanvas = flakeCanvasRef.current;
    if (!flakeCanvas) return;
    const ctx = flakeCanvas.getContext('2d');
    if (!ctx) return;

    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameRef.current) / 1000));
      lastFrameRef.current = now;

      ctx.clearRect(0, 0, CARD_WIDTH, CARD_HEIGHT + 40);

      const flakes = flakesRef.current;
      for (let i = flakes.length - 1; i >= 0; i -= 1) {
        const f = flakes[i];
        f.life += dt;
        if (f.life >= f.maxLife) {
          flakes.splice(i, 1);
          continue;
        }
        f.vy += 170 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.rot += f.vRot * dt;

        const alpha = Math.max(0, 1 - f.life / f.maxLife);
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = f.color;
        ctx.fillRect(-f.size / 2, -f.size * 0.35, f.size, f.size * 0.7);
        ctx.restore();
      }

      if (flakes.length > 0) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, CARD_WIDTH, CARD_HEIGHT + 40);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, []);

  const spawnFlakes = useCallback(
    (x: number, y: number, count: number) => {
      const flakes = flakesRef.current;
      if (flakes.length > 54) return;
      for (let i = 0; i < count; i += 1) {
        flakes.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 70,
          vy: -20 - Math.random() * 48,
          size: 2.2 + Math.random() * 3.2,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 10,
          life: 0,
          maxLife: 0.48 + Math.random() * 0.38,
          color: FLAKE_COLORS[i % FLAKE_COLORS.length],
        });
      }
      startFlakeLoop();
    },
    [startFlakeLoop]
  );

  const initializeCanvases = useCallback(() => {
    const foil = foilCanvasRef.current;
    const flake = flakeCanvasRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

    if (foil) {
      foil.width = Math.round(CARD_WIDTH * dpr);
      foil.height = Math.round(CARD_HEIGHT * dpr);
      const fctx = foil.getContext('2d', { willReadFrequently: true });
      if (fctx) {
        fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paintBrushedGoldFoil(fctx, CARD_WIDTH, CARD_HEIGHT);
      }
    }

    if (flake) {
      flake.width = Math.round(CARD_WIDTH * dpr);
      flake.height = Math.round((CARD_HEIGHT + 40) * dpr);
      const kctx = flake.getContext('2d');
      if (kctx) {
        kctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
  }, []);

  useEffect(() => {
    initializeCanvases();
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [initializeCanvases]);

  const checkCompletion = useCallback(() => {
    if (revealed) return;
    const now = performance.now();
    if (now - lastCheckMsRef.current < 140) return;
    lastCheckMsRef.current = now;

    const foil = foilCanvasRef.current;
    if (!foil) return;
    const ctx = foil.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, foil.width, foil.height).data;
    let cleared = 0;
    let total = 0;
    const stride = 24; // Sample cleanly & rapidly
    for (let i = 3; i < data.length; i += stride * 4) {
      total += 1;
      if (data[i] < 40) cleared += 1;
    }

    if (total > 0 && cleared / total >= 0.48) {
      setRevealed(true);
      spawnFlakes(CARD_WIDTH / 2, CARD_HEIGHT / 2, 22);
      onRevealed();
    }
  }, [revealed, onRevealed, spawnFlakes]);

  const scratchAt = useCallback(
    (x: number, y: number) => {
      const foil = foilCanvasRef.current;
      if (!foil) return;
      const ctx = foil.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      ctx.globalCompositeOperation = 'destination-out';

      const prev = lastPosRef.current || { x, y };
      const dist = Math.hypot(x - prev.x, y - prev.y);
      const steps = Math.max(1, Math.ceil(dist / 3));

      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const ix = prev.x + (x - prev.x) * t;
        const iy = prev.y + (y - prev.y) * t;

        // Irregular organic coin-edge scrape mark (looks scraped, not digitally erased)
        ctx.beginPath();
        ctx.ellipse(ix, iy, 15, 12, (i * 0.4) % Math.PI, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(ix + (Math.random() - 0.5) * 9, iy + (Math.random() - 0.5) * 7, 8, 5, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      lastPosRef.current = { x, y };
      spawnFlakes(x, y, 2);

      const now = performance.now();
      if (now - lastTickSoundRef.current > 130) {
        lastTickSoundRef.current = now;
        onScratchTick();
      }

      checkCompletion();
    },
    [checkCompletion, onScratchTick, spawnFlakes]
  );

  const getLocalCoords = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CARD_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * CARD_HEIGHT,
    };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPosRef.current = null;
    const { x, y } = getLocalCoords(e);
    scratchAt(x, y);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    e.stopPropagation();
    const { x, y } = getLocalCoords(e);
    scratchAt(x, y);
  };

  const handlePointerEnd = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPosRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released.
    }
  };

  const handleReset = () => {
    setRevealed(false);
    initializeCanvases();
  };

  return (
    <div className="mt-10 flex flex-col items-center border-t border-[#7A4E22]/25 pt-8">
      <p className="mb-3 font-sans text-[10px] tracking-[0.22em] text-[#7A4E22] uppercase">
        Dernier secret caché sous l’or
      </p>

      {/* Recessed ivory-gold scratch window */}
      <div
        className="relative select-none rounded-[4px] border border-[#8E622A]/55 bg-[#FBF3E0] shadow-[inset_0_3px_12px_rgba(92,58,18,0.22),0_10px_24px_rgba(62,36,10,0.18)]"
        style={{ width: `min(100%, ${CARD_WIDTH}px)`, aspectRatio: `${CARD_WIDTH} / ${CARD_HEIGHT}` }}
      >
        {/* Revealed hidden calligraphy underneath */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-[3px] border border-[#C9A45C]/35 px-4 text-center">
          <p className="font-script text-[44px] leading-none text-[#6B1F2B] drop-shadow-[0_1px_0_rgba(255,244,214,0.85)] sm:text-[50px]">
            Je t’aime
          </p>
          <p
            className={`mt-1.5 font-hand text-[15px] italic text-[#6E471C] transition-opacity duration-700 ${
              revealed ? 'opacity-100' : 'opacity-70'
            }`}
          >
            pour toujours, mon Altesse
          </p>
        </div>

        {/* Scratchable realistic brushed gold-foil canvas */}
        <canvas
          ref={foilCanvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          aria-label="Zone dorée à gratter pour révéler un mot secret"
          className={`absolute inset-0 h-full w-full touch-none rounded-[3px] transition-opacity duration-700 ${
            revealed ? 'pointer-events-none opacity-0' : 'cursor-crosshair opacity-100'
          }`}
        />

        {/* Falling metallic gold foil dust/flakes overlay */}
        <canvas
          ref={flakeCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100%+40px)] w-full"
        />
      </div>

      {revealed && (
        <button
          type="button"
          onClick={handleReset}
          className="mt-4 cursor-pointer font-sans text-[10px] tracking-[0.18em] text-[#7A4E22]/85 uppercase underline underline-offset-4 transition-colors hover:text-[#4E2216]"
        >
          Recouvrir d’or
        </button>
      )}
    </div>
  );
}
