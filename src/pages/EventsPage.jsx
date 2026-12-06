import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EventDetailsModal from '../components/EventDetailsModal';
import { Link } from 'react-router-dom';

// ─── Event Data ────────────────────────────────────────────────────────────────
const RAW_EVENTS = [
  {
    id: 1,
    title: 'Logica 2.0',
    subtitle: 'Flagship Logic, Aptitude & Algorithmic Problem-Solving Competition',
    date: '2023',
    location: 'JSPM RSCOE, Pune',
    format: 'Multi-Round Coding & Logic Contest',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'Logica 2.0 is ACM RSCOE\'s flagship logic and problem-solving competition, challenging participants with intricate puzzles, algorithmic thinking rounds, and real-world coding scenarios. A high-energy event that tests both creativity and technical depth.',
    detailedSummary:
      'Designed to sharpen analytical thinking beyond textbook syntax, Logica 2.0 brought together problem-solvers across departments for progressive rounds combining brainteasers, debugging sprints, and competitive coding challenges.',
    highlights: [
      'Progressive rounds testing logical reasoning, puzzle decoding, and algorithmic efficiency',
      'Time-bound problem-solving atmosphere built to mirror real technical interviews',
      'Active participation from aspiring coders and engineering students across campus',
    ],
    topics: ['Algorithms', 'Logical Reasoning', 'Problem Solving', 'Coding'],
    image: '/Images/Logica2.0/Logica1.jpg',
    gallery: [
      '/Images/Logica2.0/Logica1.jpg',
      '/Images/Logica2.0/Logica2.jpg',
      '/Images/Logica2.0/Logica3.jpg',
      '/Images/Logica2.0/Logica4.jpg',
      '/Images/Logica2.0/Logica5.jpg',
      '/Images/Logica2.0/Logica6.jpg',
      '/Images/Logica2.0/Logica7.jpg',
    ],
    link: '#',
    tag: 'Competition',
  },
  {
    id: 2,
    title: 'Pradyot',
    subtitle: 'Annual Technical Symposium & Inter-College Showcase',
    date: '2023',
    location: 'JSPM RSCOE, Pune',
    format: 'Technical Symposium',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'Pradyot is ACM RSCOE\'s annual technical symposium — a celebration of innovation, engineering, and student talent. Packed with workshops, project exhibitions, expert talks, and exciting inter-college competitions across multiple domains.',
    detailedSummary:
      'Pradyot created a vibrant platform where student builders presented prototypes, competed in technical tracks, and engaged directly with peers and mentors on emerging engineering practices.',
    highlights: [
      'Student project exhibitions highlighting practical software and engineering builds',
      'Expert talks and interactive technical tracks spanning multiple computing domains',
      'Inter-college competitive spirit celebrating creativity and teamwork',
    ],
    topics: ['Symposium', 'Project Expo', 'Tech Talks', 'Competitions'],
    image: '/Images/Pradyot/Pradyot1.jpg',
    gallery: [
      '/Images/Pradyot/Pradyot1.jpg',
      '/Images/Pradyot/Pradyot2.jpg',
      '/Images/Pradyot/Pradyot3.jpg',
      '/Images/Pradyot/Pradyot4.jpg',
      '/Images/Pradyot/Pradyot5.jpg',
    ],
    link: '#',
    tag: 'Symposium',
  },
  {
    id: 3,
    title: 'Pradyot 2.0',
    subtitle: 'Expanded Second Edition of ACM RSCOE\'s Flagship Symposium',
    date: '2024',
    location: 'JSPM RSCOE, Pune',
    format: 'Annual Tech Symposium & Showcase',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'The second edition of Pradyot returned bigger and bolder, featuring expanded competition tracks, a dedicated project showcase arena, and guest lectures from industry professionals. A landmark event on the RSCOE academic calendar.',
    detailedSummary:
      'Building on the success of its inaugural edition, Pradyot 2.0 elevated the scale with curated industry sessions, live project demonstrations, and high-energy technical contests.',
    highlights: [
      'Dedicated project showcase arena spotlighting student-built innovations',
      'Guest lectures from industry professionals sharing real-world engineering insights',
      'Expanded multi-track competitions across software, logic, and design',
    ],
    topics: ['Innovation', 'Industry Talks', 'Project Showcase', 'Symposium'],
    image: '/Images/Pradyot_2.0/pradyot_2.0.png',
    gallery: [
      '/Images/Pradyot_2.0/pradyot_2.0.png',
      '/Images/Pradyot_2.0/1.jpg',
      '/Images/Pradyot_2.0/2.jpg',
      '/Images/Pradyot_2.0/3.jpg',
      '/Images/Pradyot_2.0/4.jpg',
      '/Images/Pradyot_2.0/5.jpg',
      '/Images/Pradyot_2.0/6.jpg',
      '/Images/Pradyot_2.0/7.jpg',
    ],
    link: '#',
    tag: 'Symposium',
  },
  {
    id: 4,
    title: 'UIPath Workshop',
    subtitle: 'Hands-On Robotic Process Automation (RPA) Bootcamp',
    date: '2023',
    location: 'FY Seminar Hall, RSCOE',
    format: 'Hands-On Technical Workshop',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'A hands-on RPA (Robotic Process Automation) workshop powered by UIPath, teaching students to automate repetitive workflows, build bots, and explore enterprise automation tools. Participants left with real project experience and industry certificates.',
    detailedSummary:
      'Students learned the foundations of Robotic Process Automation step-by-step inside UIPath Studio — designing automated workflows, handling data extraction, and testing live software bots during guided lab exercises.',
    highlights: [
      'Live guided automation workflow creation using UIPath Studio',
      'Practical use cases demonstrating enterprise RPA and bot orchestration',
      'Hands-on project experience with industry-recognized participation certificates',
    ],
    topics: ['RPA', 'UIPath', 'Automation', 'Workflows'],
    image: '/Images/UIPath/ui1.jpg',
    gallery: [
      '/Images/UIPath/ui1.jpg',
      '/Images/UIPath/ui2.jpg',
      '/Images/UIPath/ui3.jpg',
      '/Images/UIPath/ui4.jpg',
      '/Images/UIPath/ui5.jpg',
      '/Images/UIPath/ui6.jpg',
    ],
    link: '#',
    tag: 'Workshop',
  },
  {
    id: 5,
    title: 'TechExplore',
    subtitle: 'Exploring Emerging Technologies Through Demos & Rapid Challenges',
    date: '2025',
    location: 'JSPM RSCOE, Pune',
    format: 'Tech Discovery & Interactive Event',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'TechExplore is an exploration-driven event encouraging students to discover emerging technologies through live demos, rapid-fire challenges, and peer-to-peer learning sessions. From AR/VR to blockchain, participants dived deep into cutting-edge tech.',
    detailedSummary:
      'Curated for curious minds eager to look beyond standard coursework, TechExplore combined interactive tech showcases, rapid-fire knowledge rounds, and collaborative discussions around next-generation computing domains.',
    highlights: [
      'Live technology demonstrations spanning emerging software and hardware trends',
      'Rapid-fire technical challenges fostering quick thinking and collaboration',
      'Peer-to-peer learning environment encouraging hands-on experimentation',
    ],
    topics: ['Emerging Tech', 'AR/VR', 'Blockchain', 'Live Demos'],
    image: '/Images/TechExplore/final1.jpg',
    gallery: [
      '/Images/TechExplore/final1.jpg',
      '/Images/TechExplore/final2.jpg',
      '/Images/TechExplore/final3.jpg',
      '/Images/TechExplore/final4.jpg',
      '/Images/TechExplore/final5.jpg',
      '/Images/TechExplore/final6.jpg',
      '/Images/TechExplore/tech1.jpg',
    ],
    link: '#',
    tag: 'Tech Event',
  },
  {
    id: 6,
    title: 'Trinity',
    subtitle: 'Design, Develop & Deploy — Three-Phase Product Challenge',
    date: '2023',
    location: 'JSPM RSCOE, Pune',
    format: '3-Stage Build & Pitch Hackathon',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'Trinity is a unique three-pronged event fusing design, development, and deployment into one competition. Teams were challenged to conceive, build, and pitch a working product within a limited timeframe — simulating real startup dynamics.',
    detailedSummary:
      'Unlike single-track coding contests, Trinity evaluated teams across the entire product lifecycle: UI/UX ideation, full-stack engineering execution, and final live product pitching.',
    highlights: [
      'End-to-end product lifecycle challenge covering design, development, and pitch',
      'Cross-functional teamwork simulating fast-paced startup product sprints',
      'Live demos and presentations evaluated on usability, implementation, and impact',
    ],
    topics: ['Hackathon', 'Product Design', 'Full-Stack', 'Pitching'],
    image: '/Images/Trinity/Trinity1.jpg',
    gallery: [
      '/Images/Trinity/Trinity1.jpg',
      '/Images/Trinity/Trinity2.jpg',
      '/Images/Trinity/Trinity3.jpg',
      '/Images/Trinity/Trinity4.jpg',
      '/Images/Trinity/Trinity5.jpg',
    ],
    link: '#',
    tag: 'Hackathon',
  },
  {
    id: 7,
    title: 'FY Induction',
    subtitle: 'Welcoming First-Year Students Into the ACM RSCOE Community',
    date: '2024',
    location: 'JSPM RSCOE Auditorium',
    format: 'Orientation & Chapter Showcase',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'The First Year Induction is ACM RSCOE\'s welcoming ceremony for incoming students, offering them a glimpse into the chapter\'s vision, events, and opportunities. An energetic kickoff to the academic journey with interactive sessions and live demos.',
    detailedSummary:
      'Held in the RSCOE Auditorium, the induction introduced first-year students to ACM\'s global computing community, chapter teams, past flagship events, and pathways to grow through hackathons, workshops, and leadership.',
    highlights: [
      'Introduction to ACM RSCOE\'s mission, domains, and annual event calendar',
      'Interactive Q&A and live showcases by chapter leads and senior members',
      'Guidance for first-year students on getting started with tech and community projects',
    ],
    topics: ['Orientation', 'Community', 'Student Chapter', 'Mentorship'],
    image: '/Images/FYinduction/induc.jpeg',
    gallery: [
      '/Images/FYinduction/induc.jpeg',
      '/Images/FYinduction/1.jpg',
      '/Images/FYinduction/2.jpg',
      '/Images/FYinduction/3.jpg',
    ],
    link: '#',
    tag: 'Seminar',
  },
  {
    id: 8,
    title: 'Figma Workshop',
    subtitle: 'Practical UI/UX Design, Wireframing & Prototyping Session',
    date: '2024',
    location: 'MBA seminar, RSCOE',
    format: 'Interactive Design Workshop',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'A beginner-to-intermediate Figma design workshop covering UI/UX fundamentals, wireframing, prototyping, and component-based design systems. Students walked away with portfolio-ready mockups and a strong foundation in modern design tools.',
    detailedSummary:
      'Participants explored user-centric interface design from blank canvas to interactive prototype — learning auto-layout, reusable components, color hierarchy, and collaborative design workflows in Figma.',
    highlights: [
      'Guided walkthrough of Figma frames, auto-layout, and reusable component systems',
      'Hands-on wireframing and clickable interactive prototyping exercises',
      'Practical UI/UX principles to craft clean, portfolio-ready product interfaces',
    ],
    topics: ['UI/UX', 'Figma', 'Prototyping', 'Design Systems'],
    image: '/Images/figmaworkshop/figma.png',
    gallery: [
      '/Images/figmaworkshop/figma.png',
      '/Images/figmaworkshop/1.jpg',
      '/Images/figmaworkshop/2.jpg',
      '/Images/figmaworkshop/3.jpg',
    ],
    link: '#',
    tag: 'Workshop',
  },
  {
    id: 9,
    title: 'Freshman Session',
    subtitle: 'Mentorship, Networking & Icebreakers for New Chapter Members',
    date: '2024',
    location: 'JSPM RSCOE, Pune',
    format: 'Orientation & Networking Session',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'An orientation and networking session designed for first-year members, connecting them with seniors, committee leads, and domain experts. The event featured mentorship panels, fun icebreakers, and a behind-the-scenes look at ACM chapter operations.',
    detailedSummary:
      'Designed as a friendly bridge between newcomers and senior chapter leaders, the Freshman Session blended candid mentorship conversations, team-building icebreakers, and insights into how ACM teams collaborate.',
    highlights: [
      'Direct interaction with committee leads and experienced senior mentors',
      'Engaging icebreakers and group activities fostering campus friendships',
      'Behind-the-scenes look at technical, design, content, and event operations',
    ],
    topics: ['Networking', 'Mentorship', 'Freshers', 'Team Bonding'],
    image: '/Images/freshmansession/freshmansession.jpg',
    gallery: [
      '/Images/freshmansession/freshmansession.jpg',
      '/Images/freshmansession/1.jpg',
      '/Images/freshmansession/2.jpeg',
      '/Images/freshmansession/3.jpeg',
      '/Images/freshmansession/4.jpeg',
      '/Images/freshmansession/5.jpg',
      '/Images/freshmansession/6.jpg',
      '/Images/freshmansession/7.jpg',
      '/Images/freshmansession/8.jpg',
    ],
    link: '#',
    tag: 'Seminar',
  },
  {
    id: 10,
    title: "Children's Day",
    subtitle: 'Community Outreach, Creative Learning & Social Celebration',
    date: 'November 2024',
    location: 'JSPM RSCOE, Pune',
    format: 'Social Outreach & Cultural Event',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      "ACM RSCOE celebrated Children's Day with a special event combining fun, learning, and social outreach. Activities included coding demos for underprivileged kids, creative workshops, and a campus cultural program organized by the chapter.",
    detailedSummary:
      "Reflecting ACM RSCOE's commitment to giving back to society, the Children's Day initiative sparked curiosity through playful tech demos, interactive creative sessions, and joyful moments shared with young learners.",
    highlights: [
      'Interactive technology and coding demonstrations tailored for young students',
      'Creative hands-on activities, games, and cultural engagement organized by volunteers',
      'Meaningful social outreach uniting chapter members around community impact',
    ],
    topics: ['Social Outreach', 'Community', 'Education', 'Celebration'],
    image: '/Images/CD/Childrensday.jpg',
    gallery: [
      '/Images/CD/Childrensday.jpg',
      '/Images/CD/CD1.JPG',
      '/Images/CD/CD2.JPG',
      '/Images/CD/CD3.JPG',
      '/Images/CD/CD4.jpg',
      '/Images/CD/CD5.JPG',
      '/Images/CD/CD6.JPG',
      '/Images/CD/CD7.JPG',
      '/Images/CD/CD8.jpg',
    ],
    link: '#',
    tag: 'Social',
  },
  {
    id: 11,
    title: 'Ganapati Celebration',
    subtitle: 'Festive Tradition, Teamwork & Campus Cultural Spirit',
    date: '2023',
    location: 'JSPM RSCOE, Pune',
    format: 'Cultural Celebration',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'ACM RSCOE marked the Ganapati festival with a vibrant cultural celebration on campus, bringing the team together for decoration, rituals, and a community spirit event that strengthened bonds across the chapter.',
    detailedSummary:
      'Members came together outside classrooms and labs to celebrate Ganeshotsav as one family — collaborating on festive decor, traditional rituals, and shared moments of joy on campus.',
    highlights: [
      'Collaborative campus decoration and festive preparation by chapter members',
      'Traditional rituals celebrating culture, unity, and positive energy',
      'Memorable bonding moments strengthening camaraderie across all teams',
    ],
    topics: ['Culture', 'Festival', 'Campus Life', 'Community'],
    image: '/Images/Ganapati/Ganapati.jpg',
    gallery: [
      '/Images/Ganapati/Ganapati.jpg',
      '/Images/Ganapati/Ganapati1.jpg',
    ],
    link: '#',
    tag: 'Cultural',
  },
  {
    id: 12,
    title: 'Meet and Greet',
    subtitle: 'Connecting Members, Alumni & Chapter Leadership',
    date: '2025',
    location: 'JSPM RSCOE, Pune',
    format: 'Community & Alumni Meetup',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'ACM RSCOE organized a special Meet and Greet session for its members. The event served as a platform for students to connect with chapter leads, share ideas, and get acquainted with the upcoming activities and initiatives planned for the year.',
    detailedSummary:
      'Bringing together current members, core leaders, and alumni in an open interactive setting, Meet and Greet encouraged candid conversations around career growth, chapter initiatives, and upcoming collaborations.',
    highlights: [
      'Open networking between members, chapter leadership, and visiting alumni',
      'Idea-sharing discussions shaping upcoming workshops, events, and initiatives',
      'Warm community gathering capturing shared memories and team spirit',
    ],
    topics: ['Meetup', 'Alumni', 'Networking', 'Chapter Vision'],
    image: '/Images/aluminimeet/a1.jpeg',
    gallery: [
      '/Images/aluminimeet/a1.jpeg',
      '/Images/aluminimeet/a2.jpeg',
      '/Images/aluminimeet/a3.jpeg',
      '/Images/aluminimeet/a4.jpeg',
      '/Images/aluminimeet/WhatsApp Image 2026-07-05 at 4.37.15 PM.jpeg',
      '/Images/aluminimeet/WhatsApp Image 2026-07-05 at 4.37.15 PM (1).jpeg',
      '/Images/aluminimeet/WhatsApp Image 2026-07-05 at 4.37.16 PM (1).jpeg',
      '/Images/aluminimeet/WhatsApp Image 2026-07-05 at 4.37.17 PM (1).jpeg',
    ],
    link: '#',
    tag: 'Seminar',
  },
  {
    id: 13,
    title: 'Logica 5.O',
    subtitle: 'Fifth Edition of ACM RSCOE\'s Signature Logic & Coding Contest',
    date: '2026',
    location: 'JSPM RSCOE, Pune',
    format: 'Flagship Competitive Event',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'Logica 5.0 is ACM RSCOE\'s flagship logic and problem-solving competition, challenging participants with intricate puzzles, algorithmic thinking rounds, and real-world coding scenarios. A high-energy event that tests both creativity and technical depth.',
    detailedSummary:
      'Continuing the legacy of the Logica series, Logica 5.O raised the bar with sharper analytical puzzles, fast-paced problem-solving rounds, and intense competition among RSCOE\'s brightest technical minds.',
    highlights: [
      'Multi-stage logic and coding rounds crafted to test clarity and speed',
      'Real-world algorithmic challenges pushing analytical problem-solving',
      'High-energy campus participation celebrating competitive excellence',
    ],
    topics: ['Logica', 'Competitive Coding', 'Puzzles', 'Problem Solving'],
    image: '/Images/logica3/l1.jpeg',
    gallery: [
      '/Images/logica3/l1.jpeg',
      '/Images/logica3/l2.jpeg',
      '/Images/events/grp.jpeg',
    ],
    link: '#',
    tag: 'Event',
  },
  {
    id: 14,
    title: 'Vibe Check Arena',
    subtitle: 'A Multiverse of Fun, Chaos & Mind Games • Under INNOVISION 2K26',
    date: '3rd February 2026',
    location: 'JSPM RSCOE, Pune',
    format: 'Team Event • Open to All Branches & Years',
    organizer: 'ACM RSCOE Student Chapter',
    prizePool: '₹5000',
    registrationFee: '₹99 per team',
    rewards: 'Certificate + Trophy for Winners',
    tagline: 'One Arena, Many Vibes.',
    description:
      'Reality is glitching and vibes are taking control! Step into Vibe Check Arena under INNOVISION 2K26, where thinking differently is the only way to survive across three thrilling rounds of wit, mystery games, and a treasure hunt.',
    detailedSummary:
      'Organized by ACM RSCOE Student Chapter, Vibe Check Arena brings together teams from all branches and years for a high-energy, reel-worthy competition blending quick creativity, unexpected mystery challenges, and clue-decoding action.',
    rounds: [
      {
        name: 'Round 1: Brain.exe Has Stopped',
        mode: 'Wrong Answers Only',
        detail:
          'In this universe, correct answers will get you eliminated. Creativity, confidence, and chaos decide your fate.',
      },
      {
        name: 'Round 2: Game Zone',
        mode: 'Mystery Games',
        detail:
          'The games are hidden, the rules are unexpected, and the fun is unlimited. What’s coming next? You’ll find out only inside the arena.',
      },
      {
        name: 'Round 3: Escape Round',
        mode: 'Treasure Hunt',
        detail:
          'Decode clues, race against time, and escape the arena to win.',
      },
    ],
    highlights: [
      'Prize Pool of ₹5000 plus Certificates & Trophy for Winners',
      'Team Event open to all branches & years (Registration Fee: ₹99 per team)',
      'Three escalating rounds: Wrong Answers Only, Mystery Games & Treasure Hunt',
      'Reel-worthy moments guaranteed — One Arena, Many Vibes',
    ],
    topics: ['INNOVISION 2K26', 'Mind Games', 'Mystery Games', 'Treasure Hunt', 'Team Event'],
    image: '/Images/vibecheckarena/v1.jpeg',
    gallery: [
      '/Images/vibecheckarena/v1.jpeg',
      '/Images/vibecheckarena/v2.jpeg',
      '/Images/vibecheckarena/v3.jpeg',
      '/Images/vibecheckarena/v4.jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.08 PM (1).jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.09 PM.jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.09 PM (1).jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.10 PM.jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.10 PM (1).jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.10 PM (3).jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.11 PM.jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.11 PM (1).jpeg',
      '/Images/vibecheckarena/WhatsApp Image 2026-07-05 at 4.31.11 PM (3).jpeg',
    ],
    link: 'https://vibecheckbyacm.vercel.app/',
    tag: 'INNOVISION 2K26',
  },
  {
    id: 15,
    title: 'Expert Session',
    subtitle: 'Industry Insights, Career Guidance & Emerging Tech Perspectives',
    date: '2025',
    location: 'JSPM RSCOE, Pune',
    format: 'Expert Talk & Interactive Q&A',
    organizer: 'ACM RSCOE Student Chapter',
    description:
      'An insightful session featuring industry leaders and subject matter experts sharing their knowledge, experiences, and perspectives on emerging trends in technology. A valuable opportunity for students to gain industry insights and expand their professional network.',
    detailedSummary:
      'Bridging classroom learning with real-world industry expectations, the Expert Session offered attendees practical takeaways on modern engineering workflows, skill building, and navigating early tech careers.',
    highlights: [
      'Direct insights from experienced industry speakers and domain practitioners',
      'Interactive Q&A addressing real-world engineering, projects, and career paths',
      'Actionable guidance on emerging technologies and professional readiness',
    ],
    topics: ['Industry Insights', 'Tech Trends', 'Career Guidance', 'Expert Talk'],
    image: '/Images/expertsession/e1.jpeg',
    gallery: [
      '/Images/expertsession/e1.jpeg',
      '/Images/expertsession/e2.jpeg',
      '/Images/expertsession/e3.jpeg',
      '/Images/expertsession/WhatsApp Image 2026-07-05 at 4.36.41 PM.jpeg',
      '/Images/expertsession/WhatsApp Image 2026-07-05 at 4.36.41 PM (2).jpeg',
      '/Images/expertsession/WhatsApp Image 2026-07-05 at 4.36.41 PM (3).jpeg',
    ],
    link: '#',
    tag: 'session',
  },
];

