import { ArrowRight } from 'lucide-react';
import { partners } from '../data/partners';
import SectionHeading from '../components/SectionHeading';
import NavLink from '../components/NavLink';
import HeroMotion from '../components/HeroMotion';
import SpecialismDeck from '../components/SpecialismDeck';
import VacancyCarousel from '../components/VacancyCarousel';
import Photo from '../components/Photo';
import { TEAM_PHOTO } from '../data/specialisms';
import { SITE } from '../config';

interface Props { navigate: (path: string) => void; }

export default function Home({ navigate }: Props) {
  return (
    <div>
      {/* HERO */}
      <section className="relative flex min-h-[760px] items-center overflow-hidden pb-16 pt-[140px] md:pb-24 md:pt-[150px]">
        <HeroMotion />
        <div className="container relative text-center">
          <h1 className="display reveal mx-auto max-w-5xl text-5xl font-bold sm:text-6xl md:text-8xl">
            Empowering Workforces Through Exceptional Talent<span className="blue-dot">.</span>
          </h1>
          <div className="reveal mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2 md:gap-5">
            <NavLink href="/jobs" navigate={navigate} className="hero-box group">
              <h2 className="display text-2xl font-bold md:text-3xl">Find a Job</h2>
              <p className="mt-2 text-[15px] leading-7 text-[#4b515a]">Explore opportunities that match your skills and ambitions.</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1d6a89]">Search jobs <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
            </NavLink>
            <NavLink href="/employers" navigate={navigate} className="hero-box group">
              <h2 className="display text-2xl font-bold md:text-3xl">Hire Talent</h2>
              <p className="mt-2 text-[15px] leading-7 text-[#4b515a]">Access skilled candidates and tailored recruitment support.</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1d6a89]">Request talent <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
            </NavLink>
          </div>
        </div>
      </section>

      {/* OUR SPECIALISMS */}
      <section className="section-space surface-light surface-white">
        <div className="container">
          <SectionHeading eyebrow="Specialisms" title="Our Specialisms." body="Specialist recruitment across the industries that keep the UK building, making and moving." />
          <SpecialismDeck navigate={navigate} />
        </div>
      </section>

      {/* LATEST VACANCIES */}
      <section className="section-space surface-light surface-white !pt-0 md:!pt-4">
        <div className="container">
          <SectionHeading eyebrow="Vacancies" title="Browse latest vacancies." />
          <div className="mt-10"><VacancyCarousel navigate={navigate} /></div>
          <NavLink href="/jobs" navigate={navigate} className="button-ghost mt-8">View all jobs <ArrowRight size={16} /></NavLink>
          <p className="mt-6 text-xs muted">Example vacancies shown for the mock-up.</p>
        </div>
      </section>

      {/* EXPERT SOLUTIONS */}
      <section className="section-space surface-light" style={{ background: '#f6f6f7' }}>
        <div className="container grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="pr-image order-1 md:order-2">
            <div className="pr-photo"><Photo src={TEAM_PHOTO} alt="Consultants and colleagues meeting around a laptop" className="h-full w-full" /></div>
            <span className="pr-block" style={{ background: '#d6334a', left: -16, top: '22%' }} />
            <span className="pr-block" style={{ background: '#d6334a', left: -16, top: 'calc(22% + 70px)', width: 56 }} />
            <span className="pr-block" style={{ background: '#e8a011', right: -16, top: '8%' }} />
            <span className="pr-block" style={{ background: '#e8a011', right: -16, top: 'calc(8% + 70px)', width: 56 }} />
          </div>
          <div className="order-2 md:order-1">
            <h2 className="display text-4xl font-bold sm:text-5xl md:text-6xl text-[var(--text)]">
              Expert solutions<span className="blue-dot">.</span> Strategic partnerships<span className="blue-dot">.</span> Proven results<span className="blue-dot">.</span>
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#3a3f47]">
              Our specialist consultants combine deep knowledge of UK manufacturing, engineering, industrial and automotive hiring with a personal, hands-on approach. We take the time to understand each client and candidate, delivering a service that consistently leads to successful, long-term placements.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <NavLink href="/about" navigate={navigate} className="pill-btn pill-fill">More About Us</NavLink>
              <a href={`mailto:${SITE.email}`} className="pill-btn pill-line">Get in touch</a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED PARTNERS (same carousel as the live site) */}
      <section className="border-y border-white/[.07] py-14">
        <p className="mb-9 text-center text-xs uppercase tracking-[.2em] text-[#9aa0ab]">Trusted partners</p>
        <div className="logo-marquee">
          {(['top', 'bottom'] as const).map(row => {
            const items = partners.filter(p => p.row === row);
            return (
              <div key={row} className={`logo-marquee-row ${row === 'bottom' ? 'is-reverse' : ''}`}>
                <div className="logo-marquee-track">
                  {[...items, ...items].map((p, i) => (
                    <div key={`${p.name}-${i}`} className="logo-marquee-item" aria-hidden={i >= items.length ? true : undefined}>
                      <div className="logo-tile">
                        <img src={p.logo} alt={i >= items.length ? '' : p.name} loading="lazy" draggable={false} style={{ height: p.height }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="logo-marquee-blur is-left" aria-hidden="true" />
          <div className="logo-marquee-blur is-right" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
