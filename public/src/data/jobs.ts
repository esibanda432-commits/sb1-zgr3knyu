// EXAMPLE vacancies for the mock-up. Replace with real roles (or a feed) before going live.
export type Job = { id: string; specialism: string; title: string; location: string; pay: string; type: string };
export const jobs: Job[] = [
  { id: 'production-operative', specialism: 'industrial', title: 'Production Operative', location: 'West Midlands', pay: '£32,000 - £40,000 per annum', type: 'Permanent' },
  { id: 'cnc-turner', specialism: 'manufacturing', title: 'CNC Turner', location: 'West Midlands', pay: '£34,000 - £42,000 per annum', type: 'Permanent' },
  { id: 'mig-tig-welder', specialism: 'automotive', title: 'MIG/TIG Welder', location: 'Manchester', pay: '£36,000 - £44,000 per annum', type: 'Permanent' },
];
