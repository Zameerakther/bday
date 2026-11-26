import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './TamilWishSection.css';

const TAMIL_TEXT = `பிறந்தநாள் வாழ்த்துக்கள் டி என் செல்லமே! ❤️

உன்னை எந்த அளவுக்கு நேசிக்கிறேன்னு என்னால வார்த்தைகளால் சொல்லவே முடியாது.

என் வாழ்நாள் முழுக்க உன் சந்தோஷத்தைப் பார்த்துக்கிட்டே இருக்கணும், நீ ஆசைப்படுற எல்லாமே நடக்குறதைப் பார்க்கணும்.

ஒருவேளை என்றாவது நான் உன் கூட இல்லாமல் போனாலும், உன்னை எவ்வளவு நேசிச்சேன்னு மட்டும் மறந்துடாதே.

என் கடைசி மூச்சு வரைக்கும் உன்மேல இருக்கிற அன்பு குறையாது.

இந்த ஜென்மம் மட்டுமில்ல, எத்தனை ஜென்மம் எடுத்தாலும் உன்னை மட்டும்தான் இப்படியே நேசிப்பேன்.

நீ எப்பவும் சந்தோஷமா இருக்கணும் டி.

உன்னை ரொம்ப ரொம்ப லவ் பண்றேன். ❤️🥺♾️`;

export default function TamilWishSection() {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const indexRef = useRef(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    if (indexRef.current >= TAMIL_TEXT.length) return;
    const timer = setInterval(() => {
      indexRef.current += 1;
      setDisplayed(TAMIL_TEXT.slice(0, indexRef.current));
      if (indexRef.current >= TAMIL_TEXT.length) clearInterval(timer);
    }, 38);
    return () => clearInterval(timer);
  }, [started]);

  return (
    <section className="tamil-section" ref={sectionRef}>
      {/* Decorative top */}
      <div className="tamil-deco-top" aria-hidden>
        {['✦','❤️','✦','🌸','✦','❤️','✦'].map((s,i)=>(
          <span key={i} className="tamil-deco-sym">{s}</span>
        ))}
      </div>

      <div className="container">
        <motion.div
          className="tamil-card glass-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {/* Card header */}
          <div className="tamil-header">
            <motion.div
              className="tamil-seal"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              ❤️
            </motion.div>
            <div>
              <h2 className="tamil-heading">உனக்காக ஒரு செய்தி</h2>
              <p className="tamil-subheading">For Thaslin Rumana — with all my heart</p>
            </div>
            <motion.div
              className="tamil-seal"
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            >
              ❤️
            </motion.div>
          </div>

          {/* Tamil text */}
          <div className="tamil-text-wrap">
            <p className="tamil-text">
              {displayed}
              {displayed.length < TAMIL_TEXT.length && (
                <span className="tamil-cursor">|</span>
              )}
            </p>
          </div>

          {/* Footer */}
          <motion.div
            className="tamil-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: displayed.length >= TAMIL_TEXT.length ? 1 : 0 }}
            transition={{ duration: 1 }}
          >
            <div className="tamil-footer-line" />
            <p className="tamil-sign">— உன் Zameer ❤️</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating rose petals */}
      <div className="tamil-petals" aria-hidden>
        {Array.from({length:12}).map((_,i)=>(
          <motion.span
            key={i}
            className="petal"
            style={{ left:`${Math.random()*100}%`, animationDelay:`${Math.random()*5}s`, animationDuration:`${6+Math.random()*6}s` }}
            animate={{ y: [0, -30, 0], rotate: [0, 180, 360], x: [0, 20, -20, 0] }}
            transition={{ duration: 6+i, repeat: Infinity, ease: 'easeInOut', delay: i*0.5 }}
          >
            🌸
          </motion.span>
        ))}
      </div>
    </section>
  );
}
