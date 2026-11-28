const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const whoWeServe = [
  { title: 'Professional services', blurb: 'Consultancies, accountants, legal and advisory firms.', alt: 'Two colleagues discussing documents at an office desk', image: u('photo-1758518729912-bf3a84c400e0') },
  { title: 'Home services', blurb: 'Trades, installers and repair specialists.', alt: 'Plumber repairing a pipe', image: u('photo-1676210134188-4c05dd172f89') },
  { title: 'Technology & Digital', blurb: 'Software, IT and digital agencies.', alt: 'Developer coding in a workspace', image: u('photo-1549692520-acc6669e2f0c') },
  { title: 'Consumer services', blurb: 'Salons, clinics, fitness and local brands.', alt: 'Barber working in a salon', image: u('photo-1605497788044-5a32c7078486') },
];

export const heroPhotos = [
  'photo-1783446114502-2fb76307066b',
  'photo-1774186184398-1cc2da3d029e',
  'photo-1758691736933-bb0f88fe2e0c',
  'photo-1497366754035-f200968a6e72',
].map(id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1920&q=75`);
