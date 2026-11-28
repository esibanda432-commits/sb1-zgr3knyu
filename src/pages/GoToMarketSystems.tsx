import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ChevronDown, Zap } from 'lucide-react';
import { bookingUrl } from '../data/siteData';
import {
  GmailIcon, LinkedInIcon, GoogleAdsIcon, MetaIcon, GoogleIcon, SemrushIcon, PhoneIcon, PageIcon, BookIcon,
  NurtureIcon, CalendlyIcon, HubSpotIcon, PipelineIcon, RevenueIcon, AnalyticsIcon,
} from '../components/BrandIcons';

type Item = { label: string; icon: ReactNode; detail: string; tools: { name: string; icon: ReactNode }[] };

const layers: { number: string; title: string; intro: string; note?: string; items: Item[] }[] = [
  {
    number: '01', title: 'Create Demand',
    intro: 'Reach the people who need you, wherever they are looking.',
    note: "We cover every channel so your ideal client doesn't miss you.",
    items: [
      { label: 'Cold Email', icon: <GmailIcon />, detail: 'Targeted, personalised outbound sequences sent from warmed, properly authenticated domains.', tools: [{ name: 'Gmail', icon: <GmailIcon size={16} /> }] },
      { label: 'Paid Advertising', icon: <GoogleAdsIcon />, detail: 'Search and social campaigns aimed at buyers already showing intent.', tools: [{ name: 'Google Ads', icon: <GoogleAdsIcon size={16} /> }, { name: 'Meta Ads', icon: <MetaIcon size={16} /> }] },
      { label: 'LinkedIn Outreach', icon: <LinkedInIcon />, detail: 'Connection and message sequences that start real conversations with decision makers.', tools: [{ name: 'LinkedIn', icon: <LinkedInIcon size={16} /> }] },
      { label: 'SEO', icon: <GoogleIcon />, detail: 'Content and technical work that makes you the obvious result when buyers search.', tools: [{ name: 'Google Search', icon: <GoogleIcon size={16} /> }, { name: 'Semrush', icon: <SemrushIcon size={16} /> }] },
      { label: 'Dialling Agents', icon: <PhoneIcon />, detail: 'Trained callers who follow up warm leads by phone while interest is fresh.', tools: [{ name: 'Phone', icon: <PhoneIcon size={16} /> }] },
    ],
  },
  {
    number: '02', title: 'Capture & Convert',
    intro: 'Make every touchpoint useful enough to move the conversation forward.',
    items: [
      { label: 'Lead Capture Pages', icon: <PageIcon />, detail: 'Focused landing pages and forms that turn attention into an enquiry.', tools: [{ name: 'Landing pages', icon: <PageIcon size={16} /> }, { name: 'Analytics', icon: <AnalyticsIcon size={16} /> }] },
      { label: 'Pre-Call Assets to educate the buyer', icon: <BookIcon />, detail: 'Case studies and short explainers so buyers arrive informed and ready to talk.', tools: [{ name: 'Guides', icon: <BookIcon size={16} /> }] },
      { label: 'Lead Nurturing through to the discovery call', icon: <NurtureIcon />, detail: 'Timely follow-ups that keep leads warm until the call is booked.', tools: [{ name: 'HubSpot', icon: <HubSpotIcon size={16} /> }, { name: 'Gmail', icon: <GmailIcon size={16} /> }] },
    ],
  },
  {
    number: '03', title: 'Close: Booked Revenue',
    intro: 'Give your team qualified opportunities, ready for a commercially useful conversation.',
    items: [
      { label: 'Booked Calls', icon: <CalendlyIcon />, detail: 'Qualified conversations land directly in your calendar.', tools: [{ name: 'Calendly', icon: <CalendlyIcon size={16} /> }] },
      { label: 'Pipeline', icon: <PipelineIcon />, detail: 'Every opportunity tracked in your CRM with full context attached.', tools: [{ name: 'HubSpot', icon: <HubSpotIcon size={16} /> }] },
      { label: 'Closed Revenue', icon: <RevenueIcon />, detail: 'Reporting that ties activity to revenue so you know what to scale.', tools: [{ name: 'Analytics', icon: <AnalyticsIcon size={16} /> }] },
    ],
  },
];

function StepCard({ item }: { item: Item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`gtm-step ${open ? 'is-open' : ''}`}>
      <button type="button" className="gtm-step-btn" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="gtm-icon">{item.icon}</span>
        <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
        <ChevronDown size={18} className="gtm-chev" />
      </button>
      <div className="gtm-more"><div>
        <p className="text-sm leading-6 muted">{item.detail}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.tools.map(t => (
            <span key={t.name} className="gtm-chip">{t.icon}{t.name}</span>
          ))}
        </div>
      </div></div>
    </div>
  );
}

export default function GoToMarketSystems() {
  return (
    <div className="pt-[88px]">
      <section className="section-space relative overflow-hidden">
        <div className="container relative">
          <p className="eyebrow mb-5">Go To Market Systems</p>
          <h1 className="display max-w-5xl text-5xl font-bold sm:text-6xl md:text-7xl">
            One System. Deployed to convert sales opportunities into revenue.
          </h1>
          <p className="mt-6 text-sm muted">Tap any step to see how it works and the tools behind it.</p>
        </div>
      </section>

      <section className="surface-light py-24 sm:py-28">
        <div className="container max-w-4xl">
          {layers.map((layer, i) => (
            <div key={layer.number} className={`relative ${i < 2 ? 'pb-16' : ''}`}>
              <div className="panel relative p-7 sm:p-10">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="eyebrow mb-3">Layer {layer.number}</p>
                    <h2 className="display text-3xl font-bold">{layer.title}</h2>
                  </div>
                  <span className="text-3xl font-bold text-[#c3d3dc]">{layer.number}</span>
                </div>
                <p className="mt-4 max-w-xl muted">{layer.intro}</p>
                <div className="mt-8 grid items-start gap-3 sm:grid-cols-2">
                  {layer.items.map(item => <StepCard key={item.label} item={item} />)}
                </div>
                {layer.note && <p className="mt-8 text-sm font-medium accent-text">{layer.note}</p>}
              </div>
              {i < 2 && (
                <div className="gtm-arrow absolute bottom-0 left-1/2 z-10 grid h-10 w-10 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border border-[var(--line)] bg-white accent-text shadow-sm">
                  <ArrowDown size={17} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="container py-24 text-center">
        <div className="mx-auto max-w-xl">
          <div className="icon-box mx-auto mb-5"><Zap size={18} /></div>
          <h2 className="display text-4xl font-bold">Deployed within 14 days</h2>
          <p className="mt-4 muted">A focused, commercially useful system built to start learning quickly.</p>
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button-primary mt-8">
            Discuss Your Project <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </div>
  );
}
