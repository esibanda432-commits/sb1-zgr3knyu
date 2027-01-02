export type Job = {
  id: string; ref: string; specialism: string; title: string; location: string;
  pay: string; payMax: number; type: string; posted: string;
  summary: string; responsibilities: string[]; requirements: string[];
};

// EXAMPLE vacancies. Add new roles here and they appear on the home page carousel and the Jobs search page.
export const jobs: Job[] = [
  {
    id: 'production-operative', ref: 'RG-0001', specialism: 'industrial', title: 'Production Operative',
    location: 'West Midlands', pay: '£32,000 - £40,000 per annum', payMax: 40000, type: 'Permanent', posted: '2027-01-02',
    summary: 'A hands-on role on a busy manufacturing site, running and supporting production lines to meet output and quality targets. It suits someone who works at pace, follows procedure and takes pride in consistent, accurate work.',
    responsibilities: [
      'Operate and monitor production equipment to meet daily output targets',
      'Load, unload and feed materials and components to the line',
      'Carry out in-process quality checks and record the results',
      'Pack and label finished product to specification',
      'Keep the work area clean, safe and organised',
      'Follow health and safety procedures and wear the correct PPE',
      'Report faults, defects and safety concerns to the team leader',
    ],
    requirements: [
      'Previous experience in a production, manufacturing or warehouse environment',
      'Able to follow written and verbal instructions and work to a standard',
      'Good attention to detail and basic numeracy',
      'Reliable timekeeping and a willingness to work as part of a team',
      'Forklift licence beneficial but not essential',
    ],
  },
  {
    id: 'cnc-turner', ref: 'RG-0002', specialism: 'manufacturing', title: 'CNC Turner',
    location: 'West Midlands', pay: '£34,000 - £42,000 per annum', payMax: 42000, type: 'Permanent', posted: '2027-01-02',
    summary: 'An experienced CNC turner is needed to set and run CNC lathes producing precision components to drawing. You will be trusted to work independently, hold tolerances and keep machines productive.',
    responsibilities: [
      'Set up and operate CNC lathes and turning centres',
      'Read and interpret engineering drawings',
      'Load, edit and prove programs at the machine control',
      'Select, set and change tooling, managing offsets and tool life',
      'Inspect parts using micrometers, calipers and gauges, and adjust to hold tolerance',
      'Complete first-off and in-process inspection records',
      'Maintain a clean, safe machine and work area',
    ],
    requirements: [
      'Proven experience setting and operating CNC lathes',
      'Experience on Fanuc, Mazak, Haas or similar controls',
      'Confident reading engineering drawings and using precision measuring equipment',
      'Able to work independently and to deadlines',
      'Apprenticeship or NVQ Level 3 in machining or engineering desirable',
    ],
  },
  {
    id: 'mig-tig-welder', ref: 'RG-0003', specialism: 'automotive', title: 'MIG/TIG Welder',
    location: 'Manchester', pay: '£36,000 - £44,000 per annum', payMax: 44000, type: 'Permanent', posted: '2027-01-02',
    summary: 'A skilled welder is needed to fabricate and assemble components for the automotive supply chain. The role calls for consistent weld quality, good drawing knowledge and a disciplined approach to process.',
    responsibilities: [
      'Weld components and assemblies using MIG and TIG processes',
      'Read drawings and weld symbols, and work to the welding procedure',
      'Prepare joints, fit up and tack assemblies',
      'Visually inspect welds and correct defects',
      'Grind and finish welds to specification',
      'Meet the quality and traceability standards of the automotive supply chain',
      'Maintain welding equipment and follow safe working practice',
    ],
    requirements: [
      'Proven MIG and TIG welding experience in steel, with stainless or aluminium an advantage',
      'Current weld certification (for example BS EN ISO 9606-1) is advantageous',
      'Able to read engineering drawings and weld symbols',
      'Background in fabrication, automotive or a similar precision environment',
      'City & Guilds or equivalent in welding desirable',
    ],
  },
];
export const jobById = (id: string) => jobs.find(j => j.id === id);
