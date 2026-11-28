import { ArrowRight, Quote, Calendar, Users, Trophy, TrendingUp } from 'lucide-react';
import { caseStudies, bookingUrl } from '../data/siteData';
import { useEffect, useRef, useState } from 'react';

const iconMap: Record<string, typeof Calendar> = { calendar: Calendar, users: Users, trophy: Trophy };

function CountUp({ target, durationMs = 1400 }: { target: number; durationMs?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setVal(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return <span ref={ref}>{val}</span>;
}

// Lead names are loaded at runtime from /private/, which robots.txt blocks,
// so search engines never see them (they are not in the page HTML or JS bundle).
function useLeadNames() {
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => {
    fetch('/private/case-study-leads.json')
      .then(r => (r.ok ? r.json() : {}))
      .then(setNames)
      .catch(() => {});
  }, []);
  return names;
}

type Study = (typeof caseStudies)[number];

// Pull the money / secondary result straight out of each study's own results text.
function secondary(c: Study): { value: string; label: string } | null {
  const pipe = c.results.match(/£([\d.,]+)(k|m)\s+in pipeline/i);
  if (pipe) return { value: `£${pipe[1]}${pipe[2]}`, label: 'Pipeline generated' };
  const rev = c.results.match(/£([\d.,]+)(k|m)\s+in revenue/i);
  if (rev) return { value: `£${rev[1]}${rev[2]}`, label: 'Revenue generated' };
  const stu = c.results.match(/(\d+) students booked/i);
  if (stu) return { value: stu[1], label: 'Students booked' };
  return null;
}

function Money({ value }: { value: string }) {
  const m = value.match(/^£([\d.,]+)(k|m)$/i);
  if (!m) return <>{value}</>;
  return <>£<CountUp target={parseFloat(m[1])} />{m[2]}</>;
}

export default function CaseStudies() {
  const leads = useLeadNames();
  return (
    <div className="pt-[88px]">
      <section className="section-space relative overflow-hidden pb-14">
        <div className="glow -right-40 top-0" />
        <div className="container relative">
          <p className="eyebrow mb-5">Proof of work</p>
          <h1 className="display text-5xl font-bold sm:text-6xl">Case Studies</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 muted">Real campaigns, real pipeline. A selection of commercial systems built to create better conversations, stronger pipelines and more dependable growth.</p>
        </div>
      </section>

      <section className="surface-light py-20 sm:py-24">
        <div className="container space-y-10">
        {caseStudies.map((c, idx) => {
          const Icon = iconMap[c.icon] || Calendar;
          const sec = secondary(c);
          return (
            <article id={c.id} key={c.id} className="cs-card scroll-mt-28 overflow-hidden rounded-3xl">
              {/* Dark results header */}
              <div className="cs-head surface-dark relative overflow-hidden p-7 sm:p-10">
                <div className="cs-grid" aria-hidden="true" />
                <div className="glow -right-24 -top-24 h-72 w-72" />
                <div className="relative">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow mb-3">{String(idx + 1).padStart(2, '0')} · {c.industry}</p>
                      <h2 className="display text-3xl font-bold sm:text-4xl">{c.name}</h2>
                      <p className="mt-2 text-sm muted">
                        {leads[c.id] && <span data-nosnippet className="font-semibold text-white">{leads[c.id]}, </span>}
                        {c.role}
                      </p>
                    </div>
                    <span className="cs-time"><Calendar size={14} /> {c.timeframe}</span>
                  </div>

                  <div className={`mt-9 grid gap-4 ${sec ? 'sm:grid-cols-2' : ''}`}>
                    <div className="cs-metric">
                      <div className="icon-box h-11 w-11"><Icon size={20} /></div>
                      <p className="cs-metric-num"><CountUp target={parseInt(c.headlineFigure)} /></p>
                      <p className="cs-metric-label">{c.headlineLabel}</p>
                    </div>
                    {sec && (
                      <div className="cs-metric cs-metric-money">
                        <div className="icon-box h-11 w-11"><TrendingUp size={20} /></div>
                        <p className="cs-metric-num"><Money value={sec.value} /></p>
                        <p className="cs-metric-label">{sec.label}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Story */}
              <div className="grid gap-px bg-[var(--line)] md:grid-cols-3">
                <Info n="1" title="The Challenge" text={c.challenge} />
                <Info n="2" title="What We Deployed" text={c.deployed} />
                <Info n="3" title="The Results" text={c.results} />
              </div>

              <div className="cs-quote relative bg-white p-7 sm:p-10">
                <Quote className="absolute right-8 top-7 opacity-10 accent-text" size={64} />
                <p className="relative max-w-3xl text-xl font-medium leading-9">"{c.quote}"</p>
                <p className="mt-4 text-sm muted">
                  {leads[c.id] && <span data-nosnippet>{leads[c.id]}, </span>}{c.role}, {c.name}
                </p>
              </div>
            </article>
          );
        })}
        </div>
        <div className="container pt-16 text-center">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
            Discuss Your Project <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </div>
  );
}

function Info({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="bg-white p-7 sm:p-8">
      <span className="cs-step">{n}</span>
      <h3 className="mb-3 mt-4 text-sm font-semibold">{title}</h3>
      <p className="text-sm leading-7 muted">
        {text.split(/(£[\d.,]+(?:k|m|K|M)?\+?)/).map((part, i) =>
          i % 2 === 1 ? <strong key={i} className="font-semibold accent-text">{part}</strong> : part
        )}
      </p>
    </div>
  );
}
