import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import NavLink from './NavLink';

export const navItems = [
  ['About Us', '/about'],
  ['Our Specialisms', '/specialisms'],
  ['Employers', '/employers'],
  ['Blogs & Articles', '/blog'],
];

interface HeaderProps { path: string; navigate: (path: string) => void; }

// Transparent over the hero so the logo and menu float on the video. Once the page is scrolled,
// a soft blurred backdrop fades in so the links stay readable over the white sections.
export default function Header({ path, navigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const go = (href: string) => { setOpen(false); navigate(href); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open;
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-[background,backdrop-filter] duration-300 ${solid ? 'bg-[#0b0b0d]/70 backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="container flex h-[104px] items-center justify-between gap-8">
        <NavLink href="/" navigate={go} aria-label="Renvra Group home" className="shrink-0">
          <img src="/Renvra_group_logo_trimmed.png" alt="Renvra Group" className="h-[57px] sm:h-[75px] w-auto max-w-none" />
        </NavLink>
        <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
          {navItems.map(([label, href]) => (
            <NavLink key={href} href={href} navigate={go}
              className={`text-[13px] transition-colors ${path === href ? 'font-semibold text-white' : 'text-white/90 hover:text-white'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <NavLink href="/jobs" navigate={go} className="hidden lg:inline-flex button-primary py-2.5 px-4 text-[13px]">
          Find a Job <ArrowUpRight size={15} />
        </NavLink>
        <button className="lg:hidden text-white p-2 -mr-2" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden px-5 pb-6 pt-2">
          <nav className="container flex flex-col gap-5">
            {navItems.map(([label, href]) => (
              <NavLink key={href} href={href} navigate={go} className="text-left text-lg text-white">{label}</NavLink>
            ))}
            <NavLink href="/jobs" navigate={go} className="button-primary justify-center">Find a Job <ArrowUpRight size={15} /></NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
