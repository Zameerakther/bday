import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './InteractiveHearts.css';

const MESSAGES = [
  { emoji: '❤️', text: 'You are my entire world, Thaslin. Every morning I wake up grateful you exist.' },
  { emoji: '🌸', text: 'Your smile is the most beautiful thing I have ever seen. Never stop smiling.' },
  { emoji: '✨', text: 'In this life and every life after — it will always be you.' },
  { emoji: '💕', text: 'You make every ordinary day feel like a fairy tale.' },
  { emoji: '🌺', text: 'My love for you has no beginning and no end. It is infinite. ∞' },
  { emoji: '💫', text: 'You are not just my love, you are my home, my peace, my everything.' },
  { emoji: '💖', text: 'Happy Birthday, my darling. Today the whole universe celebrates you.' },
  { emoji: '🎁', text: 'Every year with you is a gift. Thank you for being mine.' },
];

const POSITIONS = [
  { x: '8%', y: '10%' }, { x: '25%', y: '5%' }, { x: '50%', y: '8%' },
  { x: '72%', y: '5%' }, { x: '88%', y: '12%' }, { x: '15%', y: '55%' },
  { x: '80%', y: '50%' }, { x: '45%', y: '60%' },
];

export default function InteractiveHearts() {
  const [opened, setOpened] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);

  const handleHeart = (i: number) => {
    if (!opened.includes(i)) setOpened(prev => [...prev, i]);
    setActive(i);
  };

  return (
    <div className="hearts-grid">
      <p className="hearts-hint">❤️ Click each heart to reveal a secret message...</p>
      <div className="hearts-field">
        {MESSAGES.map((msg, i) => (
          <motion.div
            key={i}
            className={`heart-btn ${opened.includes(i) ? 'opened' : ''}`}
            style={{ left: POSITIONS[i]?.x, top: POSITIONS[i]?.y }}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleHeart(i)}
            animate={opened.includes(i)
              ? { scale: [1, 1.4, 1], rotate: [0, -10, 10, 0] }
              : { y: [0, -8, 0] }
            }
            transition={opened.includes(i)
              ? { duration: 0.5, times: [0, 0.4, 1] }
              : { duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }
            }
            aria-label={`Heart ${i + 1}`}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && handleHeart(i)}
          >
            <span className="heart-icon">{msg.emoji}</span>
            {opened.includes(i) && (
              <motion.div
                className="heart-sparkle"
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.6 }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Message popup */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="heart-message-wrap"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
          >
            <div className="heart-message glass-card">
              <span className="msg-emoji">{MESSAGES[active].emoji}</span>
              <p className="msg-text">{MESSAGES[active].text}</p>
              <button className="msg-close" onClick={() => setActive(null)}>✕</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="hearts-progress">
        {opened.length} / {MESSAGES.length} secrets discovered ✨
      </p>
    </div>
  );
}
