import NavLink from '../components/NavLink';

const TITLES: Record<string, string> = { about: 'About Us', specialisms: 'Our Specialisms', employers: 'Employers', blog: 'Blogs & Articles', jobs: 'Jobs' };

export default function Placeholder({ path, navigate }: { path: string; navigate: (p: string) => void }) {
  const parts = path.split('/').filter(Boolean);
  const title = TITLES[parts[0]] ?? 'Page';
  const sub = parts[1] ? parts[1].replace(/-/g, ' ') : '';
  return (
    <div className="pt-[88px]">
      <section className="section-space">
        <div className="container text-center">
          <p className="eyebrow mb-4">{sub ? `${title} · ${sub}` : title}</p>
          <h1 className="display mx-auto max-w-3xl text-4xl font-bold md:text-6xl">{sub ? sub.replace(/\b\w/g, c => c.toUpperCase()) : title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg muted">This page is coming soon.</p>
          <NavLink href="/" navigate={navigate} className="button-primary mt-9">Back to home</NavLink>
        </div>
      </section>
    </div>
  );
}
