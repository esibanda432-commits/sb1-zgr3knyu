import { useState } from 'react';
import { heroPhotos } from '../data/serve';

// Looping corporate backdrop: slow crossfading office scenes with a gentle drift.
// Drop a file at /public/hero.mp4 to play real video instead (it hides itself if missing).
export default function HeroMotion() {
  const [videoOk, setVideoOk] = useState(true);
  return (
    <div className="hero-motion" aria-hidden="true">
      {heroPhotos.map((src, i) => (
        <div key={src} className="hero-slide" style={{ backgroundImage: `url(${src})`, animationDelay: `${i * 7}s` }} />
      ))}
      {videoOk && (
        <video className="hero-video" autoPlay muted loop playsInline preload="auto" onError={() => setVideoOk(false)} onCanPlay={e => (e.currentTarget.style.opacity = '1')}>
          <source src="/hero.mp4" type="video/mp4" onError={() => setVideoOk(false)} />
        </video>
      )}
      <div className="hero-veil" />
    </div>
  );
}
