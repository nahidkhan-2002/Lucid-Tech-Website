import { useEffect, useRef } from 'react';

const THEME_PALETTES = {
  light: {
    dotColor: '15, 107, 58', // #0F6B3A brand emerald
    dotAccent: '16, 185, 129', // #10B981 mint emerald
    lineColor: '15, 107, 58',
    dotOpacityMin: 0.09,
    dotOpacityMax: 0.16,
    lineOpacityMax: 0.08,
  },
  dark: {
    dotColor: '52, 211, 153', // #34D399 soft mint
    dotAccent: '16, 185, 129',
    lineColor: '52, 211, 153',
    dotOpacityMin: 0.1,
    dotOpacityMax: 0.18,
    lineOpacityMax: 0.09,
  },
};

export default function ParticleBackground({ variant = 'light', className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const palette = THEME_PALETTES[variant] || THEME_PALETTES.light;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let animationId = null;
    let width = 0;
    let height = 0;
    let particles = [];
    const linkDistance = 230;
    const maxParticles = 110;

    function createParticle(x, y) {
      // Matches particles.js speed ~12 scaled cleanly to smooth 60fps px/frame drift
      const angle = Math.random() * Math.PI * 2;
      const velocity = 0.35 + Math.random() * 0.85;
      return {
        x: x ?? Math.random() * width,
        y: y ?? Math.random() * height,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        radius: 1.6 + Math.random() * 2.8,
        opacity:
          palette.dotOpacityMin +
          Math.random() * (palette.dotOpacityMax - palette.dotOpacityMin),
        useAccent: Math.random() > 0.65,
      };
    }

    function syncDimensions() {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density based on particles.js config (80 per 800x800 area), clamped for smooth FPS
      const area = width * height;
      const targetCount = Math.min(
        85,
        Math.max(24, Math.round((area / (800 * 800)) * 45)),
      );

      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () => createParticle());
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle());
        }
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // out_mode: "out" wrap-around
          if (p.x < -p.radius) p.x = width + p.radius;
          else if (p.x > width + p.radius) p.x = -p.radius;

          if (p.y < -p.radius) p.y = height + p.radius;
          else if (p.y > height + p.radius) p.y = -p.radius;
        }

        // Draw linked lines to nearby particles
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDistance * linkDistance) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDistance) * palette.lineOpacityMax;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${palette.lineColor}, ${alpha.toFixed(4)})`;
            ctx.lineWidth = 1.1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        // Draw circle particle
        const rgb = p.useAccent ? palette.dotAccent : palette.dotColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.opacity.toFixed(4)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    }

    function handleGlobalClick(event) {
      if (prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) return;

      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;

      // interactivity.onclick: push 4 particles
      for (let k = 0; k < 4; k += 1) {
        if (particles.length >= maxParticles) {
          particles.shift();
        }
        particles.push(
          createParticle(
            localX + (Math.random() - 0.5) * 24,
            localY + (Math.random() - 0.5) * 24,
          ),
        );
      }
    }

    syncDimensions();
    drawFrame();

    const resizeObserver = new ResizeObserver(() => {
      syncDimensions();
      if (prefersReducedMotion) drawFrame();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener('click', handleGlobalClick);

    return () => {
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
      }
      resizeObserver.disconnect();
      window.removeEventListener('click', handleGlobalClick);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
    />
  );
}
