const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const whoWeServe = [
  { title: 'Professional services', blurb: 'Consultancies, accountants, legal and advisory firms.', alt: 'Two colleagues discussing documents at an office desk', image: u('photo-1758518729912-bf3a84c400e0') },
  { title: 'Home services', blurb: 'Trades, installers and repair specialists.', alt: 'Plumber repairing a pipe', image: u('photo-1676210134188-4c05dd172f89') },
  { title: 'Technology & Digital', blurb: 'Software, IT and digital agencies.', alt: 'Developer coding in a workspace', image: u('photo-1549692520-acc6669e2f0c') },
  { title: 'Consumer services', blurb: 'Clinics, healthcare and ecommerce brands.', alt: 'Doctor speaking with a patient in a clinic', image: u('photo-1631217868264-e5b90bb7e133') },
];
