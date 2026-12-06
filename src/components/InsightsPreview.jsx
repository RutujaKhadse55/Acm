import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const CHRONICLES = [
  {
    code: '01',
    pillar: 'ACM Spirit',
    title: 'Computing With Conscience: Ethics, Outreach & Purpose',
    thesis:
      'Advancing computing as a science and profession means treating accessibility, integrity, and social impact as core engineering.',
    excerpt:
      'From Children’s Day coding demonstrations for young learners to responsible AI dialogues, our chapter grounds technical ambition in empathy and public trust.',
    image: '/Images/CD/Childrensday.jpg',
    takeaway: 'Technology is a public trust.',
  },
  {
    code: '02',
    pillar: 'ACM Culture',
    title: 'Playful Curiosity: Rethinking How Campus Tech Events Feel',
    thesis:
      'When fear of being wrong disappears, first-year students step onto the stage and start building.',
    excerpt:
      'From Vibe Check Arena’s "Wrong Answers Only" opener to TechExplore live booths and Trinity 3-stage sprints, our culture turns curious spectators into confident creators.',
    image: '/Images/vibecheckarena/v1.jpeg',
    takeaway: 'Curiosity thrives where belonging comes first.',
  },
  {
    code: '03',
    pillar: 'ACM Family',
    title: 'Seniors Lifting Juniors: The Bond Beyond Classrooms',
    thesis:
      'Once an ACMian, always an ACMian — seniors guide juniors through projects, hackathons, and placements like family.',
    excerpt:
      'Starting at FY Induction and Freshman Sessions, TY and Final Year seniors debug alongside newcomers, form mixed-year hackathon squads, and stay connected as alumni mentors.',
    image: '/Images/team/teamacmgroup.jpeg',
    takeaway: 'Nobody builds alone — we grow as one family.',
  },
  {
    code: '04',
    pillar: 'AI & Sustainability',
    title: 'Engineering Agri-Tech & SDG Solutions Under 48-Hour Constraints',
    thesis:
      'Sustainable software starts with real-world constraints — unreliable connectivity, regional usability, and verifiable AI outputs.',
    excerpt:
      'Across our Global SDG + AI and Pune Agri Hackathon builds, our teams paired Gemini and vision models with deterministic fallbacks so tools remain dependable in the field.',
    image: '/Images/agritech/WhatsApp Image 2026-12-01 at 10.33.22 PM.jpeg',
    takeaway: 'Field durability over flashy dashboards.',
  },
  {
    code: '05',
    pillar: 'Engineering Craft',
    title: 'From Prototype to Product: What National Hackathons Actually Reward',
    thesis:
      'One complete, resilient end-to-end user journey beats five half-wired screens every single time.',
    excerpt:
      'Drawn from CraftVerse 2.0, GENESIS 2026, Versanix, and MindSpark runs — why clear API boundaries, failure rehearsal, and product storytelling separate winners from demos.',
    image: '/Images/dominator/WhatsApp Image 2026-12-01 at 10.37.50 PM.jpeg',
    takeaway: 'Architect early, test edge cases live.',
  },
  {
    code: '06',
    pillar: 'Hackathon Awareness',
    title: 'Hackathon Awareness Drive Led by ACM RSCOE Members',
    thesis:
      'Peer-led orientation sessions empowering students to form balanced teams, decode problem statements, and ship their first hackathon demo.',
    excerpt:
      'Conducted directly by ACM RSCOE members on 24 August, our Hackathon Awareness sessions demystify ideation, Git collaboration, rapid prototyping, and jury pitching for newcomers.',
    image: '/Images/hackathon awarness/WhatsApp Image 2026-12-04 at 5.40.16 PM.jpeg',
    takeaway: 'Every national finalist starts with their first guided hackathon.',
  },
];

