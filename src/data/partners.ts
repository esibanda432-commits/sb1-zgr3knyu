// Partner logos for the homepage carousel.
// Files live in /public/logos as white-on-transparent PNGs.
// `height` balances visual weight (square marks sit taller than wide wordmarks).
export type Partner = { name: string; logo: string; height: number; row: 'top' | 'bottom' };

export const partners: Partner[] = [
  { name: 'SCA Business Consultancy', logo: '/logos/sca-consultancy.png', height: 44, row: 'top' },
  { name: 'Tenable Business Support', logo: '/logos/tenable-business-support.png', height: 40, row: 'top' },
  { name: 'Call Cafe', logo: '/logos/call-cafe.png', height: 56, row: 'top' },
  { name: 'Moorcroft Consultants', logo: '/logos/moorcroft-consultants.png', height: 36, row: 'top' },
  { name: 'Prism Data', logo: '/logos/prism-data.png', height: 52, row: 'top' },
  { name: 'SGS Security', logo: '/logos/sgs-security.png', height: 40, row: 'bottom' },
  { name: 'Re-Roofs Direct', logo: '/logos/re-roofs-direct.png', height: 40, row: 'bottom' },
  { name: 'Boiler Install 4 You', logo: '/logos/boiler-install-4-you.png', height: 36, row: 'bottom' },
  { name: 'WRT', logo: '/logos/wrt.png', height: 54, row: 'bottom' },
  { name: 'Swift Heat', logo: '/logos/swift-heat.png', height: 42, row: 'bottom' },
  { name: 'The Cancer Conversation', logo: '/logos/the-cancer-conversation.png', height: 54, row: 'bottom' },
];

