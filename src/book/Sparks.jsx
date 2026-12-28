import { useEffect, useRef } from 'react';

const STEP = 1000 / 60;

function makeSprite() {
  const sprite = document.createElement('canvas');
  sprite.width = 32;
  sprite.height = 32;
  const ctx = sprite.getContext('2d');
  const glow = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, 'rgba(255, 244, 214, 1)');
  glow.addColorStop(0.18, 'rgba(240, 205, 135, 0.85)');
  glow.addColorStop(1, 'rgba(220, 170, 90, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 32, 32);
  return sprite;
}

/** Золоті іскри, що повільно здіймаються і розступаються перед курсором. */
export default function Sparks({ className, density = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const sprite = makeSprite();
    const pointer = { x: -999, y: -999 };
    let width = 0;
    let height = 0;
    let sparks = [];
    let frame = 0;
    let last = 0;

    const spawn = (anywhere) => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 12,
      size: 3 + Math.random() ** 3 * 13,
      speed: 0.12 + Math.random() * 0.38,
      phase: Math.random() * 6.28,
      push: 0,
    });

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      const count = Math.min(90, Math.round((width * height * density) / 15000));
      sparks = Array.from({ length: count }, () => spawn(true));
    };

    const draw = (now) => {
      const delta = Math.min((now - last) / STEP, 3);
      last = now;
      ctx.clearRect(0, 0, width, height);
      sparks.forEach((spark, i) => {
        const dx = spark.x - pointer.x;
        const dy = spark.y - pointer.y;
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / 130);
        spark.push += ((dx > 0 ? near : -near) * 2.4 - spark.push) * 0.06 * delta;
        spark.x += (Math.sin(now * 0.0006 + spark.phase) * 0.22 + spark.push) * delta;
        spark.y -= spark.speed * (1 + near * 2) * delta;
        if (spark.y < -12) sparks[i] = spawn(false);
        const twinkle = 0.35 + 0.65 * Math.sin(now * 0.0016 + spark.phase * 3) ** 2;
        ctx.globalAlpha = Math.min(1, twinkle * Math.min(1, (height - spark.y) / 90 + 0.1));
        ctx.drawImage(sprite, spark.x - spark.size / 2, spark.y - spark.size / 2, spark.size, spark.size);
      });
      frame = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    // Малюємо лише тоді, коли іскри видно на екрані
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    const sized = new ResizeObserver(resize);

    resize();
    seen.observe(canvas);
    sized.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [density]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
