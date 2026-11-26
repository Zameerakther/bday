import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './FinalScreen.css';

const FIREWORK_COLORS = [
  '#FFB6C1', '#C9A8E8', '#FFD700', '#E8B4B8', '#B0E0E6',
  '#FF69B4', '#9B72CF', '#FFA500', '#98FB98', '#fff',
];


const FINAL_TAMIL = 'உன்னை ரொம்ப ரொம்ப லவ் பண்றேன். ❤️🥺♾️';

export default function FinalScreen() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tamilText, setTamilText] = useState('');
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Intersection observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Typewriter for tamil
  useEffect(() => {
    if (!inView) return;
    let idx = 0;
    const timer = setInterval(() => {
      idx++;
      setTamilText(FINAL_TAMIL.slice(0, idx));
      if (idx >= FINAL_TAMIL.length) clearInterval(timer);
    }, 60);
    return () => clearInterval(timer);
  }, [inView]);

  // Canvas fireworks
  useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number; y: number;
      vx: number; vy: number;
      alpha: number; color: string;
      radius: number;
    }

    const particles: Particle[] = [];
    let frameId: number;

    const spawnFirework = () => {
      const x = 0.1 + Math.random() * 0.8;
      const y = 0.1 + Math.random() * 0.5;
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const count = 60 + Math.floor(Math.random() * 40);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const speed = 1.5 + Math.random() * 3;
        particles.push({
          x: canvas.width * x,
          y: canvas.height * y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1,
          alpha: 1,
          color,
          radius: 1.5 + Math.random() * 2,
        });
      }
    };

    // Initial burst
    for (let i = 0; i < 5; i++) setTimeout(spawnFirework, i * 300);
    const interval = setInterval(spawnFirework, 1200);

    const render = () => {
      ctx.fillStyle = 'rgba(13,5,32,0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity
        p.alpha -= 0.015;
        p.vx *= 0.99;

        if (p.alpha <= 0) { particles.splice(i, 1); continue; }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(frameId);
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, [inView]);

  return (
    <section className="final-screen" ref={sectionRef}>
      <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden />

      {/* Confetti rain */}
      <div className="final-confetti" aria-hidden>
        {Array.from({ length: 50 }).map((_, i) => (
          <span key={i} className="fc-piece" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
            background: FIREWORK_COLORS[i % FIREWORK_COLORS.length],
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }} />
        ))}
      </div>

      {/* Floating hearts */}
      <div className="final-hearts" aria-hidden>
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.span
            key={i}
            className="final-heart"
            style={{ left: `${(i / 15) * 100}%`, animationDelay: `${i * 0.4}s` }}
            animate={{ y: [0, -40, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 2 + i * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
          >
            {['❤️','💕','🌸','💖','✨'][i % 5]}
          </motion.span>
        ))}
      </div>

      <div className="final-content">
        {/* Grand title */}
        <motion.div
          className="final-title-wrap"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, type: 'spring', bounce: 0.3 }}
        >
          <motion.p
            className="final-label"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✦ ✦ ✦
          </motion.p>
          <h2 className="final-title">
            Happy Birthday
          </h2>
          <h1 className="final-name">
            Thaslin Rumana
          </h1>
          <motion.p
            className="final-label"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            ✦ ✦ ✦
          </motion.p>
        </motion.div>

        {/* Final Tamil wish */}
        <motion.div
          className="final-tamil-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="final-tamil">
            {tamilText}
            {tamilText.length < FINAL_TAMIL.length && inView && (
              <span className="final-cursor">|</span>
            )}
          </p>
        </motion.div>

        {/* Signature */}
        <motion.div
          className="final-signature-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="final-divider" />
          <motion.p
            className="final-signature"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            With Love, Your Zameer ❤️
          </motion.p>
          <div className="final-divider" />
          <motion.p
            className="final-infinity"
            animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.1, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            ♾️
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
