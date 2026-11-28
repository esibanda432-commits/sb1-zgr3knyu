import { useEffect, useRef } from 'react';
import Photo from './Photo';
import { whoWeServe } from '../data/serve';

// Cards stick as you scroll and the next one slides over the top, like a deck of cards.
export default function ServeDeck() {
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = refs.current;
      cards.forEach((el, i) => {
        const next = cards[i + 1];
        if (!el || !next) return;
        const h = el.offsetHeight;
        const stick = parseFloat(getComputedStyle(el).top);
        const nextTop = next.getBoundingClientRect().top;
        // 0 when the next card is a full card-height below, 1 when it has fully covered this one.
        const p = Math.min(1, Math.max(0, 1 - (nextTop - stick) / (h + 28)));
        el.style.setProperty('--s', String(1 - 0.05 * p));
        el.style.setProperty('--d', String(0.55 * p));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="deck">
      {whoWeServe.map((item, i) => (
        <article key={item.title} ref={el => { refs.current[i] = el; }} className="deck-card group" style={{ ['--i' as string]: i }}>
          <Photo src={item.image} alt={item.alt} className="serve-photo absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-7 text-white sm:p-10">
            <span className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-white/70">
              <span className="h-px w-8 bg-white/50" />{String(i + 1).padStart(2, '0')} / {String(whoWeServe.length).padStart(2, '0')}
            </span>
            <h3 className="display text-3xl font-bold sm:text-5xl">{item.title}</h3>
            <p className="mt-3 max-w-xl text-base leading-7 text-white/80">{item.blurb}</p>
          </div>
          <div className="deck-dim" />
        </article>
      ))}
    </div>
  );
}