const EVENTS = [...RAW_EVENTS].sort((a, b) => {
  const yearA = Number(String(a.date).match(/\d{4}/)?.[0] || 0);
  const yearB = Number(String(b.date).match(/\d{4}/)?.[0] || 0);
  if (yearB !== yearA) return yearB - yearA;
  return b.id - a.id;
});

const INTERVAL_MS = 5000;

// ─── Tag Badge ─────────────────────────────────────────────────────────────────
function TagBadge({ tag }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: '999px',
        fontSize: '0.65rem',
        fontWeight: 700,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        background: 'rgba(56,189,248,0.12)',
        border: '1px solid rgba(56,189,248,0.35)',
        color: '#38bdf8',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {tag}
    </span>
  );
}

// ─── Image Components with React State fallback ────────────────────────────────
function MainEventImage({ src, alt }) {
  const [hasError, setHasError] = useState(false);
  useEffect(() => { setHasError(false); }, [src]);

  if (hasError) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#0b1525,#0d2133)', fontSize: '5rem', opacity: 0.3 }}>
        🎓
      </div>
    );
  }
  return (
    <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={() => setHasError(true)} />
  );
}

function ThumbnailImage({ src, alt, isActive }) {
  const [hasError, setHasError] = useState(false);
  if (hasError) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: isActive ? 'rgba(56,189,248,0.2)' : 'rgba(255,255,255,0.05)', fontSize: '0.9rem', color: '#38bdf8' }}>
        🎓
      </div>
    );
  }
  return (
    <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={() => setHasError(true)} />
  );
}

