import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import NavLink from '../components/NavLink';
import Photo from '../components/Photo';
import CtaBand from '../components/CtaBand';
import { posts } from '../data/posts';
import { PHOTOS } from '../data/photos';

export default function Blog({ navigate }: { navigate: (p: string) => void }) {
  return (
    <>
      <PageBanner photos={PHOTOS.colleagues} eyebrow="Blogs & Articles" title="Insight for employers and candidates.">Practical advice backed by published research.</PageBanner>
      <section className="surface-light surface-white section-space">
        <div className="container grid gap-8 md:grid-cols-2">
          {posts.map(p => (
            <article key={p.slug} className="group overflow-hidden rounded-3xl border border-[#15171b]/10 bg-[#f6f6f7]">
              <NavLink href={`/blog/${p.slug}`} navigate={navigate} className="block" aria-label={p.title}>
                <div className="relative aspect-[16/9] overflow-hidden bg-[#16171a]">
                  <Photo srcs={p.photo} alt="" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" />
                </div>
              </NavLink>
              <div className="p-7">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--accent)]">{p.category} · {p.date} · {p.read}</p>
                <h2 className="display mt-3 text-2xl font-bold text-[#15171b]"><NavLink href={`/blog/${p.slug}`} navigate={navigate}>{p.title}</NavLink></h2>
                <p className="mt-3 text-[16px] leading-7 text-[#4b515a]">{p.excerpt}</p>
                <NavLink href={`/blog/${p.slug}`} navigate={navigate} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#15171b]">Read more <ArrowRight size={15} /></NavLink>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand navigate={navigate} />
    </>
  );
}
