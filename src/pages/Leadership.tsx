import { ArrowUpRight, Linkedin } from 'lucide-react';
import { founderHeadshot } from '../data/siteData';

const linkedInUrl = 'https://www.linkedin.com/in/emmanuel-sibanda-6b39b1244';

export default function Leadership() {
  return (
    <div className="pt-[88px]">
      <section className="pb-14 pt-20 sm:pt-24">
        <div className="container">
          <h1 className="display text-5xl font-bold sm:text-6xl">Company Leadership</h1>
        </div>
      </section>

      <section className="section-space surface-light">
        <div className="container">
          <div className="grid items-start gap-12 lg:grid-cols-[360px_1fr] lg:gap-20">
            {/* Profile card: photo with name and role attached */}
            <figure className="panel mx-auto w-full max-w-[360px] overflow-hidden lg:sticky lg:top-28">
              <img
                src={founderHeadshot}
                alt="Emmanuel Sibanda, Founder and CEO of Renvra Group"
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="p-6">
                <p className="text-xl font-semibold">Emmanuel Sibanda</p>
                <p className="mt-1 text-sm font-medium accent-text">Founder & CEO, Renvra Group</p>
                <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="button-ghost mt-5 w-full justify-center text-sm">
                  <Linkedin size={16} /> Connect on LinkedIn <ArrowUpRight size={14} />
                </a>
              </figcaption>
            </figure>

            {/* Background, kept separate from the photo */}
            <div className="max-w-2xl">
              <div className="space-y-6 text-lg leading-8 muted">
                <p>Emmanuel began his career in project management with global automotive companies, delivering complex, multi-stakeholder projects where precision, process and accountability are non-negotiable.</p>
                <p>That experience shaped how he approaches growth: strong results come from well-designed systems, measured carefully and improved continuously. He founded Renvra Group to bring that discipline to business development.</p>
                <p>He stays closely involved with every partner, from the first strategy conversation through to deployment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
