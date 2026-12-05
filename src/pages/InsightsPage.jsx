import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Layers,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import TechBlogsSection from '../components/TechBlogsSection';

const CHRONICLES = [
  {
    id: 'acm-spirit',
    code: '01',
    category: 'ACM Spirit',
    title: 'Computing With Conscience: Ethics, Outreach & Purpose',
    subtitle: 'Why advancing computing as a science and profession starts with integrity and social impact',
    contributors: 'ACM RSCOE Chapter Leadership',
    image: '/Images/CD/Childrensday.jpg',
    takeaways: [
      'Every student builder should weigh privacy, accessibility, and fairness alongside execution speed.',
      'Community outreach — like introducing coding concepts to young learners — grounds engineering in empathy.',
      'Open knowledge sharing strengthens the broader computing ecosystem beyond campus walls.',
    ],
    body: [
      'Being affiliated with the Association for Computing Machinery connects our campus chapter to a global standard: advancing computing as both a science and a profession. As modern AI tools accelerate how fast students ship software, engineering judgment matters more than ever.',
      'Through expert talks, responsible computing dialogues, and social outreach initiatives such as our Children’s Day coding demonstrations, ACM RSCOE treats technology as a public trust. Accessibility, honest attribution, data privacy, and inclusive design sit at the heart of our chapter spirit.',
      'Our commitment is to ensure members graduate not only as skilled engineers, but as thoughtful technologists who use computing to uplift communities.',
    ],
  },
  {
    id: 'acm-culture',
    code: '02',
    category: 'ACM Culture',
    title: 'Playful Curiosity: Rethinking How Campus Tech Events Feel',
    subtitle: 'Behind the culture of Vibe Check Arena, TechExplore, and Trinity 3-stage sprints',
    contributors: 'ACM RSCOE Event & Design Leads',
    image: '/Images/vibecheckarena/v1.jpeg',
    takeaways: [
      'Psychological safety accelerates technical curiosity — students ask bolder questions when fear of being wrong is removed.',
      'Playful formats like "Wrong Answers Only" surface lateral thinking and stage confidence.',
      'Peer-led live demos bridge the gap between first-year spectators and active campus builders.',
    ],
    body: [
      'Traditional college tech events can unintentionally intimidate newcomers: silent coding halls and dense jargon often keep curious students on the sidelines. While shaping our campus culture, we asked how to make technical confidence contagious.',
      'That inspired formats like Vibe Check Arena — opening with "Brain.exe Has Stopped (Wrong Answers Only)" before moving into mystery team challenges and clue-decoding treasure hunts — alongside TechExplore’s peer-run demo booths and Trinity’s Design-Develop-Deploy sprints.',
      'Once students feel energized and included in the room, transitioning them into Figma design workshops, RPA automation labs, and algorithmic competitions becomes natural.',
    ],
  },
  {
    id: 'acm-family',
    code: '03',
    category: 'ACM Family',
    title: 'One ACM Family: Seniors Helping Juniors From Day One',
    subtitle: 'How senior-to-junior mentorship, mixed-year squads, and alumni guidance define our chapter',
    contributors: 'ACM RSCOE Seniors, Alumni & Freshers',
    image: '/Images/team/teamacmgroup.jpeg',
    takeaways: [
      'Senior-to-junior family bond: TY & Final Year seniors mentor FY & SY students on code, Git, UI/UX, and hackathon pitching.',
      'Mixed-year collaboration turns newcomers into confident builders — "Once an ACMian, Always an ACMian."',
      'Placed alumni return for Meet & Greet sessions to review portfolios and guide career journeys.',
    ],
    body: [
      'What makes ACM RSCOE feel different from an ordinary student club is our family bond: seniors genuinely invest in juniors. From the very first week of FY Induction and Freshman Sessions, senior members sit beside newcomers to help them build their first projects, debug errors late at night, and prepare for stage demos.',
      'That support shows up across every milestone — from second-year teams stepping onto state hackathon podiums with senior guidance, to Meet & Greet evenings where alumni return to share real industry advice and mentor the next wave of leads.',
      'Nobody learns alone here. Every senior remembers who helped them take their first step, and proudly passes that care forward to the next batch.',
    ],
  },
  {
    id: 'agritech-sdg',
    code: '04',
    category: 'AI & Sustainability',
    title: 'Engineering Agri-Tech & SDG Solutions Under 48-Hour Constraints',
    subtitle: 'Field-first architecture lessons from ACM RSCOE teams competing in SDG & Agri-Tech tracks',
    contributors: 'ACM RSCOE AI/ML & Hackathon Builders',
    image: '/Images/agritech/WhatsApp Image 2026-12-01 at 10.33.22 PM.jpeg',
    takeaways: [
      'Design for unreliable rural bandwidth first: lightweight payloads and offline-tolerant flows beat heavy dashboards.',
      'Explainability builds farmer and stakeholder trust — clear confidence cues matter more than raw model complexity.',
      'Aligning student AI prototypes with UN SDG targets turns hackathon demos into practical community tools.',
    ],
    body: [
      'Student hackathons often reward flashy interfaces over real-world durability. Yet when our teams built Agri-Tech and disaster-response platforms across SDG + AI and Gen-AI tracks, the hardest engineering questions were grounded in physical reality: what happens when connectivity drops, when a user needs regional clarity, or when an emergency alert needs zero-friction verification?',
      'Instead of treating AI models as standalone black boxes, the strongest builds paired Gemini and vision pipelines with deterministic fallbacks, clear validation states, and accessible mobile layouts. Keeping inference asynchronous and caching critical field inputs ensured the workflow stayed dependable under pressure.',
      'Sustainable computing is not only about cloud efficiency — it is about building software that respects the constraints of the communities it serves. That mindset continues to guide our AI/ML workshops and project exhibitions on campus.',
    ],
  },
  {
    id: 'hackathon-craft',
    code: '05',
    category: 'Engineering Craft',
    title: 'From Prototype to Product: What National Hackathons Actually Reward',
    subtitle: 'Distilling lessons from CraftVerse 2.0, GENESIS, Versanix, and GEN-AI podium runs',
    contributors: 'ACM RSCOE Core & Web Engineering Desk',
    image: '/Images/dominator/WhatsApp Image 2026-12-01 at 10.37.50 PM.jpeg',
    takeaways: [
      'Scope ruthlessly: one end-to-end working user journey beats five half-wired screens.',
      'Rehearse failure modes before the jury demo — network timeouts, empty states, and edge inputs.',
      'Cross-functional teams combining backend, UI/UX, and pitch clarity consistently outperform siloed coding.',
    ],
    body: [
      'Across multiple national and state-level podium finishes by ACM RSCOE members — from CraftVerse 2.0 and GENESIS 2026 to Versanix and MindSpark — one pattern stood out: judges rarely penalize a focused scope, but they immediately spot brittle integration.',
      'High-performing teams treat the opening hours as architecture and story-mapping time rather than rushing into boilerplate. Defining a crisp API contract, splitting ownership cleanly across UI, logic, and presentation, and shipping a working vertical slice early leaves room for real testing.',
      'Formats like our own Trinity (Design, Develop, Deploy) and Logica series bring that same product discipline to campus — giving first- and second-year students hands-on experience before stepping onto national stages.',
    ],
  },
  {
    id: 'hackathon-awareness',
    code: '06',
    category: 'Hackathon Awareness',
    title: 'Hackathon Awareness: Conducted by ACM RSCOE Members for Campus Builders',
    subtitle: 'Peer-led awareness sessions guiding students from first-time curiosity to national hackathon readiness',
    contributors: 'ACM RSCOE Student Members & Hackathon Finalists',
    image: '/Images/hackathon awarness/WhatsApp Image 2026-12-04 at 5.40.16 PM.jpeg',
    gallery: [
      '/Images/hackathon awarness/WhatsApp Image 2026-12-04 at 5.40.16 PM.jpeg',
      '/Images/hackathon awarness/WhatsApp Image 2026-12-04 at 5.40.16 PM (1).jpeg',
      '/Images/hackathon awarness/WhatsApp Image 2026-12-04 at 5.40.16 PM (2).jpeg',
    ],
    takeaways: [
      'Organized and delivered by experienced ACM RSCOE student members and past hackathon winners.',
      'Covers team formation, problem statement selection, GitHub workflows, MVP scoping, and live pitching.',
      'Equips first- and second-year students with practical confidence before entering SIH, GEN-AI, and inter-college hackathons.',
    ],
    body: [
      'Many aspiring coders hesitate to enter their first hackathon because they feel unprepared for 24- or 48-hour sprints. To bridge this confidence gap, ACM RSCOE members organized dedicated Hackathon Awareness sessions right on campus.',
      'Led by ACM student members who have competed and won at state and national levels, the session walked peers through how hackathons actually work—from forming complementary UI, backend, and pitch teams to choosing high-impact problem statements and avoiding scope creep.',
      'Through live Q&A, real project breakdowns, and hands-on checklists, ACM members turned hackathon curiosity into action—building the next wave of RSCOE competitors.',
    ],
  },
];

