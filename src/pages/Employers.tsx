import { ArrowRight, Crosshair, PhoneCall, ShieldCheck, FileText, Users } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import NavLink from '../components/NavLink';
import CtaBand from '../components/CtaBand';
import { PHOTOS } from '../data/photos';

const reasons = [
  { i: Crosshair, t: 'Specialist focus', d: 'We recruit only in manufacturing, engineering, industrial and automotive. We know the roles, the machines and the language, so briefs are clear from the first call.' },
  { i: PhoneCall, t: 'Every candidate is spoken to', d: 'We interview candidates by phone and take references before any CV reaches you. You see people who have been checked.' },
  { i: FileText, t: 'A project-driven approach', d: 'Each vacancy is scoped as a brief with an agreed profile, pay range and timeline, then searched against that brief.' },
  { i: ShieldCheck, t: 'Consent and clear terms', d: 'Candidates are submitted only with their agreement, and terms of business are agreed with you before any CV is sent.' },
  { i: Users, t: 'One point of contact', d: 'You deal directly with your consultant, and you are told at each stage where the search stands.' },
];
const steps = [
  ['Brief', 'Tell us the role, the skills, the pay and the timeline.'],
  ['Search and screen', 'We search, call candidates and take references.'],
  ['Shortlist', 'You receive a small number of suitable, checked candidates.'],
  ['Interview and offer', 'We arrange interviews, manage feedback and support the offer.'],
];

export default function Employers({ navigate }: { navigate: (p: string) => void }) {
  return (
    <>
      <PageBanner photos={PHOTOS.meeting} eyebrow="Employers" title="Why employers choose Renvra Group.">
        Specialist recruitment for manufacturing, engineering, industrial and automotive businesses.
      </PageBanner>

      <section className="surface-light surface-white section-space">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <h2 className="display text-3xl font-bold text-[#15171b] md:text-5xl">Hiring skilled people is hard. The process should not be.</h2>
              <NavLink href="/register-vacancy" navigate={navigate} className="pill-btn pill-fill mt-8">Register a Vacancy <ArrowRight size={17} className="ml-2" /></NavLink>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2">
              {reasons.map(({ i: Icon, t, d }) => (
                <li key={t} className="rounded-2xl border border-[#15171b]/10 bg-[#f6f6f7] p-6">
                  <Icon className="text-[var(--accent)]" />
                  <h3 className="display mt-4 text-xl font-bold text-[#15171b]">{t}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-[#4b515a]">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-space surface-dark-2">
        <div className="container">
          <p className="eyebrow mb-4">How it works</p>
          <h2 className="display text-3xl font-bold md:text-5xl">From brief to offer in four steps<span className="blue-dot">.</span></h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {steps.map(([t, d], n) => (
              <li key={t} className="rounded-2xl border border-white/10 bg-white/[.03] p-6">
                <span className="step-num">0{n + 1}</span>
                <h3 className="display mt-3 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[15px] leading-7 muted">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <NavLink href="/register-vacancy" navigate={navigate} className="button-primary">Register a Vacancy <ArrowRight size={16} /></NavLink>
            <NavLink href="/contact" navigate={navigate} className="button-ghost">Speak to a consultant</NavLink>
          </div>
        </div>
      </section>
      <CtaBand navigate={navigate} title="Ready to brief us on your next hire?" />
    </>
  );
}
