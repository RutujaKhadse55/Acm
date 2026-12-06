import { ACADEMIC_CALENDAR_EVENTS } from './calendarEvents.js';
import { ACHIEVEMENTS_DATA } from './achievementsData.js';
import { ALUMNI_DATA } from './alumniData.js';

const hasWord = (q, words) =>
  words.some((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(q));

function getAchievementStats() {
  const total = ACHIEVEMENTS_DATA.length;
  const hackathons = ACHIEVEMENTS_DATA.filter((a) =>
    a.tags.some((t) => t.toLowerCase().includes('hackathon')) ||
    a.title.toLowerCase().includes('hackathon') ||
    a.title.toLowerCase().includes('she solves') ||
    a.title.toLowerCase().includes('craftverse') ||
    a.title.toLowerCase().includes('genesis')
  );
  const firsts = ACHIEVEMENTS_DATA.filter((a) => /1st|winner/i.test(a.badge));
  const seconds = ACHIEVEMENTS_DATA.filter((a) => /2nd/i.test(a.badge));
  const thirds = ACHIEVEMENTS_DATA.filter((a) => /3rd/i.test(a.badge));
  return { total, hackathonCount: hackathons.length, firsts, seconds, thirds };
}

const ENTITY_LOOKUPS = [
  {
    match: (q) => /\b(indiapreneur)\b/i.test(q),
    reply: () => ({
      text:
        'Team INDIAPRENEUR (Harshal Borse, Bhim Rathod, Harshal Mahajan, Kunal P Patil) has won 3 major hackathon podiums in 2026:\n\n' +
        '• 1st Prize — GEN-AI Hackathon 2026 (National Level)\n' +
        '• 2nd Prize — Versanix Hackathon 2026 (VIIT, with direct internship opportunity)\n' +
        '• 2nd Prize — Global SDG + AI Hackathon 2026 (Bharati Vidyapeeth)',
      links: [{ label: 'View Achievements', to: '/achievements' }],
    }),
  },
  {
    match: (q) => /\b(dominator)\b/i.test(q),
    reply: () => ({
      text:
        'Team DOMINATOR (Yuvraj Kadam, Nimisha Joshi, Dhruv Patil, Khushi Patil) won:\n\n' +
        '• 1st Rank — SDG AI Hackathon 2026 (Bharati Vidyapeeth COE, Pune)\n' +
        '• 2nd Rank — CraftVerse 2.0 (National-Level Hackathon at PCCOE Ravet, ₹15,000 prize)',
      links: [{ label: 'View Achievements', to: '/achievements' }],
    }),
  },
  {
    match: (q) => /\b(herrhythm)\b/i.test(q),
    reply: () => ({
      text:
        'Team HerRhythm (Rutuja Khadse, Sanika Dange, Snehal Kalkote, Pooja Aadmane) won 1st Place at She Solves 3.0 hosted by PCCOE Nigdi, Pune, earning a ₹8,000 cash prize.',
      links: [{ label: 'View Achievements', to: '/achievements' }],
    }),
  },
  {
    match: (q) => /\b(synapse)\b/i.test(q),
    reply: () => ({
      text:
        "Team SYNAPSE (Yash Pakhale, Adesh Singh, Ayush Shelar, Shraddha Khapale) secured 2nd Place at GENESIS 2026, a state-level hackathon hosted by JSPM's RSCOE across 3 competitive rounds.",
      links: [{ label: 'View Achievements', to: '/achievements' }],
    }),
  },
  {
    match: (q) => /\b(seema|kedar)\b/i.test(q),
    reply: () => ({
      text:
        'Dr. Seema Kedar is the Head of Department (HOD) of Computer Engineering at JSPM RSCOE and mentors the ACM RSCOE Student Chapter alongside Faculty Coordinator Prof. Ashwini Bhosale.',
      links: [{ label: 'Meet the Team', to: '/team' }],
    }),
  },
  {
    match: (q) => /\b(ashwini|bhosale)\b/i.test(q),
    reply: () => ({
      text:
        'Prof. Ashwini Bhosale is the Faculty Coordinator of the ACM RSCOE Student Chapter in the Department of Computer Engineering.',
      links: [{ label: 'Meet the Team', to: '/team' }],
    }),
  },
];

const KNOWLEDGE_ENTRIES = [
  {
    id: 'achievements-hackathons-won',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['won', 'win', 'winner', 'winners', 'victory', 'victories', 'prize', 'prizes', 'rank', 'podium', 'achievement', 'achievements', 'award', 'awards'])) {
        score += 7;
      }
      if (hasWord(q, ['how many', 'count', 'total', 'number']) && hasWord(q, ['hackathon', 'hackathons', 'prize', 'prizes', 'award', 'awards', 'win', 'won', 'achievement', 'achievements'])) {
        score += 8;
      }
      if (hasWord(q, ['hackathon', 'hackathons']) && !hasWord(q, ['awareness', 'travel', 'traveled', 'travelled', 'outside', 'calendar', 'upcoming'])) {
        score += 5;
      }
      return score;
    },
    reply: () => {
      const stats = getAchievementStats();
      const lines = ACHIEVEMENTS_DATA.map(
        (a) => `• ${a.title} (${a.college}) — ${a.project}`
      ).join('\n');

      return {
        text:
          `ACM RSCOE members have achieved ${stats.total} major competition victories (${stats.hackathonCount} hackathons + COEP MindSpark'26 Webscape), plus the national ACM India Outstanding Emerging Chapter Award 2022:\n\n` +
          `🥇 1st Prize / 1st Rank: ${stats.firsts.length} wins\n` +
          `🥈 2nd Prize / 2nd Rank: ${stats.seconds.length} podiums\n` +
          `🥉 3rd Prize: ${stats.thirds.length} podium\n\n` +
          `Full list:\n${lines}`,
        links: [{ label: 'View All Achievements', to: '/achievements' }],
      };
    },
  },
  {
    id: 'upcoming-calendar',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['upcoming', 'calendar', 'schedule', 'semester', '2026', '2027', 'next'])) score += 5;
      if (/when\s+(is|are|will)/i.test(q)) score += 4;
      if (/agentic|gemini|hackathon awareness|pradyot\s*4|logica\s*4/i.test(q)) score += 7;
      return score;
    },
    reply: (q) => {
      const specific = ACADEMIC_CALENDAR_EVENTS.find((ev) => {
        const lower = ev.title.toLowerCase();
        if (q.includes('agentic') && lower.includes('agentic')) return true;
        if ((q.includes('gemini') || q.includes('first ai agent')) && lower.includes('gemini')) return true;
        if (q.includes('awareness') && lower.includes('awareness')) return true;
        if (q.includes('pradyot 4') && lower.includes('pradyot 4.0')) return true;
        if (q.includes('logica 4') && lower.includes('logica 4.0')) return true;
        return false;
      });

      if (specific) {
        return {
          text: `${specific.title} (${specific.semester}) is scheduled for ${specific.dateLabel} (Month: ${specific.monthLabel}) at ${specific.location}.\n\n${specific.summary}`,
          links: [{ label: 'Open Event Calendar', to: '/calendar' }],
        };
      }

      const lines = ACADEMIC_CALENDAR_EVENTS.map(
        (ev) => `• ${ev.semester} #${ev.num}: ${ev.title} — ${ev.dateLabel}`
      ).join('\n');

      return {
        text: `Here is the ACM RSCOE Academic Calendar (2026 – 2027) (${ACADEMIC_CALENDAR_EVENTS.length} scheduled events):\n\n${lines}`,
        links: [{ label: 'View Visual Calendar', to: '/calendar' }],
      };
    },
  },
  {
    id: 'travel-external',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['travel', 'traveled', 'travelled', 'outside', 'away', 'intercollege', 'inter-college', 'colleges', 'venues'])) score += 8;
      if (/where did acm|other college/i.test(q)) score += 7;
      if (/nmiet|talegaon|viit|bharati|pccoe|coep|mindspark|craftverse|versanix|she solves|data axel/i.test(q)) score += 7;
      return score;
    },
    reply: () => ({
      text:
        "ACM RSCOE teams actively travel across Pune and national venues for hackathons and tech competitions:\n\n" +
        "• NMIET Talegaon (2026): 1st Prize — 48-Hr Innovators Hackathon (Shikha)\n" +
        "• VIIT Pune (2026): 2nd Prize — Versanix Hackathon (Team INDIAPRENEUR)\n" +
        "• Bharati Vidyapeeth COE, Pune (2026): 2nd Prize — Global SDG + AI Hackathon (Team INDIAPRENEUR) & 1st Rank — SDG AI Hackathon (Team DOMINATOR)\n" +
        "• PCCOE Nigdi, Pune (2026): 1st Place — She Solves 3.0 (Team HerRhythm)\n" +
        "• PCCOE Ravet, Pune (2026): 2nd Rank — CraftVerse 2.0 (Team DOMINATOR)\n" +
        "• COEP Technological University (2026): 3rd Prize — Webscape, MindSpark'26 (Balwant Baswade)\n" +
        "• Data Axel (2026): 2nd Prize — Logic Loop Hackathon (Harshal Borse & team)",
      links: [{ label: 'Explore Achievements', to: '/achievements' }],
    }),
  },
  {
    id: 'past-events',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['past', 'previous', 'hosted', 'happen', 'happened', 'history', '2023', '2024', '2025'])) score += 5;
      if (/vibe check|logica 5|logica 2|pradyot 2|techexplore|uipath|trinity|figma|induction|freshman|children|ganapati|meet and greet|expert session|genesis/i.test(q)) score += 7;
      if (hasWord(q, ['events']) && hasWord(q, ['how many', 'list', 'all'])) score += 4;
      return score;
    },
    reply: () => ({
      text:
        "ACM RSCOE has hosted 15+ major campus events at JSPM RSCOE, Pune:\n\n" +
        "• 2026: Vibe Check Arena (3 Feb 2026), Logica 5.0, GENESIS 2026\n" +
        "• 2025: TechExplore, Meet & Greet (Alumni Meetup), Expert Session\n" +
        "• 2024: Pradyot 2.0, FY Induction, Figma Workshop, Freshman Session, Children's Day Outreach (Nov 2024)\n" +
        "• 2023: Logica 2.0, Pradyot, UIPath RPA Workshop, Trinity (3-stage sprint), Ganapati Celebration",
      links: [{ label: 'Browse All Events', to: '/events' }],
    }),
  },
  {
    id: 'winter-summer-school',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['winter', 'summer', 'school', 'schools', 'selected', 'scholars'])) score += 8;
      return score;
    },
    reply: () => ({
      text:
        "7 ACM RSCOE students were selected for the 2026 ACM India Winter & Summer Schools:\n\n" +
        "❄️ Winter School 2026:\n" +
        "• Shikha Singh — AI-Infused Software Engineering: Research and Practice (Women Only)\n" +
        "• Harshal Borse — Agentic AI: Data, Memory, and Systems for Autonomous AI (Members Only)\n" +
        "• Shreyash Magar — Trustworthy Scientific Machine Learning\n" +
        "• Vivek Dalimbkar — Agentic AI: Data, Memory, and Systems for Autonomous AI (Members Only)\n\n" +
        "☀️ Summer School 2026:\n" +
        "• Rutuja Khadse — Systems for M (Women Only)\n" +
        "• Yuvraj Kadam — Natural Language Models for Language Technology Development\n" +
        "• Shivani Suryawanshi — Symmetric Key Cryptography",
      links: [{ label: 'Open Schools Page', to: '/schools' }],
    }),
  },
  {
    id: 'alumni-placements',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['alumni', 'placed', 'placement', 'placements', 'company', 'companies', 'accenture', 'tcs', 'ey', 'sulzer', 'rebind', 'ambiguity', 'sde'])) score += 8;
      return score;
    },
    reply: () => {
      const lines = ALUMNI_DATA.map(
        (a) => `• ${a.name}${a.company ? ` (${a.company})` : ''} — ${a.achievement}`
      ).join('\n');
      return {
        text: `ACM RSCOE Alumni Network (${ALUMNI_DATA.length} featured alumni):\n\n${lines}`,
        links: [{ label: 'Visit Alumni Page', to: '/alumni' }],
      };
    },
  },
  {
    id: 'team-leadership',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['hod', 'faculty', 'coordinator', 'president', 'vice-president', 'treasurer', 'secretary', 'leads', 'committee', 'leadership'])) score += 8;
      if (/who\s+(is|are)\s+(the\s+)?(hod|team|head|heads|president|faculty|members)/i.test(q)) score += 7;
      if (hasWord(q, ['team']) && !hasWord(q, ['hackathon', 'won', 'win', 'indiapreneur', 'dominator', 'synapse', 'herrhythm'])) score += 4;
      return score;
    },
    reply: () => ({
      text:
        "ACM RSCOE Leadership & Core Team:\n\n" +
        "• HOD (Computer Engineering): Dr. Seema Kedar\n" +
        "• Faculty Coordinator: Prof. Ashwini Bhosale\n" +
        "• President: Harshal Borase | Vice-President: Shikha Singh\n" +
        "• Treasurer: Vivek Dalimbkar | Secretary: Prachi Zodage\n" +
        "• Team Heads: Rutuja Khadse (Web), Nimisha Joshi (Design), Swarali Narwade (PR), Shreyas Magar (Event Mgmt), Tejas Gokhale (Video Editing), Shivani Suryawanshi (AI/ML), Roshani Patil (Android), Pratik Shrishrimal (Sponsorship), Yuvraj Kadam (Social Media)",
      links: [{ label: 'Meet the Team', to: '/team' }],
    }),
  },
  {
    id: 'blogs-insights',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['blog', 'blogs', 'article', 'articles', 'github', 'git', 'ml', 'android', 'intel', 'openvino', 'insight', 'insights'])) score += 7;
      if (/hackathon awareness/i.test(q) && !/when|date/i.test(q)) score += 6;
      return score;
    },
    reply: () => ({
      text:
        "ACM RSCOE publishes 6 detailed student-written Technical Blogs & Chapter Insights:\n\n" +
        "• Blogs: Git & GitHub CI Workflows (Rutuja Khadse), Applied ML Pipelines (Shivani Suryawanshi), Android Jetpack Compose (Roshani Patil), Intel Edge AI & OpenVINO (Shreyas Magar), Scalable System Design APIs (Vivek Dalimbkar), and Figma-to-React Design Systems (Nimisha Joshi).\n" +
        "• Insights: Features our member-led Hackathon Awareness drive, ACM Spirit, ACM Culture, and Senior–Junior Family mentorship.",
      links: [
        { label: 'Read Technical Blogs', to: '/blogs' },
        { label: 'Open Chapter Insights', to: '/insights' },
      ],
    }),
  },
  {
    id: 'about-location-join',
    matchScore: (q) => {
      let score = 0;
      if (hasWord(q, ['where', 'location', 'map', 'maps', 'address', 'tathawade', 'reach', 'contact', 'email', 'join', 'apply', 'membership', 'about', 'directions'])) score += 6;
      if (/what is acm|how to join/i.test(q)) score += 6;
      return score;
    },
    reply: () => ({
      text:
        "About ACM RSCOE Student Chapter:\n\n" +
        "• Campus: JSPM's Rajarshi Shahu College of Engineering (RSCOE), Ashok Nagar, Tathawade, Pimpri-Chinchwad, Pune, Maharashtra 411033.\n" +
        "• Recognition: Honored with the ACM India Outstanding Emerging Chapter Award 2022.\n" +
        "• Email: acm@rscoe.edu.in\n" +
        "• Want to join? Submit your application on the Join Chapter page!",
      links: [
        { label: 'View Campus Map', to: '/#reach-us' },
        { label: 'Join ACM RSCOE', to: '/apply' },
      ],
    }),
  },
];

