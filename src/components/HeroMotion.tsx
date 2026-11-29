// Hero backdrop: the looping video only (muted), under a neutral dark overlay.
export default function HeroMotion() {
  return (
    <div className="hero-motion" aria-hidden="true">
      <video className="hero-video" autoPlay muted loop playsInline preload="auto" onCanPlay={e => (e.currentTarget.style.opacity = '1')}>
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-veil" />
    </div>
  );
}
