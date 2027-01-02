import { ArrowLeft, MapPin, Coins, Briefcase, Hash } from 'lucide-react';
import NavLink from '../components/NavLink';
import { jobById } from '../data/jobs';
import { colorOf, labelOf } from '../data/specialisms';
import CtaBand from '../components/CtaBand';

export default function JobDetail({ id, navigate }: { id: string; navigate: (p: string) => void }) {
  const job = jobById(id);
  if (!job) {
    return (
      <section className="section-space pt-[180px]"><div className="container text-center">
        <h1 className="display text-4xl font-bold">This job is no longer available</h1>
        <NavLink href="/jobs" navigate={navigate} className="button-primary mt-8">Browse all jobs</NavLink>
      </div></section>
    );
  }
  const c = colorOf(job.specialism);
  return (
    <>
      <section className="relative border-b border-white/[.07] bg-[#0b0b0d] pb-12 pt-[150px] md:pb-16">
        <div className="container">
          <NavLink href="/jobs" navigate={navigate} className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white"><ArrowLeft size={16} /> All jobs</NavLink>
          <span className="vac-tag mt-6 !flex w-fit" style={{ background: `${c}26`, color: '#fff' }}><span className="h-2 w-2 rounded-full" style={{ background: c }} />{labelOf(job.specialism)}</span>
          <h1 className="display mt-5 text-4xl font-extrabold sm:text-5xl md:text-6xl">{job.title}<span className="blue-dot">.</span></h1>
          <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[16px] text-white/85">
            <li className="flex items-center gap-2"><MapPin size={18} />{job.location}</li>
            <li className="flex items-center gap-2"><Coins size={18} />{job.pay}</li>
            <li className="flex items-center gap-2"><Briefcase size={18} />{job.type}</li>
            <li className="flex items-center gap-2"><Hash size={18} />Ref {job.ref}</li>
          </ul>
          <NavLink href={`/jobs/${job.id}/apply`} navigate={navigate} className="pill-btn pill-fill mt-9">Apply now</NavLink>
        </div>
      </section>

      <section className="surface-light surface-white section-space">
        <div className="container grid gap-12 lg:grid-cols-[1.7fr_1fr]">
          <div className="prose-rg">
            <h2 style={{ marginTop: 0 }}>About the role</h2>
            <p>{job.summary}</p>
            <h2>Key responsibilities</h2>
            <ul>{job.responsibilities.map(r => <li key={r}>{r}</li>)}</ul>
            <h2>Skills and experience</h2>
            <ul>{job.requirements.map(r => <li key={r}>{r}</li>)}</ul>
            <h2>Next steps</h2>
            <p>Apply with your CV and one of our consultants will call you to talk through the role. Your details go to the employer only with your agreement.</p>
          </div>
          <aside className="h-fit rounded-3xl border border-[#15171b]/10 bg-[#f6f6f7] p-7 lg:sticky lg:top-28">
            <h2 className="display text-2xl font-bold text-[#15171b]">Interested in this role?</h2>
            <dl className="mt-5 grid gap-3 text-[15px] text-[#3a3f47]">
              <div><dt className="font-bold">Location</dt><dd>{job.location}</dd></div>
              <div><dt className="font-bold">Salary</dt><dd>{job.pay}</dd></div>
              <div><dt className="font-bold">Type</dt><dd>{job.type}</dd></div>
            </dl>
            <NavLink href={`/jobs/${job.id}/apply`} navigate={navigate} className="pill-btn pill-fill mt-7 w-full">Apply now</NavLink>
          </aside>
        </div>
      </section>
      <CtaBand navigate={navigate} />
    </>
  );
}
