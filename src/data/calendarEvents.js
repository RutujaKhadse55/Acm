export const ACADEMIC_YEAR = '2026 – 2027';

export const CALENDAR_MONTHS = [
  { key: '2026-07', label: 'July 2026', short: 'Jul 2026', year: 2026, monthIndex: 6, semester: 'Semester I' },
  { key: '2026-08', label: 'August 2026', short: 'Aug 2026', year: 2026, monthIndex: 7, semester: 'Semester I' },
  { key: '2026-09', label: 'September 2026', short: 'Sep 2026', year: 2026, monthIndex: 8, semester: 'Semester I' },
  { key: '2027-03', label: 'March 2027', short: 'Mar 2027', year: 2027, monthIndex: 2, semester: 'Semester II' },
];

export const ACADEMIC_CALENDAR_EVENTS = [
  {
    id: 'sem1-1',
    num: 1,
    semester: 'Semester I',
    title: 'Agentic AI Session',
    dateLabel: '28 July 2026',
    monthLabel: 'July',
    monthKey: '2026-07',
    day: 28,
    category: 'AI & Agents',
    accent: '#38bdf8',
    location: 'JSPM RSCOE, Pune',
    summary:
      'Interactive technical session exploring autonomous AI agents, tool calling, memory architectures, and real-world agentic workflows.',
  },
  {
    id: 'sem1-2',
    num: 2,
    semester: 'Semester I',
    title: 'Build Your First AI Agent with Gemini 3',
    dateLabel: '8 August 2026',
    monthLabel: 'August',
    monthKey: '2026-08',
    day: 8,
    category: 'Hands-On Workshop',
    accent: '#a78bfa',
    location: 'JSPM RSCOE, Pune',
    summary:
      'Step-by-step hands-on workshop where students design, prompt, and deploy their own AI agent powered by Gemini 3.',
  },
  {
    id: 'sem1-3',
    num: 3,
    semester: 'Semester I',
    title: 'Hackathon Awareness',
    dateLabel: '24 August 2026',
    monthLabel: 'August',
    monthKey: '2026-08',
    day: 24,
    category: 'ACM Member Led',
    accent: '#f472b6',
    location: 'JSPM RSCOE, Pune',
    summary:
      'Conducted by ACM RSCOE members to guide students on hackathon ideation, team formation, rapid prototyping, and jury pitching.',
  },
  {
    id: 'sem1-4',
    num: 4,
    semester: 'Semester I',
    title: 'Pradyot 4.0',
    dateLabel: '26 September 2026',
    monthLabel: 'September',
    monthKey: '2026-09',
    day: 26,
    category: 'Annual Symposium',
    accent: '#fbbf24',
    location: 'JSPM RSCOE, Pune',
    summary:
      "Fourth edition of ACM RSCOE's flagship technical symposium featuring competitions, showcases, and expert sessions.",
  },
  {
    id: 'sem2-1',
    num: 1,
    semester: 'Semester II',
    title: 'Logica 4.0',
    dateLabel: 'March 2027',
    monthLabel: 'March',
    monthKey: '2027-03',
    day: null,
    category: 'Flagship Contest',
    accent: '#38bdf8',
    location: 'JSPM RSCOE, Pune',
    summary:
      'ACM RSCOE’s signature logic, aptitude, and algorithmic problem-solving battle returning in March 2027.',
  },
];
