const u = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
export const TEAM_PHOTO = u('photo-1572021335469-31706a17aaef', 1200);

export type Specialism = { slug: string; title: string; blurb: string; alt: string; images: string[]; color: string };

// Colours are used to colour-code specialisms on the cards and job listings.
export const specialisms: Specialism[] = [
  { slug: 'manufacturing', title: 'Manufacturing', blurb: 'CNC machinists, setters, programmers and production engineers.', alt: 'Rows of machinery in a modern factory', images: [u('photo-1740209475472-aa7d280f7452'), u('photo-1666634157070-6fd830fb5672')], color: '#1f9d8a' },
  { slug: 'engineering', title: 'Engineering', blurb: 'Mechanical, maintenance and design engineers for precision environments.', alt: 'Engineer measuring a component against technical drawings', images: [u('photo-1581092160562-40aa08e78837'), u('photo-1769147339214-076740872485')], color: '#6b5bd6' },
  { slug: 'industrial', title: 'Industrial', blurb: 'Production operatives, warehouse and shop-floor teams.', alt: 'Worker operating equipment on a factory floor', images: [u('photo-1717386255767-52643970d483'), u('photo-1787422429941-b1966d776195')], color: '#e8711a' },
  { slug: 'automotive', title: 'Automotive', blurb: 'Welders, fitters and production talent for automotive supply chains.', alt: 'Robotic arms working on a car body in a factory', images: [u('photo-1567789884554-0b844b597180'), u('photo-1738162837408-5fbf53f0b97a')], color: '#d6334a' },
];
export const colorOf = (slug: string) => specialisms.find(s => s.slug === slug)?.color ?? '#888';
export const labelOf = (slug: string) => specialisms.find(s => s.slug === slug)?.title ?? slug;

export type SpecialismPage = {
  slug: string; headline: string; intro: string; roles: string[]; why: { t: string; d: string }[]; candidates: string;
};
export const specialismPages: SpecialismPage[] = [
  {
    slug: 'manufacturing', headline: 'Manufacturing Recruitment',
    intro: 'We recruit the machinists, setters, programmers and production engineers who keep precision manufacturing running. We understand the difference between a machinist who can run a job and one who can prove it, and we screen for it.',
    roles: ['CNC machinists and setter-operators', 'CNC turners and millers', 'CNC programmers', 'Toolmakers', 'Production and process engineers', 'Inspectors and quality technicians'],
    why: [
      { t: 'Screened on the skills that matter', d: 'Controls experience, drawing reading, measuring and tolerance work are discussed with every candidate before a CV reaches you.' },
      { t: 'References taken up front', d: 'We take references before we put anyone forward, so interviews are spent on fit, not on checking claims.' },
      { t: 'A brief, not a keyword search', d: 'We agree the machines, materials, shift pattern and pay range with you first, then search against that.' },
    ],
    candidates: 'If you are a skilled machinist or programmer looking for your next move, we will discuss what you want, tell you honestly where you fit, and only send your details to an employer with your agreement.',
  },
  {
    slug: 'engineering', headline: 'Engineering Recruitment',
    intro: 'We place maintenance, mechanical, electrical and design engineers into manufacturing and industrial businesses where downtime and design errors are expensive. Our consultants assess hands-on capability as well as qualifications.',
    roles: ['Maintenance and multi-skilled engineers', 'Mechanical and electrical engineers', 'Design and project engineers', 'Quality and process engineers', 'Automation and controls technicians', 'Engineering supervisors'],
    why: [
      { t: 'Capability checked, not assumed', d: 'We talk candidates through real fault-finding and project examples, so you meet engineers who can do the job described.' },
      { t: 'Right level, right fit', d: 'We separate technicians from engineers and leads from doers, so shortlists match the seniority you actually need.' },
      { t: 'Clear communication', d: 'You hear from your consultant at each stage, including when a candidate is not progressing and why.' },
    ],
    candidates: 'Whether you are hands-on or design-led, we will talk through your experience, your preferred sector and what a good move looks like, and keep you informed at every stage.',
  },
  {
    slug: 'industrial', headline: 'Industrial Recruitment',
    intro: 'We supply production, warehouse and shop-floor people to industrial employers who need reliable, safety-conscious staff. We focus on attendance, attitude and the right experience, because they decide whether a hire lasts.',
    roles: ['Production operatives', 'Machine operators and assemblers', 'Warehouse operatives and forklift drivers', 'Packers and line workers', 'Team leaders and shift supervisors', 'Logistics and goods-in staff'],
    why: [
      { t: 'Reliability is screened', d: 'We speak to every candidate and take references, which tells you more about attendance and conduct than a CV can.' },
      { t: 'Safety mindset', d: 'We ask about PPE, manual handling, truck licences and safe working before anyone is put forward.' },
      { t: 'Matched to your shift pattern', d: 'Hours, location and pay are agreed at the start, so candidates are not a surprise on day one.' },
    ],
    candidates: 'If you are looking for production or warehouse work, we will find out what suits you, tell you clearly about the role and pay, and keep you updated after every interview.',
  },
  {
    slug: 'automotive', headline: 'Automotive Recruitment',
    intro: 'Automotive supply chains run to tight quality and delivery standards. We recruit welders, fabricators, assemblers and technicians who can work to that discipline, and we know what employers are asking for.',
    roles: ['MIG/TIG welders and fabricators', 'Assemblers and press operators', 'Quality and inspection technicians', 'Toolmakers', 'Maintenance technicians', 'Production team leaders'],
    why: [
      { t: 'Process discipline', d: 'We look for candidates used to working to procedure, with familiarity with quality standards such as IATF 16949 where the role needs it.' },
      { t: 'Certification checked', d: 'Weld codes and relevant qualifications are confirmed with the candidate before submission.' },
      { t: 'A focused search', d: 'We work to your specification, so you see a small number of strong candidates, not a pile of CVs.' },
    ],
    candidates: 'If you have welding, fabrication or production experience in automotive or similar sectors, we will match you to roles that fit your skills and explain each opportunity honestly.',
  },
];
