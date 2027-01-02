import { ArrowRight } from 'lucide-react';
import NavLink from './NavLink';

export default function CtaBand({ navigate, title = 'Need to hire, or looking for your next role?' }: { navigate: (p: string) => void; title?: string }) {
  return (
    <section className="surface-dark-2 border-y border-white/[.07]">
      <div className="container grid items-center gap-8 py-14 md:grid-cols-[1.4fr_1fr]">
        <h2 className="display text-3xl font-bold md:text-4xl">{title}</h2>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <NavLink href="/jobs" navigate={navigate} className="button-ghost">Find a Job</NavLink>
          <NavLink href="/register-vacancy" navigate={navigate} className="button-primary">Register a Vacancy <ArrowRight size={16} /></NavLink>
        </div>
      </div>
    </section>
  );
}
