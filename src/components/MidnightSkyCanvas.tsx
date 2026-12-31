import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface SkyController {
  burstAt: (x: number, y: number, petalCount?: number) => void;
  burstSidesAndTop: (intensity?: number) => void;
  launchLantern: (xRatio?: number) => void;
  launchGoldenShower: () => void;
}

interface MidnightSkyCanvasProps {
  mode: 'arrivee' | 'revelation' | 'lettre';
  onAutoFirework?: () => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  baseAlpha: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
  sparkCount: number;
}

interface Spark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  w: number;
  h: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Lantern {
  x: number;
  y: number;
  vy: number;
  swayPhase: number;
  scale: number;
  life: number;
  maxLife: number;
}

const MAX_ROCKETS = 5;
const MAX_SPARKS = 340;
const MAX_PETALS = 95;
const MAX_LANTERNS = 14;
const MAX_DPR = 1.75;

const SPARK_PALETTES = [
  ['#FBF0D1', '#E4C47C', '#C9A45C'],
  ['#FFF7E4', '#E8C984', '#D9A09B'],
  ['#F7E3B0', '#C9A45C', '#B65B6B'],
  ['#FFF9EC', '#EAD39C', '#C7D6EA'],
];
const PETAL_COLORS = ['#7F2D3A', '#9A3D4C', '#B85A69', '#D9A7AE'];
const GOLD_LEAF_COLORS = ['#E4C47C', '#C9A45C', '#F4DDA0'];

