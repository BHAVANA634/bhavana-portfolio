'use client';
import { useEffect, useRef } from 'react';

// 3D-inspired floating analytics visual. Purely decorative, no real data.
export default function HeroScene() {
  const scene = useRef(null);
  const stack = useRef(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const host = scene.current?.closest('section');
    const st = stack.current;
    if (!host || !st) return;
    const move = (e) => {
      const r = scene.current.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      st.style.setProperty('--rx', `${56 - y * 14}deg`);
      st.style.setProperty('--rz', `${-28 + x * 16}deg`);
    };
    const reset = () => {
      st.style.removeProperty('--rx');
      st.style.removeProperty('--rz');
    };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', reset);
    return () => {
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', reset);
    };
  }, []);

  const bars = [45, 70, 55, 90, 62, 80];
  return (
    <div ref={scene} className="scene h-[360px] min-[861px]:h-[440px]" aria-hidden="true">
      <div ref={stack} className="stack">
        <div className="layer l0" />
        <div className="layer l1">
          {bars.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="layer l2">
          <svg viewBox="0 0 400 300" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lg" x1="0" x2="1">
                <stop offset="0" stopColor="#8B5CF6" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
            <path d="M20 230 C80 200 110 120 170 150 S270 60 320 90 S370 60 385 40" fill="none" stroke="url(#lg)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <span className="chip3d c1">Clean</span>
        <span className="chip3d c2">Model</span>
        <span className="chip3d c3">Visualize</span>
      </div>
    </div>
  );
}
