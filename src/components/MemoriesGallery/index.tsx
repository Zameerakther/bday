import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './MemoriesGallery.css';

type MediaType = 'photo' | 'video' | 'placeholder';

interface DisplayItem {
  type: MediaType;
  src: string;
  name: string;
}

// Known file names to try loading from /media/
const CANDIDATE_PHOTOS = [
  'photo1.jpg','photo2.jpg','photo3.jpg','photo4.jpg','photo5.jpg','photo6.jpg',
  'photo1.jpeg','photo2.jpeg','photo3.jpeg',
  'photo1.png','photo2.png','photo3.png',
  'img1.jpg','img2.jpg','img3.jpg',
  '1.jpg','2.jpg','3.jpg','4.jpg','5.jpg','6.jpg',
  'memory1.jpg','memory2.jpg','memory3.jpg',
  '619847676_17853420756613517_6240823667928772896_n.jpg', // existing file in cake dir
];
const CANDIDATE_VIDEOS = [
  'video1.mp4','video2.mp4','video.mp4','clip1.mp4','clip2.mp4',
  'video1.webm','video2.webm',
];

function PlaceholderPhoto({ index }: { index: number }) {
  const gradients = [
    'linear-gradient(135deg, #FFB6C1, #C9A8E8)',
    'linear-gradient(135deg, #C9A8E8, #2D1B69)',
    'linear-gradient(135deg, #FFD700, #B76E79)',
    'linear-gradient(135deg, #E8B4B8, #9B72CF)',
    'linear-gradient(135deg, #2D1B69, #FFB6C1)',
    'linear-gradient(135deg, #9B72CF, #FFD700)',
  ];
  const emojis = ['🌸', '❤️', '✨', '🌺', '💫', '💕'];
  return (
    <div className="ph-photo" style={{ background: gradients[index % gradients.length] }}>
      <span className="ph-emoji">{emojis[index % emojis.length]}</span>
      <p className="ph-text">Your Memory Here</p>
      <p className="ph-sub">Drop photos/videos in<br />public/media/</p>
    </div>
  );
}

const PLACEHOLDER_COUNT = 6;

export default function MemoriesGallery() {
  const [items, setItems] = useState<DisplayItem[]>([]);
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState<{ src: string; type: 'photo' | 'video' } | null>(null);

  // Try to discover media files
  useEffect(() => {
    const found: DisplayItem[] = [];
    let pending = CANDIDATE_PHOTOS.length + CANDIDATE_VIDEOS.length;
    const done = () => {
      pending--;
      if (pending === 0) setItems(found.length > 0 ? found : []);
    };
    CANDIDATE_PHOTOS.forEach(name => {
      const img = new Image();
      img.onload = () => { found.push({ type: 'photo', src: `/media/${name}`, name }); done(); };
      img.onerror = done;
      img.src = `/media/${name}`;
    });
    CANDIDATE_VIDEOS.forEach(name => {
      fetch(`/media/${name}`, { method: 'HEAD' })
        .then(r => { if (r.ok) found.push({ type: 'video', src: `/media/${name}`, name }); done(); })
        .catch(done);
    });
  }, []);

  const displayItems: DisplayItem[] = items.length > 0
    ? items
    : Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => ({
        type: 'placeholder' as MediaType,
        src: '',
        name: `placeholder-${i}`,
      }));

  const totalSlides = displayItems.length;

  const prev = () => setSlide(s => (s - 1 + totalSlides) % totalSlides);
  const next = () => setSlide(s => (s + 1) % totalSlides);

  return (
    <section className="memories-section">
      <div className="container">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Our Precious Memories 📸
        </motion.h2>

        {items.length === 0 && (
          <p className="memories-hint">
            Drop your photos &amp; videos in <code>public/media/</code> to fill this gallery ✨
          </p>
        )}

        {/* 3D Carousel */}
        <div className="carousel-wrap">
          <button className="carousel-btn prev" onClick={prev} aria-label="Previous">‹</button>

          <div className="carousel-track">
            {displayItems.map((item, i) => {
              const offset = i - slide;
              const isActive = offset === 0;
              const isAdjacent = Math.abs(offset) === 1;
              return (
                <motion.div
                  key={item.name}
                  className={`memory-frame ${isActive ? 'active' : ''}`}
                  animate={{
                    x: `${offset * 280}px`,
                    scale: isActive ? 1 : isAdjacent ? 0.8 : 0.6,
                    opacity: isActive ? 1 : isAdjacent ? 0.6 : 0.3,
                    zIndex: isActive ? 10 : isAdjacent ? 5 : 1,
                    rotateY: offset * -15,
                  }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  onClick={() => {
                    if (!isActive) { setSlide(i); return; }
                    if (item.type !== 'placeholder' && item.src) {
                      setLightbox({ src: item.src, type: item.type });
                    }
                  }}
                >
                  <div className="frame-border">
                    <div className="frame-corner tl" />
                    <div className="frame-corner tr" />
                    <div className="frame-corner bl" />
                    <div className="frame-corner br" />
                    <div className="frame-content">
                      {item.type === 'placeholder' ? (
                        <PlaceholderPhoto index={i} />
                      ) : item.type === 'video' ? (
                        <video
                          src={item.src}
                          className="frame-media"
                          muted
                          loop
                          autoPlay={isActive}
                          playsInline
                        />
                      ) : (
                        <img
                          src={item.src}
                          className="frame-media"
                          alt={`Memory ${i + 1}`}
                          loading="lazy"
                        />
                      )}
                      {isActive && item.type === 'video' && (
                        <div className="video-badge">🎬 Video</div>
                      )}
                      {isActive && item.type !== 'placeholder' && (
                        <div className="frame-open-hint">Click to view full screen</div>
                      )}
                    </div>
                  </div>
                  {isActive && (
                    <motion.div
                      className="frame-glow"
                      animate={{ opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          <button className="carousel-btn next" onClick={next} aria-label="Next">›</button>
        </div>

        {/* Dots */}
        <div className="carousel-dots">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              className={`dot ${i === slide ? 'active' : ''}`}
              onClick={() => setSlide(i)}
              aria-label={`Go to memory ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
            >
              {lightbox.type === 'video' ? (
                <video src={lightbox.src} controls autoPlay className="lightbox-media" />
              ) : (
                <img src={lightbox.src} className="lightbox-media" alt="Memory" />
              )}
              <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