const HACKATHON_AWARENESS_PHOTOS = [
  {
    src: '/Images/hackathon awarness/WhatsApp Image 2026-12-04 at 5.40.16 PM.jpeg',
    caption: 'ACM members addressing students during the Hackathon Awareness session',
  },
  {
    src: '/Images/hackathon awarness/WhatsApp Image 2026-12-04 at 5.40.16 PM (1).jpeg',
    caption: 'Interactive peer discussion on team roles, ideation, and hackathon strategy',
  },
  {
    src: '/Images/hackathon awarness/WhatsApp Image 2026-12-04 at 5.40.16 PM (2).jpeg',
    caption: 'Guiding students on MVP building, GitHub collaboration, and jury pitching',
  },
];

const IDEAS_LAB = [
  {
    num: '01',
    title: '3-Stage Product Sprints (Trinity)',
    desc: 'Fusing UI/UX design, engineering execution, and live product pitching into one unified student challenge.',
  },
  {
    num: '02',
    title: 'Inclusive Tech Arenas (Vibe Check)',
    desc: 'Lowering entry anxiety with creative wrong-answers rounds and mystery team challenges across all branches.',
  },
  {
    num: '03',
    title: 'Peer-to-Peer TechExplore',
    desc: 'Student-run live demo booths exploring emerging domains like AR/VR, blockchain, RPA, and generative AI.',
  },
  {
    num: '04',
    title: 'Senior–Junior Family Mentorship',
    desc: 'A close-knit family culture where seniors guide juniors through projects, hackathons, placements, and freshman onboarding.',
  },
  {
    num: '05',
    title: 'Community Tech Outreach',
    desc: 'Extending computing curiosity beyond campus through Children’s Day coding sessions and alumni mentorship.',
  },
  {
    num: '06',
    title: 'Member-Led Hackathon Awareness',
    desc: 'Peer-driven orientation drives conducted by ACM members to prepare newcomers for national hackathons.',
  },
];

