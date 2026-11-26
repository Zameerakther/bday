import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './WelcomeScreen.css';

interface Props { onEnter: () => void; }

export default function WelcomeScreen({ onEnter }: Props) {
  const [giftOpen, setGiftOpen] = useState(false);
  const [showBtn, setShowBtn] = useState(false);
  const [hearts, setHearts] = useState<{id:number; x:number; y:number}[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const t = setTimeout(() => setShowBtn(true), 2500);
    return () => clearTimeout(t);
  }, []);

  const spawnHearts = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const newHearts = Array.from({length: 8}, (_, i) => ({
      id: nextId.current++,
      x: e.clientX - rect.left + (Math.random()-0.5)*100,
      y: e.clientY - rect.top + (Math.random()-0.5)*100,
    }));
    setHearts(h => [...h, ...newHearts]);
    setTimeout(() => setHearts(h => h.filter(hh => !newHearts.find(n => n.id===hh.id))), 2000);
  };

  const handleGiftClick = (e: React.MouseEvent) => {
    spawnHearts(e);
    openGift();
  };

  const openGift = () => {
    if (!giftOpen) {
      setGiftOpen(true);
      setTimeout(() => { onEnter(); }, 2200);
    }
  };

  return (
    <motion.div
      className="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1.2 }}
    >
      {/* Star background */}
      <div className="star-bg" aria-hidden="true">
        {Array.from({length: 60}).map((_, i) => (
          <span key={i} className="star" style={{
            left: `${Math.random()*100}%`,
            top: `${Math.random()*100}%`,
            width: `${1+Math.random()*3}px`,
            height: `${1+Math.random()*3}px`,
            animationDelay: `${Math.random()*5}s`,
            animationDuration: `${2+Math.random()*3}s`,
          }} />
        ))}
      </div>

      <div className="welcome-content">
        {/* Title */}
        <motion.div
          className="welcome-title-wrap"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
        >
          <p className="welcome-sub">✦ A Very Special Surprise ✦</p>
          <h1 className="welcome-title glow-pink">
            A Special Day for<br />
            <span className="name-highlight">Someone Special</span>
          </h1>
          <p className="welcome-heart-line">❤️</p>
        </motion.div>

        {/* 3D Gift Box */}
        <motion.div
          className="gift-wrap"
          initial={{ opacity: 0, scale: 0.5, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, type: 'spring', bounce: 0.4 }}
          onClick={handleGiftClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Click to open the gift"
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && openGift()}
        >
          <div className={`gift-box ${giftOpen ? 'gift-open' : ''}`}>
            <div className="gift-lid">
              <div className="gift-ribbon-h" />
              <div className="gift-ribbon-v" />
              <div className="gift-bow">
                <div className="bow-left" />
                <div className="bow-right" />
              </div>
            </div>
            <div className="gift-body">
              <div className="gift-ribbon-h body-ribbon" />
              <div className="gift-ribbon-v body-ribbon" />
            </div>
            <AnimatePresence>
              {giftOpen && (
                <motion.div
                  className="gift-burst"
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  {['❤️','✨','🌸','💫','🌺','⭐','💕','🎊'].map((s,i)=>{
                    const angle = (i / 8) * Math.PI * 2;
                    const dist = 120;
                    return (
                      <motion.span
                        key={i}
                        style={{ position: 'absolute', fontSize: '1.5rem' }}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                        animate={{
                          x: Math.cos(angle) * dist,
                          y: Math.sin(angle) * dist,
                          opacity: 0,
                          scale: 1.5,
                        }}
                        transition={{ duration: 0.8, delay: i * 0.05 }}
                      >{s}</motion.span>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Click prompt */}
          <AnimatePresence>
            {!giftOpen && showBtn && (
              <motion.p
                className="gift-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0,1,0.6,1] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ✨ Click to Open ✨
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Floating hearts from click */}
        {hearts.map(h => (
          <motion.span
            key={h.id}
            className="click-heart"
            style={{ left: h.x, top: h.y }}
            initial={{ opacity: 1, y: 0, scale: 0.5 }}
            animate={{ opacity: 0, y: -120, scale: 1.5 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          >
            ❤️
          </motion.span>
        ))}
      </div>

      {/* Bottom floating hearts */}
      <div className="welcome-hearts" aria-hidden="true">
        {Array.from({length: 12}).map((_, i) => (
          <motion.span
            key={i}
            className="welcome-float-heart"
            style={{ left: `${(i/12)*100}%` }}
            animate={{ y: [0, -50, 0], rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
            transition={{
              duration: 3 + i*0.3,
              repeat: Infinity,
              delay: i*0.4,
              ease: 'easeInOut',
            }}
          >
            {['❤️','💕','🌸','✨','💖'][i%5]}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
