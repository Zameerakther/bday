import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './MusicPlayer.css';

interface Props { autoStart: boolean; }

export default function MusicPlayer({ autoStart }: Props) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [expanded, setExpanded] = useState(false);
  const [hasMusic, setHasMusic] = useState(false);
  const [vinylAngle, setVinylAngle] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  // Try to load music from /media/ folder
  const MUSIC_PATHS = [
    '/media/music.mp3', '/media/music.m4a', '/media/music.wav',
    '/media/song.mp3', '/media/song.m4a', '/media/background.mp3',
    '/media/birthday.mp3',
  ];

  useEffect(() => {
    // Try each path
    const tryLoad = async () => {
      for (const path of MUSIC_PATHS) {
        try {
          const res = await fetch(path, { method: 'HEAD' });
          if (res.ok) {
            const audio = new Audio(path);
            audio.loop = true;
            audio.volume = volume;
            audioRef.current = audio;
            setHasMusic(true);
            break;
          }
        } catch {}
      }
    };
    tryLoad();
    return () => {
      audioRef.current?.pause();
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // Animate vinyl
  useEffect(() => {
    if (playing) {
      const spin = (time: number) => {
        const delta = lastTimeRef.current ? time - lastTimeRef.current : 0;
        lastTimeRef.current = time;
        setVinylAngle(a => a + delta * 0.06);
        rafRef.current = requestAnimationFrame(spin);
      };
      rafRef.current = requestAnimationFrame(spin);
    } else {
      cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = 0;
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  if (!hasMusic) {
    return (
      <motion.div
        className="music-player no-music"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <span className="music-icon">🎵</span>
        <div className="music-no-file">
          <p>Add music to</p>
          <code>public/media/music.mp3</code>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`music-player ${expanded ? 'expanded' : ''} ${playing ? 'playing' : ''}`}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
    >
      {/* Vinyl record */}
      <div
        className="vinyl-wrap"
        onClick={() => setExpanded(e => !e)}
        title="Music player"
      >
        <div
          className="vinyl"
          style={{ transform: `rotate(${vinylAngle}deg)` }}
        >
          <div className="vinyl-label">
            <span>🎵</span>
          </div>
          <div className="vinyl-grooves" />
        </div>
        {playing && (
          <motion.div
            className="vinyl-glow"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>

      {/* Controls panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="music-controls"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              id="music-play-btn"
              className="play-btn"
              onClick={togglePlay}
              aria-label={playing ? 'Pause music' : 'Play music'}
            >
              {playing ? '⏸' : '▶️'}
            </button>

            <div className="volume-wrap">
              <span className="vol-icon">🔈</span>
              <input
                id="music-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={e => setVolume(Number(e.target.value))}
                className="volume-slider"
                aria-label="Volume"
              />
              <span className="vol-icon">🔊</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
