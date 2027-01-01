import { useState } from 'react';

// Photo with a fallback chain: tries each source in turn, then a dark branded block.
export default function Photo({ src, srcs, alt, className = '' }: { src?: string; srcs?: string[]; alt: string; className?: string }) {
  const list = srcs ?? (src ? [src] : []);
  const [i, setI] = useState(0);
  if (i >= list.length) return <div className={`bg-gradient-to-br from-[#16171a] via-[#131417] to-[#1a1b1f] ${className}`} role="img" aria-label={alt} />;
  return <img key={list[i]} src={list[i]} alt={alt} loading="lazy" onError={() => setI(i + 1)} className={`object-cover ${className}`} />;
}
