import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Briefcase, Heart, MapPin, Coins, LayoutGrid, Check } from 'lucide-react';
import NavLink from './NavLink';
import { jobs } from '../data/jobs';
import { colorOf, labelOf, specialisms } from '../data/specialisms';

// Swipeable vacancy cards (native scroll-snap) with an "all specialisms" filter and arrow buttons.
export default function VacancyCarousel({ navigate }: { navigate: (p: string) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState('all');
  const [menu, setMenu] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const shown = jobs.filter(j => filter === 'all' || j.specialism === filter);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el || !el.children[0]) return;
    const w = (el.children[0] as HTMLElement).offsetWidth + 20;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="relative inline-block">
        <button className="vac-filter" onClick={() => setMenu(!menu)} aria-expanded={menu}>
          <LayoutGrid size={20} />
          <span>{filter === 'all' ? 'Show all specialisms' : labelOf(filter)}</span>
          <ChevronDown size={20} className={menu ? 'rotate-180' : ''} />
        </button>
        {menu && (
          <ul className="vac-menu" role="listbox">
            {[{ slug: 'all', title: 'Show all specialisms', color: '#111317' }, ...specialisms].map(s => (
              <li key={s.slug}>
                <button onClick={() => { setFilter(s.slug); setMenu(false); track.current?.scrollTo({ left: 0 }); }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="flex-1 text-left">{s.title}</span>
                  {filter === s.slug && <Check size={16} />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div ref={track} className="vac-track mt-7" tabIndex={0} aria-label="Latest vacancies, swipe to see more">
        {shown.map(job => {
          const c = colorOf(job.specialism);
          const isSaved = saved.includes(job.id);
          return (
            <article key={job.id} className="vac-card" style={{ ['--c' as string]: c }}>
              <p className="flex items-center gap-3 text-[17px] text-[#2a2d33]">
                <span className="vac-icon"><i /><i /></span>{labelOf(job.specialism)}
              </p>
              <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#2a2d33]" style={{ fontFamily: "'DM Sans', sans-serif" }}>{job.title}</h3>
              <ul className="vac-meta">
                <li><MapPin size={20} fill="#2a2d33" /> {job.location}</li>
                <li><Coins size={20} /> {job.pay}</li><li><Briefcase size={20} /> {job.type}</li>
              </ul>
              <div className="mt-6 flex items-center justify-between">
                <NavLink href={`/jobs/${job.id}`} navigate={navigate} className="vac-btn">Job details</NavLink>
                <button onClick={() => setSaved(s => (isSaved ? s.filter(x => x !== job.id) : [...s, job.id]))} aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'} aria-pressed={isSaved}>
                  <Heart size={26} fill={isSaved ? '#2a2d33' : 'none'} color="#2a2d33" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {!shown.length && <p className="muted mt-6">No example roles for this specialism yet.</p>}

      <div className="vac-arrows">
        <button onClick={() => step(-1)} aria-label="Previous vacancy"><ArrowLeft size={28} /></button>
        <button onClick={() => step(1)} aria-label="Next vacancy"><ArrowRight size={28} /></button>
      </div>
    </div>
  );
}
