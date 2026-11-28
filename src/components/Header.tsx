import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { bookingUrl } from '../data/siteData';
import NavLink from './NavLink';

export const navItems = [
  ['Go To Market Systems', '/go-to-market-systems'],
  ['Company Leadership', '/leadership'],
  ['Case Studies', '/case-studies'],
  ['Blogs & Articles', '/blog'],
  ['About Us', '/about'],
];

interface HeaderProps { path: string; navigate: (path: string) => void; }

export default function Header({ path, navigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const go = (href: string) => { setOpen(false); navigate(href); };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-black/[.08] bg-white shadow-[0_1px_12px_rgba(0,0,0,.06)]">
      <div className="container flex h-[88px] items-center justify-between gap-8">
        <NavLink href="/" navigate={go} aria-label="Renvra Group home" className="shrink-0">
          <img src="/Renvra_group_logo_trimmed.png" alt="Renvra Group" className="h-[44px] sm:h-[58px] w-auto max-w-none" />
        </NavLink>
        <nav aria-label="Main" className="hidden lg:flex items-center gap-6">
          {navItems.map(([label, href]) => (
            <NavLink key={href} href={href} navigate={go}
              className={`text-[13px] transition-colors ${path === href ? 'font-semibold text-[#111317]' : 'text-[#4a4f57] hover:text-[#111317]'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer"
          className="hidden sm:inline-flex button-primary py-2.5 px-4 text-[13px]">
          Discuss Your Project <ArrowUpRight size={15} />
        </a>
        <button className="lg:hidden text-[#111317]" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-black/[.08] bg-white px-5 py-5">
          <nav className="container flex flex-col gap-5">
            {navItems.map(([label, href]) => (
              <NavLink key={href} href={href} navigate={go} className="text-left text-sm text-[#111317]">{label}</NavLink>
            ))}
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button-primary justify-center">
              Discuss Your Project <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
