import NavLink from '../components/NavLink';

export default function NotFound({ navigate }: { navigate: (p: string) => void }) {
  return (
    <section className="section-space pt-[190px]"><div className="container text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="display text-4xl font-bold md:text-6xl">Page not found<span className="blue-dot">.</span></h1>
      <NavLink href="/" navigate={navigate} className="button-primary mt-9">Back to home</NavLink>
    </div></section>
  );
}
