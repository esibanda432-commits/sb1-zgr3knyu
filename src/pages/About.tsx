import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import NavLink from '../components/NavLink';
import CtaBand from '../components/CtaBand';
import { PHOTOS } from '../data/photos';
import { SITE } from '../config';

const values = [
  ['Specialist focus', 'We do a few things and do them properly.'],
  ['Honesty', 'Real roles, clear pay and plain answers for candidates and clients.'],
  ['Consent', 'No CV leaves us without the candidate\u2019s agreement.'],
  ['Accountability', 'We own our shortlists and tell you when something is not working.'],
];

export default function About({ navigate }: { navigate: (p: string) => void }) {
  return (
    <>
      <PageBanner photos={PHOTOS.team} eyebrow="About us" title="Recruitment built around skilled trades." />

      <section className="surface-light surface-white section-space">
        <div className="container grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display text-3xl font-bold text-[#15171b] md:text-5xl">Who we are<span className="blue-dot">.</span></h2>
            <div className="prose-rg">
              <p>Renvra Group is a specialist recruitment consultancy for manufacturing, engineering, industrial and automotive businesses. We take a project-driven approach to talent: each vacancy is a brief with a clear profile, a timeline and a result.</p>
              <p>We are based in Kington, Herefordshire, and recruit across the UK.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <NavLink href="/register-vacancy" navigate={navigate} className="pill-btn pill-fill">Register a Vacancy <ArrowRight size={17} className="ml-2" /></NavLink>
              <NavLink href="/jobs" navigate={navigate} className="pill-btn pill-line">Browse jobs</NavLink>
            </div>
          </div>
          <div>
            <h2 className="display text-3xl font-bold text-[#15171b] md:text-4xl">What we stand for<span className="blue-dot">.</span></h2>
            <ul className="mt-6 grid gap-4">
              {values.map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-[#15171b]/10 bg-[#f6f6f7] p-5"><b className="text-[#15171b]">{t}.</b> <span className="text-[#4b515a]">{d}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-space surface-dark-2">
        <div className="container grid gap-10 md:grid-cols-2 md:gap-20">
          <div>
            <p className="eyebrow mb-4">For candidates</p>
            <h2 className="display text-3xl font-bold md:text-4xl">A real conversation, and honest feedback<span className="blue-dot">.</span></h2>
          </div>
          <div>
            <p className="text-lg leading-8 muted">Our service is free to candidates. We talk to you about your skills and what you want next, tell you plainly about each role and its pay, and keep you updated after every interview.</p>
            <p className="mt-5 text-lg leading-8 muted">Questions? Call us on <a className="text-white underline underline-offset-4" href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a> or email <a className="text-white underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          </div>
        </div>
      </section>
      <CtaBand navigate={navigate} />
    </>
  );
}
