import { useEffect, useRef } from 'react';
import './FloatingParticles.css';

const SYMBOLS = ['❤️', '🌸', '✨', '💫', '🌺', '⭐', '💕', '🌷', '✦', '💖'];

export default function FloatingParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const particles: HTMLSpanElement[] = [];

    function spawn() {
      if (!container) return;
      const p = document.createElement('span');
      p.className = 'fp-particle';
      p.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      const size = 0.6 + Math.random() * 1.2;
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        font-size: ${size}rem;
        animation-duration: ${6 + Math.random() * 8}s;
        animation-delay: ${Math.random() * 2}s;
        opacity: ${0.15 + Math.random() * 0.4};
      `;
      container.appendChild(p);
      particles.push(p);
      setTimeout(() => {
        p.remove();
        const idx = particles.indexOf(p);
        if (idx > -1) particles.splice(idx, 1);
      }, 15000);
    }

    // Spawn initial batch
    for (let i = 0; i < 15; i++) setTimeout(spawn, i * 400);
    const interval = setInterval(spawn, 1200);
    return () => {
      clearInterval(interval);
      particles.forEach(p => p.remove());
    };
  }, []);

  return <div ref={containerRef} className="floating-particles" aria-hidden="true" />;
}
