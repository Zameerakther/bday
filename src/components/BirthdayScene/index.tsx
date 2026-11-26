import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './BirthdayScene.css';

const BALLOON_COLORS = [
  ['#FFB6C1','#FF69B4'],
  ['#C9A8E8','#9B72CF'],
  ['#FFD700','#FFA500'],
  ['#E8B4B8','#B76E79'],
  ['#B0E0E6','#87CEEB'],
  ['#98FB98','#90EE90'],
];

export default function BirthdayScene() {
  const [candlesLit, setCandlesLit] = useState([true,true,true,true,true]);
  const [allBlown, setAllBlown] = useState(false);
  const [confettiArr, setConfettiArr] = useState<number[]>([]);

  const blowCandle = (idx: number) => {
    setCandlesLit(prev => {
      const next = [...prev];
      next[idx] = false;
      if (next.every(c => !c)) {
        setAllBlown(true);
        setConfettiArr(Array.from({length:60},(_,i)=>i));
      }
      return next;
    });
  };

  return (
    <section className="birthday-scene">
      {/* Stars background */}
      <div className="scene-stars" aria-hidden>
        {Array.from({length:40}).map((_,i)=>(
          <span key={i} className="scene-star" style={{
            left:`${Math.random()*100}%`,
            top:`${Math.random()*50}%`,
            animationDelay:`${Math.random()*5}s`,
            animationDuration:`${2+Math.random()*3}s`,
            width:`${1+Math.random()*3}px`,
            height:`${1+Math.random()*3}px`,
          }} />
        ))}
      </div>

      {/* Confetti */}
      <div className="confetti-layer" aria-hidden>
        {confettiArr.map(i=>(
          <span key={i} className="confetti-piece" style={{
            left:`${Math.random()*100}%`,
            animationDelay:`${Math.random()*3}s`,
            animationDuration:`${3+Math.random()*4}s`,
            background:`hsl(${Math.random()*360},80%,60%)`,
            width:`${6+Math.random()*8}px`,
            height:`${6+Math.random()*8}px`,
            borderRadius:Math.random()>0.5?'50%':'2px',
          }} />
        ))}
      </div>

      {/* Balloons */}
      <div className="balloons-layer" aria-hidden>
        {BALLOON_COLORS.map(([c1,c2],i)=>(
          <motion.div
            key={i}
            className="balloon-wrap"
            style={{
              left:`${5+i*15}%`,
              bottom:'100%',
            }}
            animate={{ y:[0,-15,0], rotate:[-3,3,-3] }}
            transition={{ duration:3+i*0.4, repeat:Infinity, ease:'easeInOut', delay:i*0.3 }}
          >
            <div className="balloon" style={{ background:`radial-gradient(circle at 35% 35%, ${c1}, ${c2})` }}>
              <div className="balloon-shine" />
            </div>
            <div className="balloon-string" />
          </motion.div>
        ))}
      </div>

      {/* Butterflies */}
      <div className="butterflies" aria-hidden>
        {[0,1,2].map(i=>(
          <motion.div
            key={i}
            className="butterfly"
            animate={{
              x:[0,80,-40,120,-20,60],
              y:[0,-60,20,-40,10,-30],
            }}
            transition={{ duration:8+i*2, repeat:Infinity, ease:'easeInOut', delay:i*2 }}
            style={{ left:`${10+i*25}%`, top:`${20+i*15}%` }}
          >
            <div className="b-wing b-wing-l" style={{ animationDelay:`${i*0.2}s` }} />
            <div className="b-wing b-wing-r" style={{ animationDelay:`${i*0.2}s` }} />
          </motion.div>
        ))}
      </div>

      {/* Roses */}
      <div className="roses-layer" aria-hidden>
        {[0,1,2,3,4].map(i=>(
          <motion.div
            key={i}
            className="rose-wrap"
            style={{ left:`${5+i*20}%`, bottom:'28%' }}
            initial={{ scale:0, opacity:0 }}
            whileInView={{ scale:1, opacity:1 }}
            viewport={{ once:true }}
            transition={{ delay:0.3+i*0.2, duration:0.8, type:'spring' }}
          >
            <div className="rose">
              <div className="rose-petal p1" />
              <div className="rose-petal p2" />
              <div className="rose-petal p3" />
              <div className="rose-petal p4" />
              <div className="rose-center" />
            </div>
            <div className="rose-stem" />
          </motion.div>
        ))}
      </div>

      {/* Birthday Girl Illustration */}
      <div className="birthday-girl-wrap">
        <motion.div
          className="birthday-girl"
          initial={{ opacity:0, y:40 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:1 }}
          animate={{ y:[0,-8,0] }}
        >
          <svg viewBox="0 0 200 320" className="girl-svg" xmlns="http://www.w3.org/2000/svg">
            {/* Dress */}
            <ellipse cx="100" cy="260" rx="70" ry="40" fill="#C9A8E8" opacity="0.6" />
            <path d="M60 180 Q40 260 30 300 L170 300 Q160 260 140 180 Q120 200 100 200 Q80 200 60 180Z" fill="url(#dressGrad)" />
            {/* Dress sparkles */}
            <circle cx="80" cy="220" r="3" fill="#FFD700" opacity="0.8" />
            <circle cx="120" cy="230" r="2" fill="#FFD700" opacity="0.8" />
            <circle cx="100" cy="250" r="2.5" fill="#FFD700" opacity="0.8" />
            {/* Body */}
            <ellipse cx="100" cy="160" rx="30" ry="35" fill="#F4D7C5" />
            {/* Arms */}
            <path d="M70 150 Q45 160 50 180" stroke="#F4D7C5" strokeWidth="14" fill="none" strokeLinecap="round" />
            <path d="M130 150 Q155 160 150 180" stroke="#F4D7C5" strokeWidth="14" fill="none" strokeLinecap="round" />
            {/* Head */}
            <circle cx="100" cy="100" r="38" fill="#F4D7C5" />
            {/* Hair */}
            <ellipse cx="100" cy="80" rx="40" ry="28" fill="#2D1B00" />
            <path d="M62 90 Q50 130 55 150" stroke="#2D1B00" strokeWidth="16" fill="none" strokeLinecap="round" />
            <path d="M138 90 Q150 130 145 150" stroke="#2D1B00" strokeWidth="16" fill="none" strokeLinecap="round" />
            {/* Face features */}
            <circle cx="88" cy="102" r="5" fill="#2D1B00" />
            <circle cx="112" cy="102" r="5" fill="#2D1B00" />
            <circle cx="89.5" cy="100.5" r="1.5" fill="#fff" />
            <circle cx="113.5" cy="100.5" r="1.5" fill="#fff" />
            {/* Blush */}
            <ellipse cx="80" cy="112" rx="10" ry="5" fill="#FFB6C1" opacity="0.5" />
            <ellipse cx="120" cy="112" rx="10" ry="5" fill="#FFB6C1" opacity="0.5" />
            {/* Smile */}
            <path d="M89 115 Q100 125 111 115" stroke="#B76E79" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Crown/tiara */}
            <path d="M66 76 L72 60 L82 72 L100 56 L118 72 L128 60 L134 76Z" fill="#FFD700" />
            <circle cx="100" cy="57" r="5" fill="#E8B4B8" />
            <circle cx="82" cy="71" r="3" fill="#C9A8E8" />
            <circle cx="118" cy="71" r="3" fill="#C9A8E8" />
            {/* Hair flowers */}
            <circle cx="138" cy="85" r="10" fill="#FFB6C1" opacity="0.8" />
            <circle cx="138" cy="85" r="5" fill="#FFD700" />

            <defs>
              <linearGradient id="dressGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E8D5FF" />
                <stop offset="50%" stopColor="#C9A8E8" />
                <stop offset="100%" stopColor="#9B72CF" />
              </linearGradient>
            </defs>
          </svg>
          <div className="girl-glow" />
        </motion.div>
      </div>

      {/* Birthday Cake */}
      <div className="cake-section">
        <motion.div
          className="cake-wrap"
          initial={{ opacity:0, scale:0.8 }}
          whileInView={{ opacity:1, scale:1 }}
          viewport={{ once:true }}
          transition={{ duration:0.8, type:'spring' }}
        >
          {/* Candles */}
          <div className="candles-row">
            {candlesLit.map((lit, i) => (
              <motion.div
                key={i}
                className="candle-wrap"
                onClick={() => blowCandle(i)}
                whileHover={{ scale: 1.1 }}
                title="Click to blow out!"
              >
                <AnimatePresence>
                  {lit && (
                    <motion.div
                      className="flame"
                      initial={{ scale:0 }}
                      animate={{ scale:1 }}
                      exit={{ scale:0, opacity:0 }}
                    >
                      <div className="flame-inner" />
                      <div className="flame-glow" />
                      {/* Smoke on exit */}
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className={`candle-body c${i}`} />
              </motion.div>
            ))}
          </div>

          {/* Cake tiers */}
          <div className="cake">
            <div className="cake-tier cake-top">
              <div className="cake-deco">Happy Birthday!</div>
            </div>
            <div className="cake-tier cake-mid">
              <div className="cake-dots">
                {Array.from({length:8}).map((_,i)=>(
                  <span key={i} className="cake-dot" style={{ background:['#FFB6C1','#C9A8E8','#FFD700','#E8B4B8'][i%4] }} />
                ))}
              </div>
            </div>
            <div className="cake-tier cake-bot">
              <div className="cake-dots">
                {Array.from({length:12}).map((_,i)=>(
                  <span key={i} className="cake-dot" style={{ background:['#FFB6C1','#C9A8E8','#FFD700','#E8B4B8'][i%4] }} />
                ))}
              </div>
            </div>
            <div className="cake-plate" />
          </div>

          <AnimatePresence>
            {allBlown && (
              <motion.div
                className="cake-wish"
                initial={{ opacity:0, y:20 }}
                animate={{ opacity:1, y:0 }}
                transition={{ duration:0.6 }}
              >
                🎊 Make a Wish! 🎊
              </motion.div>
            )}
          </AnimatePresence>

          {!allBlown && (
            <p className="candle-hint">✨ Click the candles to blow them out! ✨</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