function CardImage({ src, alt }) {
  const [hasError, setHasError] = useState(false);
  if (hasError) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(56,189,248,0.05)', fontSize: '3rem', opacity: 0.3 }}>
        🎓
      </div>
    );
  }
  return (
    <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onError={() => setHasError(true)} />
  );
}

// ─── Main Events Page ──────────────────────────────────────────────────────────
export default function EventsPage() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const progressStart = useRef(null);

  const goTo = useCallback((index) => {
    setActive(index);
    setProgress(0);
    progressStart.current = performance.now();
  }, []);

  const next = useCallback(() => goTo((active + 1) % EVENTS.length), [active, goTo]);
  const prev = useCallback(() => goTo((active - 1 + EVENTS.length) % EVENTS.length), [active, goTo]);

  useEffect(() => {
    if (isPaused || detailsOpen) { clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(next, INTERVAL_MS);
    return () => clearInterval(intervalRef.current);
  }, [isPaused, detailsOpen, next]);

  useEffect(() => {
    if (isPaused || detailsOpen) { cancelAnimationFrame(progressRef.current); return; }
    progressStart.current = performance.now();
    const tick = (now) => {
      const pct = Math.min(((now - progressStart.current) / INTERVAL_MS) * 100, 100);
      setProgress(pct);
      if (pct < 100) progressRef.current = requestAnimationFrame(tick);
    };
    progressRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(progressRef.current);
  }, [active, isPaused, detailsOpen]);

  useEffect(() => {
    if (detailsOpen) return;
    const onKey = (e) => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, detailsOpen]);

  const event = EVENTS[active];

  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '80px',
        background: '#080e1c',
        overflowX: 'clip',
      }}
      aria-label="Events page"
    >
      {/* ── Page Header ──────────────────────────────────────── */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 24px 40px', textAlign: 'center' }}>
        <p style={{ color: '#38bdf8', fontSize: '0.7rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '12px', fontFamily: 'Inter, sans-serif' }}>
          What We've Hosted
        </p>
        <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 900, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff' }}>
          OUR <span style={{ color: '#38bdf8', textShadow: '0 0 24px rgba(56,189,248,0.5)' }}>EVENTS</span>
        </h1>
        <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <div style={{ height: '1px', width: '64px', background: 'linear-gradient(to right, transparent, #38bdf8)', opacity: 0.5 }} />
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 8px #38bdf8' }} />
          <div style={{ height: '1px', width: '64px', background: 'linear-gradient(to left, transparent, #38bdf8)', opacity: 0.5 }} />
        </div>
      </div>

      {/* ── Showcase ─────────────────────────────────────────── */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px 80px' }}>

        {/* Main showcase card (solid high-contrast editorial frame, no glass blur) */}
        <div
          className="events-showcase-card"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid rgba(56,189,248,0.22)',
            background: '#0d1424',
            boxShadow: '0 26px 64px -20px rgba(0, 0, 0, 0.7)',
          }}
        >
          {/* LEFT: Image Area */}
          <div
            className="events-showcase-media"
            style={{ position: 'relative', minHeight: '460px', overflow: 'hidden' }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="sync">
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1.02 }}
                exit={{ opacity: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                style={{ position: 'absolute', inset: 0 }}
              >
                <MainEventImage src={event.image} alt={event.title} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(3,7,18,0.3) 0%, transparent 60%), linear-gradient(to top, rgba(3,7,18,0.8) 0%, transparent 50%)' }} />
              </motion.div>
            </AnimatePresence>

            {/* Tag */}
            <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }}>
              <TagBadge tag={event.tag} />
            </div>

            {/* Prev arrow */}
            <button
              onClick={prev}
              aria-label="Previous event"
              style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(3,7,18,0.6)', border: '1px solid rgba(56,189,248,0.25)', backdropFilter: 'blur(8px)', cursor: 'pointer', transition: 'box-shadow 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 16px rgba(56,189,248,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
            >
              <svg width="16" height="16" fill="none" stroke="#38bdf8" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>

            {/* Next arrow */}
            <button
              onClick={next}
              aria-label="Next event"
              style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(3,7,18,0.6)', border: '1px solid rgba(56,189,248,0.25)', backdropFilter: 'blur(8px)', cursor: 'pointer', transition: 'box-shadow 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 16px rgba(56,189,248,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
            >
              <svg width="16" height="16" fill="none" stroke="#38bdf8" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </button>

            {/* Bottom: progress + thumbnails */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10, padding: '40px 24px 20px', background: 'linear-gradient(to top, rgba(3,7,18,0.9), transparent)' }}>
              {/* Progress bar */}
              <div style={{ width: '100%', height: '2px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', marginBottom: '16px', overflow: 'hidden' }}>
                <div style={{ height: '100%', borderRadius: '999px', background: 'linear-gradient(90deg, #38bdf8, #0ea5e9)', boxShadow: '0 0 8px rgba(56,189,248,0.6)', width: `${progress}%` }} />
              </div>

              {/* Thumbnails */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflowX: 'auto', maxWidth: '100%', paddingBottom: '4px', scrollbarWidth: 'none' }}>
                {EVENTS.map((ev, i) => (
                  <button
                    key={ev.id}
                    onClick={() => goTo(i)}
                    aria-label={`Go to event: ${ev.title}`}
                    style={{
                      flexShrink: 0,
                      width: i === active ? '64px' : '36px',
                      height: '36px',
                      borderRadius: '6px',
                      overflow: 'hidden',
                      border: i === active ? '2px solid #38bdf8' : '2px solid rgba(255,255,255,0.15)',
                      boxShadow: i === active ? '0 0 12px rgba(56,189,248,0.5)' : 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <ThumbnailImage src={ev.image} alt={ev.title} isActive={i === active} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Info Panel */}
          <div
            className="events-showcase-info"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '40px',
              borderLeft: '1px solid rgba(56,189,248,0.1)',
              position: 'relative',
              minHeight: '460px',
              minWidth: 0,
            }}
          >
            {/* Bg glow */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '256px', height: '256px', background: 'radial-gradient(circle, #38bdf8, transparent)', opacity: 0.08, filter: 'blur(80px)', pointerEvents: 'none' }} aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', zIndex: 1 }}
              >
                <TagBadge tag={event.tag} />

                <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#fff', lineHeight: 1.25 }}>
                  {event.title}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontSize: '0.875rem' }}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                    <span style={{ fontWeight: 500, letterSpacing: '0.02em' }}>{event.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem' }}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    <span>{event.location}</span>
                  </div>
                </div>

                <div style={{ height: '1px', background: 'linear-gradient(to right, rgba(56,189,248,0.3), transparent)' }} />

                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.75 }}>
                  {event.description}
                </p>

                <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>
                  Event {active + 1} of {EVENTS.length}
                </p>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={event.id + '-btn'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: 0.2 }}
                style={{ marginTop: '32px' }}
              >
                <button
                  type="button"
                  onClick={() => setDetailsOpen(true)}
                  className="membership-btn-premium"
                  style={{ display: 'block', width: '100%', textAlign: 'center', fontSize: '0.7rem' }}
                  aria-label={`View details for ${event.title}`}
                >
                  View Details →
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Academic Calendar 2026–2027 Banner ──────────────── */}
        <div
          style={{
            marginTop: '48px',
            padding: '24px 28px',
            borderRadius: '18px',
            background: '#f4f4f1',
            color: '#0f172a',
            border: '1px solid rgba(15,23,42,0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <div style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#0284c7', marginBottom: '4px' }}>
              Academic Year 2026 – 2027
            </div>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.15rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
              Looking for Upcoming Semester I &amp; II Dates?
            </h2>
          </div>
          <Link
            to="/calendar"
            className="membership-btn-premium"
            style={{ fontSize: '0.7rem', textDecoration: 'none' }}
          >
            Open Interactive Calendar →
          </Link>
        </div>
      </div>

      {/* ── All Events Grid (Clean Off-White Editorial Style — No Glass Effect) ── */}
      <section
        id="all-events"
        aria-label="All ACM RSCOE Events"
        style={{ background: '#f4f4f1', color: '#0f172a', padding: '72px 0 96px' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <p style={{ color: '#0284c7', fontSize: '0.7rem', letterSpacing: '0.28em', textTransform: 'uppercase', fontWeight: 800, marginBottom: '8px', fontFamily: 'Inter, sans-serif' }}>
              Complete Chapter Archive • Click Any Card for Details
            </p>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.7rem, 3.4vw, 2.6rem)', fontWeight: 900, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#0f172a', margin: 0 }}>
              ALL <span style={{ color: '#0284c7' }}>EVENTS</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))', gap: '22px' }}>
            {EVENTS.map((ev, i) => (
              <article
                key={ev.id}
                onClick={() => {
                  goTo(i);
                  setDetailsOpen(true);
                }}
                tabIndex={0}
                role="button"
                aria-label={`View event: ${ev.title}`}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    goTo(i);
                    setDetailsOpen(true);
                  }
                }}
                className="events-editorial-card"
                style={{
                  cursor: 'pointer',
                  overflow: 'hidden',
                  borderRadius: '16px',
                  background: '#ffffff',
                  border: active === i ? '2px solid #0284c7' : '1px solid rgba(15,23,42,0.1)',
                  boxShadow: '0 16px 36px -20px rgba(15, 23, 42, 0.25)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                }}
              >
                <div style={{ position: 'relative', height: '160px', overflow: 'hidden', background: '#0f172a' }}>
                  <CardImage src={ev.image} alt={ev.title} />
                  <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        background: '#ffffff',
                        color: '#0284c7',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                      }}
                    >
                      {ev.tag}
                    </span>
                  </div>
                </div>
                <div style={{ padding: '18px' }}>
                  <p style={{ color: '#0284c7', fontSize: '0.66rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '6px', fontFamily: 'Inter, sans-serif' }}>
                    {ev.date}
                  </p>
                  <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.38, margin: 0 }}>
                    {ev.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EventDetailsModal
        event={event}
        eventIndex={active}
        totalEvents={EVENTS.length}
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        onPrevEvent={prev}
        onNextEvent={next}
      />

      <style>{`
        .events-editorial-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 22px 44px -18px rgba(2, 132, 199, 0.35) !important;
          border-color: #0284c7 !important;
        }
        @media (max-width: 720px) {
          .events-showcase-media {
            min-height: 300px !important;
          }
          .events-showcase-info {
            padding: 24px 18px !important;
            min-height: auto !important;
            border-left: none !important;
            border-top: 1px solid rgba(56,189,248,0.12);
          }
        }
      `}</style>
    </main>
  );
}
