import type { ReactNode } from 'react';
import Photo from './Photo';

interface Props { photos: string[]; eyebrow?: string; title: string; children?: ReactNode; alt?: string; }

// Photo banner with dark overlay; the transparent header floats over the top of it.
export default function PageBanner({ photos, eyebrow, title, children, alt = '' }: Props) {
  return (
    <section className="relative flex min-h-[460px] items-end overflow-hidden md:min-h-[520px]">
      <Photo srcs={photos} alt={alt} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-black/30 to-black/60" />
      <div className="container relative pb-14 pt-[150px] md:pb-20">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="display max-w-4xl text-4xl font-extrabold [text-shadow:0_4px_24px_rgba(0,0,0,.5)] sm:text-5xl md:text-7xl">
          {title.endsWith('.') ? <>{title.slice(0, -1)}<span className="blue-dot">.</span></> : title}
        </h1>
        {children && <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">{children}</p>}
      </div>
    </section>
  );
}
