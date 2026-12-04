import { useEffect, useRef } from 'react';

const COLORS = [
  'rgba(248, 113, 113, ', // red-400
  'rgba(220, 38, 38, ',  // red-600
  'rgba(253, 164, 175, ', // rose-300
  'rgba(255, 241, 242, ', // crisp warm white
  'rgba(239, 68, 68, ',  // red-500
];

function drawFourPointStar(ctx, x, y, radius, rotation, colorPrefix, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();

  const inner = radius * 0.28;
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  ctx.shadowColor = `${colorPrefix}0.9)`;
  ctx.shadowBlur = 10;
  ctx.fillStyle = `${colorPrefix}${alpha})`;
  ctx.fill();
  ctx.restore();
}

export default function SparkleCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const particles = [];
    let lastSpawn = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnParticles = (x, y, count, speedScale = 1) => {
      for (let i = 0; i < count; i++) {
        if (particles.length > 120) particles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.35 + Math.random() * 1.15) * speedScale;
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          size: 3 + Math.random() * 6,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.08,
          life: 1,
          decay: 0.018 + Math.random() * 0.02,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isStar: Math.random() > 0.3,
        });
      }
    };

    const onMouseMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn > 16) {
        spawnParticles(e.clientX, e.clientY, 2, 0.9);
        lastSpawn = now;
      }
    };

    const onClick = (e) => {
      spawnParticles(e.clientX, e.clientY, 12, 1.8);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.012;
        p.rotation += p.spin;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(p.life * Math.PI * 4);
        const alpha = Math.max(0, Math.min(1, p.life * twinkle));

        if (p.isStar) {
          drawFourPointStar(ctx, p.x, p.y, p.size * p.life, p.rotation, p.color, alpha);
        } else {
          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1, p.size * 0.32 * p.life), 0, Math.PI * 2);
          ctx.shadowColor = `${p.color}0.9)`;
          ctx.shadowBlur = 8;
          ctx.fillStyle = `${p.color}${alpha})`;
          ctx.fill();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden md:block"
    />
  );
}

