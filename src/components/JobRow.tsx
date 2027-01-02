import { MapPin, Coins, Briefcase, ArrowRight } from 'lucide-react';
import NavLink from './NavLink';
import type { Job } from '../data/jobs';
import { colorOf, labelOf } from '../data/specialisms';

export default function JobRow({ job, navigate }: { job: Job; navigate: (p: string) => void }) {
  const c = colorOf(job.specialism);
  return (
    <article className="job-row" style={{ ['--c' as string]: c }}>
      <div className="min-w-0">
        <span className="vac-tag" style={{ background: `${c}1a`, color: c }}>
          <span className="h-2 w-2 rounded-full" style={{ background: c }} />{labelOf(job.specialism)}
        </span>
        <h3 className="display mt-3 text-2xl font-bold text-[#15171b]">
          <NavLink href={`/jobs/${job.id}`} navigate={navigate} className="hover:underline">{job.title}</NavLink>
        </h3>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[15px] text-[#4b515a]">
          <li className="flex items-center gap-2"><MapPin size={16} />{job.location}</li>
          <li className="flex items-center gap-2"><Coins size={16} />{job.pay}</li>
          <li className="flex items-center gap-2"><Briefcase size={16} />{job.type}</li>
        </ul>
        <p className="mt-3 line-clamp-2 text-[15px] leading-7 text-[#4b515a]">{job.summary}</p>
      </div>
      <div className="flex shrink-0 flex-row gap-3 md:flex-col">
        <NavLink href={`/jobs/${job.id}`} navigate={navigate} className="pill-btn pill-line !px-6 !py-3 !text-[15px]">View job</NavLink>
        <NavLink href={`/jobs/${job.id}/apply`} navigate={navigate} className="pill-btn pill-fill !px-6 !py-3 !text-[15px]">Apply <ArrowRight size={16} className="ml-2" /></NavLink>
      </div>
    </article>
  );
}
