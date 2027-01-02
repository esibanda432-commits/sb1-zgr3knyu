import { Linkedin } from 'lucide-react';
import { navItems } from './Header';
import NavLink from './NavLink';
import { SITE } from '../config';

interface FooterProps { navigate: (path: string) => void; }

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[.08] bg-[#08090c]" id="contact">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr] pb-14">
          <div>
            <img src="/Renvra_group_logo_trimmed.png" alt="Renvra Group" className="h-[73px] mb-5 w-auto max-w-none" />
            <p className="max-w-sm text-sm leading-7 muted">Specialist recruitment for UK manufacturing, engineering, industrial and automotive businesses.</p>
          </div>
          <div>
            <p className="eyebrow mb-5">Explore</p>
            <div className="grid gap-3">
              {[...navItems, ['Jobs', '/jobs'], ['Register a Vacancy', '/register-vacancy'], ['Contact', '/contact']].map(([label, href]) => (
                <NavLink key={href} href={href} navigate={navigate} className="text-left text-sm text-[#b0b5bf] hover:text-white transition-colors">{label}</NavLink>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-5">Connect</p>
            <p className="text-sm leading-7 muted mb-5">
              <a href={`tel:${SITE.phoneHref}`} className="hover:text-white">{SITE.phone}</a><br />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a><br />
              {SITE.addressLines.join(', ')}
            </p>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Renvra Group on LinkedIn"
              className="inline-flex items-center gap-2 text-sm text-[#b0b5bf] hover:text-[var(--accent-light)] transition-colors">
              <Linkedin size={19} /> LinkedIn
            </a>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/[.08] pt-7">
          <p className="text-xs muted">© {new Date().getFullYear()} Renvra Group</p>
        </div>
      </div>
    </footer>
  );
}
