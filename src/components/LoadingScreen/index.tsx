import { motion } from 'framer-motion';
import './LoadingScreen.css';

interface Props { onComplete: () => void; }

export default function LoadingScreen({ onComplete }: Props) {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      <div className="loading-content">
        <motion.div
          className="loading-icon"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          🎁
        </motion.div>
        <motion.h1
          className="loading-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Loading Your Surprise...
        </motion.h1>
        <div className="loading-bar-wrap">
          <motion.div
            className="loading-bar"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.8, ease: 'easeInOut' }}
            onAnimationComplete={onComplete}
          />
        </div>
        <motion.p
          className="loading-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5 }}
        >
          Preparing something magical ✨
        </motion.p>
      </div>
      <div className="loading-particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            className="load-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${0.5 + Math.random() * 1}rem`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            {['❤️','🌸','✨','💫','🌺','⭐'][Math.floor(Math.random()*6)]}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
