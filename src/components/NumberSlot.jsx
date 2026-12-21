import { useEffect, useRef } from 'react';

const DIGIT_H = 44;
const REPEATS = 6;
const SPINS = 4;

const digits = Array.from({ length: 10 }, (_, i) => i);

export default function NumberSlot({ value, suffix = '', duration = 3000, stagger = 150 }) {
  const trackRef = useRef(null);
  const rafs = useRef([]);
  const digit = String(Math.max(0, Math.min(99, value || 0))).padStart(2, '0');

  useEffect(() => {
    if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    const centerIndex = (REPEATS * 10) / 2;
    const baseY = centerIndex * DIGIT_H;
    const totalTravel = SPINS * 10 * DIGIT_H;

    const columns = track.querySelectorAll('.slot-column');
    columns.forEach((col, index) => {
      const targetDigit = parseInt(digit[index], 10);
      const targetInstance = Math.floor(REPEATS / 2) * 10 + targetDigit;
      const finalY = -(targetInstance * DIGIT_H - baseY);

      // Downward scroll: start above center (negative), move down to finalY
      const startY = finalY - totalTravel;

      col.style.transition = 'none';
      col.style.willChange = 'transform';
      col.style.transform = `translateY(${startY}px)`;
      col.getBoundingClientRect();

      let start = null;
      // Each column starts at the same time but settles later (cascade left-to-right)
      const totalTime = duration + index * stagger;
      function raf(time) {
        if (!start) start = time;
        const p = Math.min((time - start) / totalTime, 1);
        // ease-out cubic: fast start, slow finish
        const ease = 1 - Math.pow(1 - p, 3);
        const y = startY + (finalY - startY) * ease;
        col.style.transform = `translateY(${y}px)`;
        if (p < 1) {
          const id = requestAnimationFrame(raf);
          rafs.current.push(id);
        }
      }
      const id = requestAnimationFrame(raf);
      rafs.current.push(id);
    });

    return () => {
      rafs.current.forEach(cancelAnimationFrame);
      rafs.current = [];
    };
  }, [digit, duration, stagger]);

  return (
    <div className="slot-machine inline-flex items-baseline gap-1">
      {digit.split('').map((d, i) => (
        <div key={i} className="slot-window relative overflow-hidden h-[44px] w-[48px] shrink-0 flex items-center justify-center rounded-lg border border-slate-200/60 bg-white shadow-sm">
          <div
            ref={i === 0 ? trackRef : undefined}
            className="slot-column flex flex-col will-change-transform"
          >
            {Array.from({ length: REPEATS }, (_, r) => (
              <div key={r} className="flex">
                {digits.map((n) => (
                  <div
                    key={n}
                    className="h-[44px] flex items-center justify-center text-[20px] font-extrabold tracking-tight text-slate-900"
                  >
                    {n}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
      {suffix && <span className="ml-0.5 text-[20px] font-bold text-slate-700">{suffix}</span>}
    </div>
  );
}
