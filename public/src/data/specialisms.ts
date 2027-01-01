const u = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
export const TEAM_PHOTO = u('photo-1572021335469-31706a17aaef', 1200);

export type Specialism = { slug: string; title: string; blurb: string; alt: string; images: string[]; color: string };

// Colours are used to colour-code specialisms on the cards and job listings.
export const specialisms: Specialism[] = [
  { slug: 'manufacturing', title: 'Manufacturing', blurb: 'CNC machinists, setters, programmers and production engineers.', alt: 'Rows of machinery in a modern factory', images: [u('photo-1740209475472-aa7d280f7452'), u('photo-1666634157070-6fd830fb5672'), u('photo-1717386255767-52643970d483')], color: '#1f9d8a' },
  { slug: 'engineering', title: 'Engineering', blurb: 'Mechanical, maintenance and design engineers for precision environments.', alt: 'Engineer measuring a component against technical drawings', images: [u('photo-1581092160562-40aa08e78837'), u('photo-1769147339214-076740872485')], color: '#6b5bd6' },
  { slug: 'industrial', title: 'Industrial', blurb: 'Production operatives, warehouse and shop-floor teams.', alt: 'Worker operating equipment on a factory floor', images: [u('photo-1787422429941-b1966d776195'), u('photo-1632914146475-bfe6fa6b2a12'), u('photo-1717386255767-52643970d483')], color: '#e8711a' },
  { slug: 'automotive', title: 'Automotive', blurb: 'Welders, fitters and production talent for automotive supply chains.', alt: 'Robotic arms working on a car body in a factory', images: [u('photo-1567789884554-0b844b597180'), u('photo-1738162837408-5fbf53f0b97a'), u('photo-1730584476141-232435a40c32')], color: '#d6334a' },
];
export const colorOf = (slug: string) => specialisms.find(s => s.slug === slug)?.color ?? '#888';
export const labelOf = (slug: string) => specialisms.find(s => s.slug === slug)?.title ?? slug;