export const MidnightSkyCanvas = forwardRef<SkyController, MidnightSkyCanvasProps>(
  function MidnightSkyCanvas({ mode, onAutoFirework }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const modeRef = useRef(mode);
    const onAutoRef = useRef(onAutoFirework);

    const stateRef = useRef<{
      width: number;
      height: number;
      stars: Star[];
      rockets: Rocket[];
      sparks: Spark[];
      shootingStars: ShootingStar[];
      petals: Petal[];
      lanterns: Lantern[];
      lastTime: number;
      autoTimer: number;
      shootTimer: number;
      paused: boolean;
      prefersReduced: boolean;
      paletteIdx: number;
    }>({
      width: 0,
      height: 0,
      stars: [],
      rockets: [],
      sparks: [],
      shootingStars: [],
      petals: [],
      lanterns: [],
      lastTime: 0,
      autoTimer: 0.7,
      shootTimer: 4.5,
      paused: false,
      prefersReduced: false,
      paletteIdx: 0,
    });

    useEffect(() => {
      modeRef.current = mode;
    }, [mode]);

    useEffect(() => {
      onAutoRef.current = onAutoFirework;
    }, [onAutoFirework]);

    const spawnFireworkBloom = (x: number, y: number, count = 34) => {
      const s = stateRef.current;
      const room = MAX_SPARKS - s.sparks.length;
      if (room <= 0) return;

      const palette = SPARK_PALETTES[s.paletteIdx % SPARK_PALETTES.length];
      s.paletteIdx += 1;

      const total = Math.min(count, room);
      for (let i = 0; i < total; i += 1) {
        const ring = i < total * 0.68 ? 1 : 0.56;
        const angle = (Math.PI * 2 * i) / (total * ring === total ? total : Math.max(1, total * 0.68)) + (Math.random() - 0.5) * 0.12;
        const speed = (68 + Math.random() * 110) * ring;
        s.sparks.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 12,
          life: 0,
          maxLife: 1.3 + Math.random() * 1.1,
          size: ring === 1 ? 1.8 + Math.random() * 1.5 : 1.2 + Math.random() * 1.1,
          color: palette[i % palette.length],
          gravity: ring === 1 ? 58 : 42,
        });
      }
    };

    const launchRocket = (targetX: number, targetY: number, sparkCount = 34) => {
      const s = stateRef.current;
      if (s.rockets.length >= MAX_ROCKETS || !s.height) return;
      const startX = targetX + (Math.random() - 0.5) * 44;
      const startY = s.height + 12;
      const flightSec = 0.85 + Math.random() * 0.35;
      const vx = (targetX - startX) / flightSec;
      const vy = (targetY - startY) / flightSec;
      s.rockets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        targetY,
        color: '#F5DF9F',
        trail: [],
        sparkCount,
      });
    };

    const spawnPetals = (originX: number, originY: number, count = 14, burstGold = true) => {
      const s = stateRef.current;
      const room = MAX_PETALS - s.petals.length;
      if (room <= 0) return;
      const total = Math.min(count, room);

      for (let i = 0; i < total; i += 1) {
        const isGoldLeaf = burstGold && i % 3 === 0;
        const palette = isGoldLeaf ? GOLD_LEAF_COLORS : PETAL_COLORS;
        const color = palette[Math.floor(Math.random() * palette.length)];

        s.petals.push({
          x: originX + (Math.random() - 0.5) * 90,
          y: originY + (Math.random() - 0.5) * 40,
          vx: (Math.random() - 0.5) * 76,
          vy: -36 + Math.random() * 68,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 2.8,
          w: isGoldLeaf ? 4.5 + Math.random() * 3.5 : 6.5 + Math.random() * 4.5,
          h: isGoldLeaf ? 2.5 + Math.random() * 2.5 : 4 + Math.random() * 2.8,
          life: 0,
          maxLife: 3.6 + Math.random() * 2.8,
          color,
        });
      }
    };

    const spawnLantern = (xRatio?: number) => {
      const s = stateRef.current;
      if (s.lanterns.length >= MAX_LANTERNS) {
        s.lanterns.shift();
      }
      const ratio = typeof xRatio === 'number' ? xRatio : 0.16 + Math.random() * 0.68;
      s.lanterns.push({
        x: s.width * ratio,
        y: s.height + 24,
        vy: 34 + Math.random() * 22,
        swayPhase: Math.random() * Math.PI * 2,
        scale: 0.8 + Math.random() * 0.36,
        life: 0,
        maxLife: 11.5,
      });
    };

    useImperativeHandle(ref, () => ({
      burstAt(x: number, y: number, petalCount = 14) {
        spawnFireworkBloom(x, y, 36);
        spawnPetals(x, y, petalCount, true);
      },
      burstSidesAndTop(intensity = 1) {
        const { width, height } = stateRef.current;
        if (!width || !height) return;
        const points = [
          [width * 0.14, height * 0.22],
          [width * 0.86, height * 0.20],
          [width * 0.22, height * 0.52],
          [width * 0.78, height * 0.50],
          [width * 0.50, height * 0.14],
        ];
        points.forEach(([px, py]) => {
          spawnFireworkBloom(px, py, Math.round(32 * intensity));
          spawnPetals(px, py, Math.round(9 * intensity), true);
        });
      },
      launchLantern(xRatio?: number) {
        spawnLantern(xRatio);
      },
      launchGoldenShower() {
        const { width, height } = stateRef.current;
        if (!width || !height) return;
        for (let i = 0; i < 4; i += 1) {
          spawnPetals(width * (0.2 + i * 0.2), height * 0.08, 12, true);
        }
        spawnFireworkBloom(width * 0.18, height * 0.22, 34);
        spawnFireworkBloom(width * 0.82, height * 0.20, 34);
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const s = stateRef.current;
      s.prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const buildStars = (w: number, h: number) => {
        const count = Math.min(110, Math.max(48, Math.round((w * h) / 18000)));
        const stars: Star[] = [];
        for (let i = 0; i < count; i += 1) {
          stars.push({
            x: Math.random() * w,
            y: Math.random() * h * 0.82,
            r: i % 8 === 0 ? 1.8 : i % 3 === 0 ? 1.15 : 0.75,
            phase: Math.random() * Math.PI * 2,
            speed: 0.7 + Math.random() * 1.4,
            baseAlpha: 0.35 + Math.random() * 0.55,
          });
        }
        s.stars = stars;
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        s.width = w;
        s.height = h;
        buildStars(w, h);
      };

      resize();
      window.addEventListener('resize', resize);

      // Kick off an immediate graceful opening firework pair so sky feels alive on arrival
      if (!s.prefersReduced) {
        launchRocket(s.width * 0.16, s.height * 0.24, 30);
        launchRocket(s.width * 0.84, s.height * 0.22, 30);
      }

      const onVisibilityChange = () => {
        s.paused = document.hidden;
        if (!s.paused) {
          s.lastTime = performance.now();
        }
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      let rafId = 0;
      s.lastTime = performance.now();

      const frame = (now: number) => {
        rafId = window.requestAnimationFrame(frame);
        if (s.paused) return;

        const dt = Math.min(0.05, Math.max(0.001, (now - s.lastTime) / 1000));
        s.lastTime = now;

        const w = s.width;
        const h = s.height;
        ctx.clearRect(0, 0, w, h);

        const activeMode = modeRef.current;

        // 1. Twinkling golden-white pinpoint stars enhancing the real moonlit sky photo
        const starScale = activeMode === 'lettre' ? 0.35 : 0.95;
        for (let i = 0; i < s.stars.length; i += 1) {
          const st = s.stars[i];
          st.phase += st.speed * dt;
          const alpha = st.baseAlpha * (0.55 + 0.45 * Math.sin(st.phase)) * starScale;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 244, 214, ${alpha.toFixed(3)})`;
          ctx.fill();
        }

        // 2. Subtle shooting stars crossing the high moonlit sky
        if (!s.prefersReduced && activeMode !== 'lettre') {
          s.shootTimer -= dt;
          if (s.shootTimer <= 0) {
            s.shootTimer = 5.5 + Math.random() * 5.0;
            const startLeft = Math.random() < 0.65;
            s.shootingStars.push({
              x: startLeft ? w * (0.1 + Math.random() * 0.45) : w * (0.55 + Math.random() * 0.35),
              y: h * (0.04 + Math.random() * 0.18),
              vx: startLeft ? 280 + Math.random() * 140 : -(260 + Math.random() * 120),
              vy: 85 + Math.random() * 65,
              life: 0,
              maxLife: 0.72 + Math.random() * 0.25,
            });
          }
        }

        for (let i = s.shootingStars.length - 1; i >= 0; i -= 1) {
          const ss = s.shootingStars[i];
          ss.life += dt;
          if (ss.life >= ss.maxLife) {
            s.shootingStars.splice(i, 1);
            continue;
          }
          const t = ss.life / ss.maxLife;
          ss.x += ss.vx * dt;
          ss.y += ss.vy * dt;
          const alpha = Math.sin(t * Math.PI) * 0.82;
          const tailX = ss.x - ss.vx * 0.18;
          const tailY = ss.y - ss.vy * 0.18;
          const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 246, 218, ${alpha.toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 246, 218, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(ss.x, ss.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }

        // 3. Continuous graceful rocket launches strictly on outer corridors & upper sky
        if (!s.prefersReduced) {
          s.autoTimer -= dt;
          if (s.autoTimer <= 0) {
            s.autoTimer =
              activeMode === 'revelation'
                ? 1.5 + Math.random() * 1.1
                : activeMode === 'arrivee'
                  ? 1.9 + Math.random() * 1.3
                  : 4.5 + Math.random() * 2.5;
            const onLeft = Math.random() < 0.5;
            const fx = onLeft
              ? w * (0.08 + Math.random() * 0.19)
              : w * (0.73 + Math.random() * 0.19);
            const fy = h * (0.12 + Math.random() * 0.28);
            launchRocket(fx, fy, activeMode === 'revelation' ? 38 : 30);
          }
        }

        // 4. Update & draw ascending rocket comet trails
        for (let i = s.rockets.length - 1; i >= 0; i -= 1) {
          const rk = s.rockets[i];
          rk.trail.push({ x: rk.x, y: rk.y });
          if (rk.trail.length > 10) rk.trail.shift();

          rk.x += rk.vx * dt;
          rk.y += rk.vy * dt;

          // Draw comet tail
          if (rk.trail.length > 1) {
            for (let j = 1; j < rk.trail.length; j += 1) {
              const p0 = rk.trail[j - 1];
              const p1 = rk.trail[j];
              const frac = j / rk.trail.length;
              ctx.strokeStyle = `rgba(244, 214, 138, ${(frac * 0.72).toFixed(3)})`;
              ctx.lineWidth = frac * 2.1;
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.stroke();
            }
          }

          // Bright head
          ctx.fillStyle = '#FFF7DE';
          ctx.beginPath();
          ctx.arc(rk.x, rk.y, 2.2, 0, Math.PI * 2);
          ctx.fill();

          if (rk.y <= rk.targetY) {
            spawnFireworkBloom(rk.x, rk.y, rk.sparkCount);
            spawnPetals(rk.x, rk.y, 6, true);
            onAutoRef.current?.();
            s.rockets.splice(i, 1);
          }
        }

        // 5. Update & draw glowing firework sparks with delicate motion trails
        for (let i = s.sparks.length - 1; i >= 0; i -= 1) {
          const sp = s.sparks[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            s.sparks.splice(i, 1);
            continue;
          }
          sp.prevX = sp.x;
          sp.prevY = sp.y;
          const t = sp.life / sp.maxLife;
          sp.vx *= Math.pow(0.32, dt);
          sp.vy = sp.vy * Math.pow(0.46, dt) + sp.gravity * dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;

          const alpha = Math.max(0, (1 - t) * (1 - t * 0.35));

          // Trailing line
          ctx.globalAlpha = alpha * 0.65;
          ctx.strokeStyle = sp.color;
          ctx.lineWidth = sp.size * 0.85;
          ctx.beginPath();
          ctx.moveTo(sp.prevX, sp.prevY);
          ctx.lineTo(sp.x, sp.y);
          ctx.stroke();

          // Luminous spark core
          ctx.globalAlpha = alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * (1 - t * 0.3), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 6. Rose petals & gold leaf
        for (let i = s.petals.length - 1; i >= 0; i -= 1) {
          const pt = s.petals[i];
          pt.life += dt;
          if (pt.life >= pt.maxLife || pt.y > h + 30) {
            s.petals.splice(i, 1);
            continue;
          }
          const t = pt.life / pt.maxLife;
          pt.vx += Math.sin(pt.life * 2.4 + pt.rot) * 14 * dt;
          pt.vy = Math.min(72, pt.vy + 24 * dt);
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.rot += pt.vRot * dt;

          const alpha = t > 0.72 ? (1 - t) / 0.28 : 0.88;
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.w, pt.h, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 7. Rising golden lanterns
        for (let i = s.lanterns.length - 1; i >= 0; i -= 1) {
          const lt = s.lanterns[i];
          lt.life += dt;
          if (lt.life >= lt.maxLife || lt.y < -50) {
            s.lanterns.splice(i, 1);
            continue;
          }
          lt.y -= lt.vy * dt;
          const swayX = Math.sin(lt.life * 1.1 + lt.swayPhase) * 18;
          const drawX = lt.x + swayX;
          const fadeIn = Math.min(1, lt.life / 0.9);
          const fadeOut = lt.life > lt.maxLife - 2.2 ? (lt.maxLife - lt.life) / 2.2 : 1;
          const alpha = Math.max(0, Math.min(fadeIn, fadeOut));

          ctx.save();
          ctx.translate(drawX, lt.y);
          ctx.scale(lt.scale, lt.scale);
          ctx.globalAlpha = alpha;

          const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 30);
          glow.addColorStop(0, 'rgba(244, 214, 138, 0.7)');
          glow.addColorStop(0.45, 'rgba(201, 164, 92, 0.24)');
          glow.addColorStop(1, 'rgba(201, 164, 92, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, 30, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#F6DFA0';
          ctx.beginPath();
          ctx.moveTo(-7, -10);
          ctx.quadraticCurveTo(-11, 2, -6, 11);
          ctx.lineTo(6, 11);
          ctx.quadraticCurveTo(11, 2, 7, -10);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = 'rgba(127, 45, 58, 0.45)';
          ctx.lineWidth = 0.8;
          ctx.stroke();

          ctx.fillStyle = '#FFF7DD';
          ctx.beginPath();
          ctx.arc(0, 5, 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
        ctx.globalAlpha = 1;
      };

      rafId = window.requestAnimationFrame(frame);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />
    );
  }
);
