import { ArrowLeft } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import NavLink from '../components/NavLink';
import CtaBand from '../components/CtaBand';
import { postBySlug } from '../data/posts';

export default function BlogPost({ slug, navigate }: { slug: string; navigate: (p: string) => void }) {
  const post = postBySlug(slug);
  if (!post) {
    return (
      <section className="section-space pt-[180px]"><div className="container text-center">
        <h1 className="display text-4xl font-bold">Article not found</h1>
        <NavLink href="/blog" navigate={navigate} className="button-primary mt-8">All articles</NavLink>
      </div></section>
    );
  }
  return (
    <>
      <PageBanner photos={post.photo} eyebrow={`${post.category} · ${post.date} · ${post.read}`} title={post.title} />
      <section className="surface-light surface-white section-space !pt-12">
        <div className="container max-w-3xl">
          <NavLink href="/blog" navigate={navigate} className="inline-flex items-center gap-2 text-sm font-bold text-[#1d6a89]"><ArrowLeft size={16} /> All articles</NavLink>
          <article className="prose-rg">
            {post.blocks.map((b, i) => (
              <div key={i}>
                {b.h && <h2>{b.h}</h2>}
                {b.p && <p>{b.p}</p>}
                {b.ul && <ul>{b.ul.map(li => <li key={li}>{li}</li>)}</ul>}
              </div>
            ))}
          </article>
          <div className="mt-14 rounded-2xl bg-[#f6f6f7] p-7">
            <h2 className="display text-xl font-bold text-[#15171b]">Sources</h2>
            <ul className="mt-4 grid gap-2 text-[15px]">
              {post.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#1d6a89] underline underline-offset-4">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand navigate={navigate} />
    </>
  );
}