export default function InsightsPage() {
  const [active, setActive] = useState(0);
  const current = CHRONICLES[active];

  const prev = () => setActive((i) => (i - 1 + CHRONICLES.length) % CHRONICLES.length);
  const next = () => setActive((i) => (i + 1) % CHRONICLES.length);

  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '80px',
        background: 'linear-gradient(180deg, #030712 0%, #060d1f 100%)',
        position: 'relative',
        overflowX: 'hidden',
      }}
      aria-label="Chapter Insights and ACM Spirit"
    >
      {/* ── Page Header (matching EventsPage & TeamPage) ──────── */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 24px 40px', textAlign: 'center' }}>
        <p
          style={{
            color: '#38bdf8',
            fontSize: '0.7rem',
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            fontWeight: 600,
            marginBottom: '12px',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Original Content • Ideas • ACM Spirit
        </p>
        <h1
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(2.1rem, 5vw, 3.8rem)',
            fontWeight: 900,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#fff',
          }}
        >
          CHAPTER <span style={{ color: '#38bdf8', textShadow: '0 0 24px rgba(56,189,248,0.5)' }}>INSIGHTS</span>
        </h1>
        <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <div style={{ height: '1px', width: '64px', background: 'linear-gradient(to right, transparent, #38bdf8)', opacity: 0.5 }} />
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 8px #38bdf8' }} />
          <div style={{ height: '1px', width: '64px', background: 'linear-gradient(to left, transparent, #38bdf8)', opacity: 0.5 }} />
        </div>
      </div>

      <div className="insights-wrap" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px 90px', display: 'flex', flexDirection: 'column', gap: '72px' }}>
        {/* ── Interactive Chronicle Showcase (matches EventsPage split showcase) ── */}
        <section aria-label="Featured chapter chronicles">
          {/* Selector pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginBottom: '26px' }}>
            {CHRONICLES.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '9px 16px',
                    borderRadius: '999px',
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    border: isSelected ? '1px solid #38bdf8' : '1px solid rgba(56,189,248,0.2)',
                    background: isSelected ? 'rgba(56,189,248,0.16)' : 'rgba(255,255,255,0.03)',
                    color: isSelected ? '#fff' : 'rgba(255,255,255,0.65)',
                    boxShadow: isSelected ? '0 0 18px rgba(56,189,248,0.28)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#38bdf8', fontSize: '0.7rem' }}>
                    {item.code}
                  </span>
                  <span>{item.category}</span>
                </button>
              );
            })}
          </div>

          <div
            className="chronicle-shell"
            style={{
              borderRadius: '18px',
              overflow: 'hidden',
              border: '1px solid rgba(56,189,248,0.2)',
              background: 'rgba(17,21,31,0.55)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              position: 'relative',
            }}
          >
            {/* Left: Visual Frame */}
            <div className="chronicle-media" style={{ position: 'relative', minHeight: '420px', overflow: 'hidden', background: '#030712' }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={encodeURI(current.image)}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%', position: 'absolute', inset: 0 }}
                />
              </AnimatePresence>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(3,7,18,0.92) 0%, rgba(3,7,18,0.25) 55%, rgba(3,7,18,0.35) 100%)',
                }}
              />

              <div style={{ position: 'absolute', top: '18px', left: '18px', zIndex: 2 }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    fontSize: '0.64rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    background: 'rgba(3,7,18,0.75)',
                    border: '1px solid rgba(56,189,248,0.4)',
                    color: '#38bdf8',
                  }}
                >
                  {current.category}
                </span>
              </div>

              <div style={{ position: 'absolute', bottom: '18px', left: '18px', right: '18px', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
                    {current.contributors}
                  </div>
                  <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.78rem', color: '#7dd3fc', marginTop: '4px' }}>
                    Chronicle {current.code} / 0{CHRONICLES.length}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous chronicle"
                    className="chronicle-arrow"
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next chronicle"
                    className="chronicle-arrow"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Full Editorial Content */}
            <div className="chronicle-body" style={{ padding: '34px 36px', display: 'flex', flexDirection: 'column', gap: '18px', borderLeft: '1px solid rgba(56,189,248,0.12)' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id + '-text'}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                >
                  <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.25rem, 2.2vw, 1.7rem)', fontWeight: 900, color: '#fff', lineHeight: 1.28 }}>
                    {current.title}
                  </h2>
                  <p style={{ color: '#7dd3fc', fontSize: '0.9rem', fontWeight: 500, borderLeft: '2px solid #38bdf8', paddingLeft: '12px', lineHeight: 1.55 }}>
                    {current.subtitle}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {current.body.map((p, i) => (
                      <p key={i} style={{ color: 'rgba(255,255,255,0.74)', fontSize: '0.88rem', lineHeight: 1.75 }}>
                        {p}
                      </p>
                    ))}
                  </div>

                  <div
                    style={{
                      padding: '16px',
                      borderRadius: '14px',
                      background: 'rgba(56,189,248,0.05)',
                      border: '1px solid rgba(56,189,248,0.16)',
                      marginTop: '4px',
                    }}
                  >
                    <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#38bdf8', marginBottom: '10px' }}>
                      Core Principles
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {current.takeaways.map((pt) => (
                        <li key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'rgba(255,255,255,0.76)', fontSize: '0.83rem', lineHeight: 1.55 }}>
                          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 8px #38bdf8', marginTop: '7px', flexShrink: 0 }} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ── Hackathon Awareness Spotlight (Conducted by ACM Members) ── */}
        <section
          id="hackathon-awareness"
          aria-label="Hackathon Awareness by ACM Members"
          className="glass-card"
          style={{
            padding: '30px',
            background: 'linear-gradient(135deg, rgba(244, 114, 182, 0.08), rgba(56, 189, 248, 0.06), rgba(3, 7, 18, 0.9))',
            border: '1px solid rgba(56, 189, 248, 0.25)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px', marginBottom: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Users size={20} color="#38bdf8" />
              <div>
                <div style={{ color: '#f472b6', fontSize: '0.64rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700 }}>
                  Peer Mentorship Initiative • Conducted by ACM Members
                </div>
                <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.3rem', fontWeight: 900, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff', margin: '3px 0 0' }}>
                  HACKATHON <span style={{ color: '#38bdf8' }}>AWARENESS</span> DRIVE
                </h2>
              </div>
            </div>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                background: 'rgba(56,189,248,0.12)',
                border: '1px solid rgba(56,189,248,0.35)',
                color: '#7dd3fc',
                fontSize: '0.7rem',
                fontWeight: 700,
              }}
            >
              Led by ACM RSCOE Members
            </span>
          </div>

          <p style={{ color: 'rgba(255,255,255,0.74)', fontSize: '0.9rem', lineHeight: 1.75, maxWidth: '900px', marginBottom: '22px' }}>
            Hackathon Awareness is organized and conducted directly by ACM RSCOE student members—sharing practical playbooks on problem selection, Git &amp; GitHub teamwork, rapid MVP building, and confident pitching so every student can step into hackathons prepared.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            {HACKATHON_AWARENESS_PHOTOS.map((photo, idx) => (
              <figure
                key={photo.src}
                style={{
                  margin: 0,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(56,189,248,0.2)',
                  background: 'rgba(3,7,18,0.72)',
                }}
              >
                <div style={{ height: '190px', overflow: 'hidden' }}>
                  <img
                    src={encodeURI(photo.src)}
                    alt={`Hackathon Awareness by ACM members ${idx + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%' }}
                  />
                </div>
                <figcaption style={{ padding: '12px 14px', color: 'rgba(255,255,255,0.72)', fontSize: '0.78rem', lineHeight: 1.5 }}>
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── Technical Blogs (6 Student-Authored Articles) ────── */}
        <TechBlogsSection />

        {/* ── Ideas Lab (Circuit-styled cards matching Achievements) ── */}
        <section aria-label="Chapter ideas lab">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
            <Lightbulb size={20} color="#38bdf8" />
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.35rem', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#fff' }}>
              IDEAS <span style={{ color: '#38bdf8' }}>LAB</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '18px' }}>
            {IDEAS_LAB.map((idea) => (
              <div
                key={idea.title}
                className="glass-card hover-glow"
                style={{ padding: '22px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '10px' }}
              >
                <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#38bdf8', fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.2em' }}>
                  IDEA // {idea.num}
                </span>
                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.95rem', fontWeight: 800, color: '#fff', lineHeight: 1.35 }}>
                  {idea.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: '0.84rem', lineHeight: 1.65 }}>
                  {idea.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ACM Spirit & Activity Record Charter ─────────────── */}
        <section
          aria-label="ACM Spirit and record of activities"
          className="glass-card"
          style={{
            padding: '34px',
            background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08), rgba(3, 7, 18, 0.92))',
            border: '1px solid rgba(56, 189, 248, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <ShieldCheck size={20} color="#38bdf8" />
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.25rem', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#fff' }}>
              PROMOTING THE <span style={{ color: '#38bdf8' }}>SPIRIT OF ACM</span>
            </h2>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.92rem', lineHeight: 1.8, maxWidth: '880px', marginBottom: '24px' }}>
            Honored with the <strong>ACM India Outstanding Emerging Chapter Award (2022)</strong>, the JSPM RSCOE ACM Student Chapter is built like a family — where seniors actively mentor juniors, alumni stay connected, and every workshop, hackathon, and social outreach program upholds the spirit of ACM.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px', marginBottom: '26px' }}>
            {[
              { icon: Layers, label: 'Documented Events', val: '15+ Chapter Programs (2023–2026)' },
              { icon: Sparkles, label: 'Student Victories', val: '12+ State & National Recognitions' },
              { icon: UserCheck, label: 'Family & Mentorship', val: 'FY → Senior → Alumni Support Chain' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(56,189,248,0.16)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                  }}
                >
                  <Icon size={18} color="#38bdf8" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.66rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.48)' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#fff', marginTop: '4px' }}>
                      {item.val}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link
              to="/events"
              className="membership-btn-premium"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.7rem', textDecoration: 'none' }}
            >
              <span>Browse Activity Record</span>
              <ArrowRight size={14} />
            </Link>
            <a
              href="https://www.acm.org/code-of-ethics"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: '8px',
                border: '1px solid rgba(56,189,248,0.35)',
                background: 'rgba(56,189,248,0.08)',
                color: '#7dd3fc',
                fontSize: '0.76rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <span>ACM Code of Ethics</span>
              <ExternalLink size={14} />
            </a>
            <a
              href="https://india.acm.org/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: '8px',
                border: '1px solid rgba(56,189,248,0.35)',
                background: 'rgba(56,189,248,0.08)',
                color: '#7dd3fc',
                fontSize: '0.76rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <span>ACM India Official Portal</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </section>
      </div>

      <style>{`
        .chronicle-shell {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
        }
        .chronicle-arrow {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(3, 7, 18, 0.78);
          border: 1px solid rgba(56, 189, 248, 0.32);
          color: #38bdf8;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .chronicle-arrow:hover {
          background: rgba(56, 189, 248, 0.22);
          color: #fff;
        }
        @media (max-width: 900px) {
          .chronicle-shell {
            grid-template-columns: 1fr;
          }
          .chronicle-media {
            min-height: 280px !important;
          }
          .chronicle-body {
            padding: 22px 18px !important;
            border-left: none !important;
            border-top: 1px solid rgba(56,189,248,0.12);
          }
        }
        @media (max-width: 640px) {
          .insights-wrap {
            padding: 0 14px 64px !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </main>
  );
}