export const QUICK_PROMPTS = [
  'How many hackathons have ACM members won?',
  'When are the 2026–2027 upcoming events?',
  'Where did ACM RSCOE travel for hackathons?',
  'Who got selected for Winter & Summer School?',
  'Who is the HOD and Core Team?',
  'Where is JSPM RSCOE Tathawade located?',
];

export function getChatbotReply(rawInput) {
  const q = rawInput.trim().toLowerCase();
  if (!q) {
    return {
      text: 'Ask me anything about ACM RSCOE — hackathon wins, upcoming events, travel, Winter/Summer schools, alumni, team members, blogs, or our Tathawade campus!',
      links: [],
    };
  }

  if (/^(hi|hello|hey|namaste|good morning|good evening)\b/i.test(q)) {
    return {
      text:
        'Hello! 👋 I am the ACM RSCOE Assistant. Ask me about our hackathon wins, 2026–2027 Academic Calendar, external hackathon travels, Winter & Summer School scholars, alumni, technical blogs, team leadership, or how to reach JSPM RSCOE Tathawade!',
      links: [
        { label: 'Event Calendar', to: '/calendar' },
        { label: 'Achievements', to: '/achievements' },
        { label: 'Join Chapter', to: '/apply' },
      ],
    };
  }

  // Check exact team/person entities first unless user is clearly asking for an aggregate count
  if (!hasWord(q, ['how many', 'count', 'all', 'total'])) {
    for (const entity of ENTITY_LOOKUPS) {
      if (entity.match(q)) {
        return entity.reply();
      }
    }
  }

  let best = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_ENTRIES) {
    const score = entry.matchScore(q);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 4) {
    return best.reply(q);
  }

  return {
    text:
      'I can help with anything about ACM RSCOE (JSPM RSCOE, Tathawade)! Try asking:\n' +
      '• "How many hackathons have ACM members won?"\n' +
      '• "When is Agentic AI Session or Pradyot 4.0?"\n' +
      '• "Where did ACM RSCOE travel for hackathons?"\n' +
      '• "Who was selected for ACM Winter & Summer School 2026?"\n' +
      '• "Who are our placed alumni?"\n' +
      '• "Who is the HOD and Core Team?"',
    links: [
      { label: 'Achievements', to: '/achievements' },
      { label: 'Calendar', to: '/calendar' },
      { label: 'Schools', to: '/schools' },
      { label: 'Alumni', to: '/alumni' },
    ],
  };
}
