import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './SurpriseEnvelope.css';

export default function SurpriseEnvelope() {
  const [opened, setOpened] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(() => setCardVisible(true), 800);
  };

  return (
    <div className="envelope-section">
      <motion.h3
        className="envelope-title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        A Letter Just for You 📩
      </motion.h3>

      <div className="envelope-wrap">
        <motion.div
          className={`envelope ${opened ? 'envelope-open' : ''}`}
          onClick={handleOpen}
          whileHover={!opened ? { scale: 1.03 } : {}}
          whileTap={!opened ? { scale: 0.97 } : {}}
          aria-label="Click to open the envelope"
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && handleOpen()}
        >
          {/* Envelope body */}
          <div className="env-body">
            <div className="env-left-flap" />
            <div className="env-right-flap" />
            <div className="env-bottom-flap" />

            {/* Top flap */}
            <div className={`env-top-flap ${opened ? 'flap-open' : ''}`}>
              <div className="env-flap-inner" />
            </div>

            {/* Wax seal */}
            <AnimatePresence>
              {!opened && (
                <motion.div
                  className="wax-seal"
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="seal-letter">Z</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!opened && (
            <p className="env-hint">✨ Click to open ✨</p>
          )}
        </motion.div>

        {/* Birthday card sliding out */}
        <AnimatePresence>
          {cardVisible && (
            <motion.div
              className="birthday-card glass-card"
              initial={{ y: 60, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring', bounce: 0.3, delay: 0.2 }}
            >
              <div className="card-deco-top">
                {['🌸','✨','❤️','✨','🌸'].map((s,i)=>(
                  <span key={i}>{s}</span>
                ))}
              </div>

              <h3 className="card-heading">Happy Birthday</h3>
              <h2 className="card-name">Thaslin Rumana</h2>

              <div className="card-divider" />

              <p className="card-message">
                On this beautiful day, I want you to know that you are<br/>
                the most precious person in my universe.
                May every dream you hold in your heart come true.
                May every day bring you joy, every night bring you peace,
                and may my love always surround you like the warmth of the sun.
              </p>

              <div className="card-divider" />

              <p className="card-sign">With all my love,<br/><span>Zameer ❤️</span></p>

              <div className="card-deco-bottom">
                {['🌺','💫','💕','💫','🌺'].map((s,i)=>(
                  <motion.span
                    key={i}
                    animate={{ y:[0,-5,0], rotate:[0,10,-10,0] }}
                    transition={{ duration:2, repeat:Infinity, delay:i*0.3 }}
                  >{s}</motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
