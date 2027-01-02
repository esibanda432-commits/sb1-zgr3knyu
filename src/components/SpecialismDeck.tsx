import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import Photo from './Photo';
import NavLink from './NavLink';
import { specialisms } from '../data/specialisms';

// Same behaviour as the live "Who We Serve" deck: stacking cards on mobile, a grid on tablet and desktop.
export default function SpecialismDeck({ navigate }: { navigate: (p: string) => void }) {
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
      {specialisms.map((item, i) => (
        <article key={item.slug} ref={el => { refs.current[i] = el; }} className="deck-card group" style={{ ['--i' as string]: i }}>
          <Photo srcs={item.images} alt={item.alt} className="serve-photo absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/25" />
          <div className="relative flex h-full flex-col justify-end p-7 text-white md:p-6">
            <span className="mb-4 h-[3px] w-10 rounded transition-all duration-300 md:group-hover:w-16" style={{ background: item.color }} />
            <h3 className="display text-3xl font-bold md:text-xl md:font-semibold md:tracking-normal [text-shadow:0_2px_12px_rgba(0,0,0,.6)]">{item.title}</h3>
            <p className="mt-3 max-w-xl text-base leading-7 text-white/90 md:mt-2 md:text-sm md:leading-6 md:text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,.6)]">{item.blurb}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <NavLink href={`/jobs?specialism=${item.slug}`} navigate={navigate} className="spec-tab spec-tab-solid" style={{ background: item.color }}>
                See jobs <ArrowRight size={13} />
              </NavLink>
              <NavLink href={`/specialisms/${item.slug}`} navigate={navigate} className="spec-tab">Specialism details</NavLink>
            </div>
          </div>
          <div className="deck-dim" />
        </article>
      ))}
    </div>
  );
}
