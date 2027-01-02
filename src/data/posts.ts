export type Block = { h?: string; p?: string; ul?: string[] };
export type Post = {
  slug: string; title: string; category: string; date: string; read: string; excerpt: string;
  photo: string[]; blocks: Block[]; sources: { label: string; url: string }[];
};
import { PHOTOS } from './photos';

export const posts: Post[] = [
  {
    slug: 'ai-in-recruitment', title: 'AI in recruitment: where it helps and where people still matter',
    category: 'Recruitment', date: 'January 2027', read: '4 min read',
    excerpt: 'Recruiters are adopting AI quickly. The UK regulator has already found problems in some tools. What employers and candidates should know.',
    photo: PHOTOS.ai,
    blocks: [
      { p: 'AI is now part of everyday recruitment. In a September 2025 LinkedIn survey of 1,000 talent acquisition professionals in the UK and US, 66% said AI helps them spend more time as a strategic talent adviser and 64% said it improves candidate experience. 45% feared their team would fall behind competitors if they did not build AI skills within a year.' },
      { h: 'Where AI helps', ul: ['Drafting job adverts and outreach messages', 'Scheduling interviews and answering routine candidate questions', 'Summarising notes so consultants spend more time talking to people'] },
      { h: 'Where it needs scrutiny', p: 'In November 2024 the Information Commissioner\u2019s Office (ICO) published the outcome of its audits of AI recruitment tools and made almost 300 recommendations. It found some tools allowed recruiters to filter out candidates with certain protected characteristics, some inferred gender and ethnicity from names, and some collected far more personal data than necessary and kept it indefinitely. The providers accepted or partially accepted every recommendation.' },
      { h: 'What employers should do', ul: ['Ask any AI provider how the tool avoids bias and how often it is tested', 'Collect only the candidate data you need and be clear how long you keep it', 'Tell candidates when AI is used, and keep a person responsible for every hiring decision'] },
      { h: 'What candidates should do', p: 'Write clear, specific CVs that describe the skills and equipment you have used, since software and people both respond to plain detail. If you believe a decision was unfair, you can ask the employer how your data was used.' },
      { h: 'Our view', p: 'At Renvra Group, technology supports the work but does not replace it. Every candidate we put forward has been spoken to, and every decision is made by a person.' },
    ],
    sources: [
      { label: 'ICO: intervention into AI recruitment tools (Nov 2024)', url: 'https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/11/ico-intervention-into-ai-recruitment-tools-leads-to-better-data-protection-for-job-seekers' },
      { label: 'LinkedIn: talent acquisition AI survey (Oct 2025)', url: 'https://news.linkedin.com/2025/how-can-businesses-close-the-ai-adoption-gap--start-with-your-re' },
    ],
  },
  {
    slug: 'get-the-most-out-of-your-team', title: 'How to get the most out of your team',
    category: 'Employers', date: 'January 2027', read: '4 min read',
    excerpt: 'Gallup\u2019s research shows managers shape engagement more than any policy. Five practical habits backed by the data.',
    photo: PHOTOS.celebrate,
    blocks: [
      { p: 'Engagement is a performance issue, not a perk. Gallup\u2019s 2025 global workplace research found only 20% of employees are engaged, and estimates the lost productivity at about $10 trillion, or 9% of global GDP. Manager engagement fell from 27% to 22% in a year.' },
      { h: 'Managers make the difference', p: 'Gallup estimates that managers account for at least 70% of the variance in engagement across business units. Its 2024 analysis of 3.35 million employees found that top-quartile engagement teams had 23% higher profitability, 78% lower absenteeism and, in low-turnover organisations, 51% lower turnover than bottom-quartile teams.' },
      { h: 'Five habits that work', ul: ['Set clear expectations for each role, including what good looks like', 'Hold short, regular one-to-ones rather than annual reviews', 'Recognise good work specifically and promptly', 'Give people the tools, training and time to do the job properly', 'Map skills across the team so development is planned, not left to chance'] },
      { h: 'On the shop floor', p: 'In manufacturing and engineering teams, the same habits show up as tidy shift handovers, a skills matrix that supports cross-training, and supervisors who are trained to lead as well as to do the work.' },
      { h: 'If you are job hunting', p: 'Ask how your potential manager runs one-to-ones and how the team develops skills. The answers tell you more about the job than the advert does.' },
    ],
    sources: [
      { label: 'Gallup: global employee engagement (State of the Global Workplace, 2025 data)', url: 'https://www.gallup.com/workplace/708071/global-employee-engagement-continues-decline.aspx' },
      { label: 'Gallup: managers account for at least 70% of the variance in engagement', url: 'https://news.gallup.com/businessjournal/182792/managers-account-variance-employee-engagement.aspx' },
      { label: 'Gallup: Q12 meta-analysis (2024)', url: 'https://www.gallup.com/workplace/321725/gallup-q12-meta-analysis-2024.aspx' },
    ],
  },
  {
    slug: 'culture-and-retention', title: 'Why culture is the foundation of retention',
    category: 'Employers', date: 'January 2027', read: '4 min read',
    excerpt: 'A study of 34 million employee profiles found culture predicts who leaves far better than pay. What that means for employers and job seekers.',
    photo: PHOTOS.colleagues,
    blocks: [
      { p: 'Pay matters, but it is not what keeps people. MIT Sloan Management Review analysed 34 million online employee profiles and more than 1.4 million Glassdoor reviews. It found that a toxic corporate culture was 10.4 times more powerful than compensation in predicting a company\u2019s attrition rate relative to its industry. Compensation ranked 16th among the topics that predicted turnover.' },
      { h: 'What makes a culture toxic', p: 'The researchers linked it most strongly to three things: failure to promote diversity, equity and inclusion, workers feeling disrespected, and unethical behaviour.' },
      { h: 'Why it matters now', p: 'Replacing people is hard. In CIPD\u2019s 2024 survey of 2,009 UK employers, 37% reported hard-to-fill vacancies. Gallup\u2019s 2024 analysis also found that highly engaged teams had 21% lower turnover in high-turnover organisations and 51% lower in low-turnover ones.' },
      { h: 'What employers can do', ul: ['Ask leavers and stayers the same questions and act on the answers', 'Treat respect as a management standard, with consequences', 'Recognise performance openly and consistently', 'Give people predictable schedules and real routes to move sideways or up'] },
      { h: 'What candidates can ask', ul: ['How does the team handle mistakes?', 'What has changed here because of staff feedback?', 'How long do people usually stay, and where do they go next?'] },
    ],
    sources: [
      { label: 'MIT Sloan Management Review: Toxic culture is driving the Great Resignation', url: 'https://sloanreview.mit.edu/article/toxic-culture-is-driving-the-great-resignation/' },
      { label: 'CIPD: Resourcing and talent planning 2024 press release', url: 'https://www.cipd.org/uk/about/press-releases/new-focus-on-upskilling-needed-as-staff-turnover-and-vacancies-set-to-decline/' },
      { label: 'Gallup: Q12 meta-analysis (2024)', url: 'https://www.gallup.com/workplace/321725/gallup-q12-meta-analysis-2024.aspx' },
    ],
  },
  {
    slug: 'build-an-inclusive-workplace', title: 'Practical steps to build an inclusive workplace',
    category: 'Employers', date: 'January 2027', read: '5 min read',
    excerpt: 'Inclusion is a legal duty and a hiring advantage. Six steps employers can take now, grounded in McKinsey, Acas and official UK data.',
    photo: PHOTOS.team,
    blocks: [
      { p: 'McKinsey\u2019s 2023 study of 1,265 companies in 23 countries found that companies in the top quartile for gender diversity on executive teams were 39% more likely to outperform on profitability than those in the bottom quartile, and the same gap applied for ethnic diversity. This is a correlation, not proof of cause, and McKinsey stresses that diversity has most impact within a culture of inclusion and belonging.' },
      { h: 'Why it is a hiring issue', p: 'The UK disability employment gap was 29.4 percentage points in April to June 2026 (53% of disabled people in work, against 82.4% of non-disabled people). Employers who recruit inclusively reach talent others miss.' },
      { h: 'Six steps to take', ul: ['Write adverts around the skills and outcomes the job needs, and remove requirements that are not essential', 'Use the same structured questions and scoring for every candidate', 'Offer reasonable adjustments for applications and interviews, and ask what is needed', 'Do not ask about health or disability before shortlisting or offer, unless an exception applies', 'Keep equality monitoring forms separate from applications so decision-makers never see them', 'Review who applies, who is hired and who stays, then act on the gaps'] },
      { h: 'What the law requires', p: 'Under the Equality Act 2010 it is unlawful to discriminate because of age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex or sexual orientation. Employers must make reasonable adjustments for disabled applicants and interviewees.' },
      { h: 'For candidates', p: 'You can ask for adjustments at any stage, and you do not have to disclose more than the process needs. A good employer will welcome the question.' },
    ],
    sources: [
      { label: 'McKinsey: Diversity Matters Even More (2023)', url: 'https://www.mckinsey.com/featured-insights/diversity-and-inclusion/diversity-matters-even-more-the-case-for-holistic-impact' },
      { label: 'GOV.UK: The employment of disabled people 2026', url: 'https://www.gov.uk/government/statistics/the-employment-of-disabled-people-2026/the-employment-of-disabled-people-2026' },
      { label: 'Acas: Follow discrimination law when recruiting', url: 'https://www.acas.org.uk/recruitment/follow-discrimination-law' },
    ],
  },
];
export const postBySlug = (s: string) => posts.find(p => p.slug === s);