export default function InsightsPreview() {
  const [active, setActive] = useState(0);
  const current = CHRONICLES[active];

  return (
    <section
      id="insights-preview"
      aria-label="Chapter thoughts and insights"
      style={{ position: 'relative', padding: '110px 0', overflow: 'hidden' }}
    >
      {/* Subtle circuit line tying into section rhythm */}
      <svg
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '2px',
          height: '84px',
          opacity: 0.45,
        }}
      >
        <line x1="1" y1="0" x2="1" y2="84" stroke="#1c3a66" strokeWidth="2" />
      </svg>

      <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        {/* Header matching Achievements & Gallery */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ width: '24px', height: '1px', background: '#3b82f6' }} />
            <p
              style={{
                color: '#7db8ff',
                fontSize: '0.7rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                fontWeight: 700,
                margin: 0,
                fontFamily: 'Inter, sans-serif',
              }}
            >
              Student Voices & Ideas
            </p>
            <span style={{ width: '24px', height: '1px', background: '#3b82f6' }} />
          </div>

          <h2
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3.3rem)',
              fontWeight: 900,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#fff',
              margin: 0,
            }}
          >
            CHAPTER{' '}
            <span style={{ color: '#7db8ff', textShadow: '0 0 22px rgba(59,130,246,0.6)' }}>
              INSIGHTS
            </span>
          </h2>
        </div>

        {/* Bespoke Interactive Chronicle Panel */}
        <div className="insight-stage">
          {/* Left: Selector rail */}
          <div className="insight-rail" role="tablist" aria-label="Chapter insight topics">
            {CHRONICLES.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(idx)}
                  className={`insight-tab ${isSelected ? 'is-active' : ''}`}
                >
                  <span className="insight-tab__code">{item.code}</span>
                  <div className="insight-tab__text">
                    <span className="insight-tab__pillar">{item.pillar}</span>
                    <span className="insight-tab__title">{item.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active editorial panel */}
          <div className="insight-panel">
            <span className="insight-panel__trace" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="insight-panel__inner"
              >
                <div className="insight-panel__media">
                  <img
                    src={encodeURI(current.image)}
                    alt={current.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%' }}
                  />
                  <div className="insight-panel__mediaOverlay" />
                  <span className="insight-panel__badge">{current.pillar}</span>
                  <span className="insight-panel__index">{current.code} / 0{CHRONICLES.length}</span>
                </div>

                <div className="insight-panel__body">
                  <h3 className="insight-panel__title">{current.title}</h3>
                  <p className="insight-panel__thesis">“{current.thesis}”</p>
                  <p className="insight-panel__excerpt">{current.excerpt}</p>

                  <div className="insight-panel__footer">
                    <div className="insight-panel__takeaway">
                      <span className="insight-panel__dot" />
                      <span>{current.takeaway}</span>
                    </div>

                    <Link to="/insights" className="insight-panel__cta">
                      <span>Open Full Chronicle</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        .insight-stage {
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.32fr);
          gap: 24px;
          align-items: stretch;
        }
        .insight-rail {
          display: flex;
          flex-direction: column;
          gap: 10px;
          justify-content: space-between;
        }
        .insight-tab {
          all: unset;
          box-sizing: border-box;
          cursor: pointer;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 14px 16px;
          border-radius: 14px;
          background: rgba(17, 21, 31, 0.45);
          border: 1px solid rgba(59, 130, 246, 0.14);
          transition: all 0.25s ease;
        }
        .insight-tab:hover {
          border-color: rgba(125, 184, 255, 0.4);
          background: rgba(17, 21, 31, 0.72);
        }
        .insight-tab.is-active {
          background: linear-gradient(135deg, rgba(56, 189, 248, 0.14), rgba(17, 21, 31, 0.85));
          border-color: rgba(56, 189, 248, 0.55);
          box-shadow: 0 12px 32px -14px rgba(56, 189, 248, 0.4);
        }
        .insight-tab__code {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.76rem;
          font-weight: 900;
          color: #38bdf8;
          padding-top: 2px;
          flex-shrink: 0;
        }
        .insight-tab__text {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .insight-tab__pillar {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #7db8ff;
        }
        .insight-tab__title {
          font-family: 'Inter', sans-serif;
          font-size: 0.83rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.88);
          line-height: 1.38;
        }
        .insight-panel {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          background: rgba(17, 21, 31, 0.65);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(56, 189, 248, 0.22);
          box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.75);
        }
        .insight-panel__trace {
          position: absolute;
          top: 0;
          left: -25%;
          width: 35%;
          height: 2px;
          background: linear-gradient(to right, transparent, #38bdf8, transparent);
          box-shadow: 0 0 12px #38bdf8;
          animation: insightTrace 5s linear infinite;
          z-index: 3;
        }
        @keyframes insightTrace {
          from { left: -25%; }
          to { left: 105%; }
        }
        .insight-panel__inner {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .insight-panel__media {
          position: relative;
          height: 240px;
          overflow: hidden;
        }
        .insight-panel__mediaOverlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(17, 21, 31, 0.95) 0%, rgba(17, 21, 31, 0.2) 55%, transparent 100%);
        }
        .insight-panel__badge {
          position: absolute;
          top: 14px;
          left: 16px;
          padding: 4px 12px;
          border-radius: 999px;
          background: rgba(3, 7, 18, 0.78);
          border: 1px solid rgba(56, 189, 248, 0.35);
          color: #7dd3fc;
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .insight-panel__index {
          position: absolute;
          top: 14px;
          right: 16px;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.68rem;
          color: rgba(255, 255, 255, 0.7);
          background: rgba(3, 7, 18, 0.72);
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }
        .insight-panel__body {
          padding: 22px 26px 26px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }
        .insight-panel__title {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.15rem;
          font-weight: 800;
          color: #fff;
          line-height: 1.35;
          margin: 0;
        }
        .insight-panel__thesis {
          color: #7dd3fc;
          font-size: 0.88rem;
          font-weight: 500;
          line-height: 1.6;
          border-left: 2px solid #38bdf8;
          padding-left: 12px;
          margin: 0;
        }
        .insight-panel__excerpt {
          color: rgba(255, 255, 255, 0.65);
          font-size: 0.85rem;
          line-height: 1.7;
          margin: 0;
        }
        .insight-panel__footer {
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid rgba(56, 189, 248, 0.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .insight-panel__takeaway {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: rgba(255, 255, 255, 0.75);
          font-size: 0.78rem;
          font-weight: 500;
        }
        .insight-panel__dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #38bdf8;
          box-shadow: 0 0 8px #38bdf8;
        }
        .insight-panel__cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          border-radius: 999px;
          background: rgba(56, 189, 248, 0.14);
          border: 1px solid rgba(56, 189, 248, 0.4);
          color: #bae6fd;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.64rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .insight-panel__cta:hover {
          background: rgba(56, 189, 248, 0.25);
          color: #fff;
          box-shadow: 0 0 18px rgba(56, 189, 248, 0.35);
        }
        @media (max-width: 900px) {
          .insight-stage {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .insight-panel__media {
            height: 190px;
          }
          .insight-panel__body {
            padding: 18px 16px 20px;
          }
          .insight-tab {
            padding: 12px;
            gap: 10px;
          }
        }
      `}</style>
    </section>
  );
}
