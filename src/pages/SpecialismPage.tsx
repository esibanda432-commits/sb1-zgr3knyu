import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import NavLink from '../components/NavLink';
import JobRow from '../components/JobRow';
import CtaBand from '../components/CtaBand';
import { specialisms, specialismPages } from '../data/specialisms';
import { jobs } from '../data/jobs';
import { PHOTOS } from '../data/photos';

const banners: Record<string, string[]> = {
  manufacturing: PHOTOS.team, engineering: PHOTOS.colleagues, industrial: PHOTOS.table, automotive: PHOTOS.meeting,
};

export default function SpecialismPage({ slug, navigate }: { slug: string; navigate: (p: string) => void }) {
  const page = specialismPages.find(p => p.slug === slug);
  const spec = specialisms.find(s => s.slug === slug);
  if (!page || !spec) {
    return (
      <section className="section-space pt-[180px]"><div className="container text-center">
        <h1 className="display text-4xl font-bold">Specialism not found</h1>
        <NavLink href="/specialisms" navigate={navigate} className="button-primary mt-8">All specialisms</NavLink>
      </div></section>
    );
  }
  const list = jobs.filter(j => j.specialism === slug);
  return (
    <>
      <PageBanner photos={banners[slug]} eyebrow="Our specialisms" title={`${page.headline}.`} />

      <section className="surface-light surface-white section-space">
        <div className="container grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <p className="text-xl leading-9 text-[#2f343b]">{page.intro}</p>
            <h2 className="display mt-12 text-3xl font-bold text-[#15171b]">Roles we recruit<span className="blue-dot">.</span></h2>
            <ul className="tick-list mt-5 grid gap-3 text-[17px] text-[#2f343b] sm:grid-cols-2">{page.roles.map(r => <li key={r}>{r}</li>)}</ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <NavLink href="/register-vacancy" navigate={navigate} className="pill-btn pill-fill">Register a Vacancy <ArrowRight size={17} className="ml-2" /></NavLink>
              <NavLink href={`/jobs?specialism=${slug}`} navigate={navigate} className="pill-btn pill-line">See {spec.title} jobs</NavLink>
            </div>
          </div>
          <aside className="h-fit rounded-3xl border-l-[10px] bg-[#f6f6f7] p-8" style={{ borderColor: spec.color }}>
            <h2 className="display text-2xl font-bold text-[#15171b]">For candidates</h2>
            <p className="mt-4 text-[16px] leading-8 text-[#3a3f47]">{page.candidates}</p>
            <NavLink href="/jobs" navigate={navigate} className="pill-btn pill-line mt-6">Browse jobs</NavLink>
          </aside>
        </div>
      </section>

      <section className="section-space surface-dark-2">
        <div className="container">
          <p className="eyebrow mb-4">Why employers choose us</p>
          <h2 className="display max-w-3xl text-3xl font-bold md:text-5xl">{spec.title} hiring, done properly<span className="blue-dot">.</span></h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {page.why.map(w => (
              <div key={w.t} className="rounded-2xl border border-white/10 bg-white/[.03] p-7">
                <span className="mb-4 block h-[3px] w-10 rounded" style={{ background: spec.color }} />
                <h3 className="display text-xl font-bold">{w.t}</h3>
                <p className="mt-3 text-[15px] leading-7 muted">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {list.length > 0 && (
        <section className="surface-light surface-white section-space">
          <div className="container">
            <h2 className="display text-3xl font-bold text-[#15171b] md:text-4xl">Latest {spec.title} vacancies<span className="blue-dot">.</span></h2>
            <div className="mt-8 grid gap-5">{list.map(j => <JobRow key={j.id} job={j} navigate={navigate} />)}</div>
          </div>
        </section>
      )}
      <CtaBand navigate={navigate} />
    </>
  );
}
