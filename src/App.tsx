import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';
import LoadingScreen from './components/LoadingScreen';
import WelcomeScreen from './components/WelcomeScreen';
import BirthdayScene from './components/BirthdayScene';
import TamilWishSection from './components/TamilWishSection';
import MemoriesGallery from './components/MemoriesGallery';
import InteractiveHearts from './components/InteractiveHearts';
import SurpriseEnvelope from './components/SurpriseEnvelope';
import MusicPlayer from './components/MusicPlayer';
import FinalScreen from './components/FinalScreen';
import FloatingParticles from './components/FloatingParticles';

type Screen = 'loading' | 'welcome' | 'main';

export default function App() {
  const [screen, setScreen] = useState<Screen>('loading');
  const [musicStarted, setMusicStarted] = useState(false);

  useEffect(() => {
    document.title = '🎂 Happy Birthday Thaslin Rumana ❤️';
  }, []);

  return (
    <div className="app-root">
      <AnimatePresence mode="wait">
        {screen === 'loading' && (
          <LoadingScreen key="loading" onComplete={() => setScreen('welcome')} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {screen === 'welcome' && (
          <WelcomeScreen
            key="welcome"
            onEnter={() => {
              setScreen('main');
              setMusicStarted(true);
            }}
          />
        )}
      </AnimatePresence>

      {screen === 'main' && (
        <motion.div
          key="main"
          className="main-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <FloatingParticles />
          <MusicPlayer autoStart={musicStarted} />

          <BirthdayScene />
          <div className="sparkle-divider" />
          <TamilWishSection />
          <div className="sparkle-divider" />
          <MemoriesGallery />
          <div className="sparkle-divider" />

          <section className="interactions-section">
            <div className="container">
              <motion.h2
                className="section-heading"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                Little Surprises for You 🎁
              </motion.h2>
              <InteractiveHearts />
              <SurpriseEnvelope />
            </div>
          </section>

          <div className="sparkle-divider" />
          <FinalScreen />
        </motion.div>
      )}
    </div>
  );
}
