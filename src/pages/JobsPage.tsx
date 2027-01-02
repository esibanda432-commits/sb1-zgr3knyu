import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import JobRow from '../components/JobRow';
import NavLink from '../components/NavLink';
import { jobs } from '../data/jobs';
import { specialisms } from '../data/specialisms';
import { PHOTOS } from '../data/photos';

const PAGE_SIZE = 10;
type Sort = 'newest' | 'salary';

export default function JobsPage({ navigate, search }: { navigate: (p: string) => void; search: string }) {
  const params = new URLSearchParams(search);
  const [q, setQ] = useState(params.get('q') ?? '');
  const [spec, setSpec] = useState(params.get('specialism') ?? '');
  const [loc, setLoc] = useState('');
  const [type, setType] = useState('');
  const [sort, setSort] = useState<Sort>('newest');
  const [page, setPage] = useState(1);

  const locations = useMemo(() => [...new Set(jobs.map(j => j.location))].sort(), []);
  const types = useMemo(() => [...new Set(jobs.map(j => j.type))].sort(), []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = jobs.filter(j =>
      (!spec || j.specialism === spec) && (!loc || j.location === loc) && (!type || j.type === type) &&
      (!term || `${j.title} ${j.summary} ${j.location}`.toLowerCase().includes(term)));
    return list.sort((a, b) => sort === 'salary' ? b.payMax - a.payMax : b.posted.localeCompare(a.posted));
  }, [q, spec, loc, type, sort]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const filtered = !!(q || spec || loc || type);
  const reset = () => { setQ(''); setSpec(''); setLoc(''); setType(''); setPage(1); };
  const onChange = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(1); };

  return (
    <>
      <PageBanner photos={PHOTOS.table} title="Jobs" eyebrow="Find your next role">Manufacturing, engineering, industrial and automotive vacancies across the UK.</PageBanner>
      <section className="surface-light surface-white section-space !pt-12">
        <div className="container">
          <form className="form-card grid gap-4 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]" onSubmit={e => e.preventDefault()} role="search">
            <div className="relative md:col-span-2 lg:col-span-1">
              <label htmlFor="jq" className="lbl">Keyword</label>
              <Search size={18} className="pointer-events-none absolute left-4 top-[46px] text-[#8a9099]" />
              <input id="jq" className="field !pl-11" placeholder="Job title or skill" value={q} onChange={e => onChange(setQ)(e.target.value)} />
            </div>
            <div>
              <label htmlFor="js" className="lbl">Specialism</label>
              <select id="js" className="field" value={spec} onChange={e => onChange(setSpec)(e.target.value)}>
                <option value="">All specialisms</option>
                {specialisms.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="jl" className="lbl">Location</label>
              <select id="jl" className="field" value={loc} onChange={e => onChange(setLoc)(e.target.value)}>
                <option value="">All locations</option>
                {locations.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="jt" className="lbl">Job type</label>
              <select id="jt" className="field" value={type} onChange={e => onChange(setType)(e.target.value)}>
                <option value="">All types</option>
                {types.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[15px] font-bold text-[#15171b]" aria-live="polite">{results.length} job{results.length === 1 ? '' : 's'} found</p>
            <div className="flex items-center gap-4">
              {filtered && <button onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1d6a89]"><X size={15} /> Clear filters</button>}
              <label className="flex items-center gap-2 text-sm text-[#4b515a]">Sort by
                <select className="field !w-auto !py-2.5 !text-sm" value={sort} onChange={e => setSort(e.target.value as Sort)}>
                  <option value="newest">Newest</option>
                  <option value="salary">Highest salary</option>
                </select>
              </label>
            </div>
          </div>

          <div className="mt-6 grid gap-5">
            {shown.map(j => <JobRow key={j.id} job={j} navigate={navigate} />)}
          </div>

          {!results.length && (
            <div className="form-card mt-6 text-center">
              <h2 className="display text-2xl font-bold text-[#15171b]">No jobs match those filters</h2>
              <p className="mt-3 text-[#4b515a]">Clear the filters, or tell us what you are looking for and we will be in touch when a suitable role comes in.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button onClick={reset} className="pill-btn pill-line">Clear filters</button>
                <NavLink href="/contact" navigate={navigate} className="pill-btn pill-fill">Contact us</NavLink>
              </div>
            </div>
          )}

          {pages > 1 && (
            <nav className="mt-10 flex justify-center gap-2" aria-label="Pagination">
              {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
                <button key={n} onClick={() => setPage(n)} aria-current={n === current ? 'page' : undefined}
                  className={`h-11 w-11 rounded-full text-sm font-bold ${n === current ? 'bg-[#15171b] text-white' : 'border border-[#15171b]/20 text-[#15171b]'}`}>{n}</button>
              ))}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
