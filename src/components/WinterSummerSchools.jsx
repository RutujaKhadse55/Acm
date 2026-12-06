import { useState } from 'react';
import { motion } from 'framer-motion';
import { Snowflake, Sun, GraduationCap, Sparkles, ExternalLink, Award, Users, Compass } from 'lucide-react';

const WINTER_SCHOOL_2026 = [
  {
    name: 'Shikha Singh',
    school: 'AI-Infused Software Engineering: Research and Practice (Women Only)',
    year: '2026',
    program: 'ACM India Winter School',
    tag: 'Women Only Track',
    image: '/Images/team/shikha.jpeg',
    role: 'Vice-President • ACM RSCOE',
  },
  {
    name: 'Harshal Borse',
    school: 'Agentic AI: Data, Memory, and Systems for Autonomous AI (Members Only)',
    year: '2026',
    program: 'ACM India Winter School',
    tag: 'Members Only Track',
    image: '/Images/team/harshalborse.jpeg',
    role: 'President • ACM RSCOE',
  },
  {
    name: 'Shreyash Magar',
    school: 'Trustworthy Scientific Machine Learning',
    year: '2026',
    program: 'ACM India Winter School',
    tag: 'Research Track',
    image: '/Images/team/shreyashmagar.jpeg',
    role: 'Team Head • ACM RSCOE',
  },
  {
    name: 'Vivek Dalimbkar',
    school: 'Agentic AI: Data, Memory, and Systems for Autonomous AI (Members Only)',
    year: '2026',
    program: 'ACM India Winter School',
    tag: 'Members Only Track',
    image: '/Images/team/vivek.jpeg',
    role: 'Treasurer • ACM RSCOE',
  },
];

const SUMMER_SCHOOL_2026 = [
  {
    name: 'Rutuja Khadse',
    school: 'Systems for M (Women Only)',
    year: '2026',
    program: 'ACM India Summer School',
    tag: 'Women Only Track',
    image: '/Images/team/rutuja.jpeg',
    role: 'Web Team Head • ACM RSCOE',
  },
  {
    name: 'Yuvraj Kadam',
    school: 'Natural Language Models for Language Technology Development',
    year: '2026',
    program: 'ACM India Summer School',
    tag: 'NLP & AI Track',
    image: '/Images/team/yuvraj.png',
    role: 'Social Media Head • ACM RSCOE',
  },
  {
    name: 'Shivani Suryawanshi',
    school: 'Symmetric Key Cryptography',
    year: '2026',
    program: 'ACM India Summer School',
    tag: 'Security Track',
    image: '/Images/team/shivani.jpeg',
    role: 'AI/ML Team Head • ACM RSCOE',
  },
];

const SCHOOL_BENEFITS = [
  {
    icon: GraduationCap,
    title: 'Premier Host Institutes',
    desc: 'Held across leading IITs, IIITs, NITs, and top research centers with distinguished ACM faculty and scientists.',
  },
  {
    icon: Users,
    title: 'Inclusive & Specialized Tracks',
    desc: 'Dedicated Women-Only and ACM Student Member cohorts designed to accelerate research depth in AI, Systems, and Security.',
  },
  {
    icon: Compass,
    title: 'Research-to-Career Launchpad',
    desc: 'Hands-on labs, national peer networking, and direct mentorship that prepare students for top R&D roles and higher studies.',
  },
];

function ScholarCard({ student, accent, index }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="school-scholar-card"
      style={{
        borderColor: accent.border,
        background: 'rgba(255, 255, 255, 0.97)',
        color: '#0f172a',
        boxShadow: `0 18px 40px -18px ${accent.glow}`,
      }}
    >
      <div
        className="school-scholar-card__trace"
        style={{
          background: `linear-gradient(to right, transparent, ${accent.color}, transparent)`,
          boxShadow: `0 0 12px ${accent.color}`,
        }}
        aria-hidden="true"
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <span
          style={{
            padding: '4px 11px',
            borderRadius: '999px',
            background: accent.pillBg,
            border: `1px solid ${accent.pillBorder}`,
            color: accent.pillText,
            fontSize: '0.62rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {student.tag}
        </span>
        <span
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '0.68rem',
            fontWeight: 700,
            color: '#475569',
          }}
        >
          Year: {student.year}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
        <div
          style={{
            width: '74px',
            height: '74px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: `2.5px solid ${accent.color}`,
            boxShadow: `0 0 18px ${accent.glow}`,
            flexShrink: 0,
            background: '#e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {imgError ? (
            <span style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 800, color: accent.pillText, fontSize: '1.2rem' }}>
              {student.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </span>
          ) : (
            <img
              src={encodeURI(student.image)}
              alt={student.name}
              onError={() => setImgError(true)}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%' }}
            />
          )}
        </div>

        <div>
          <h4
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '1.02rem',
              fontWeight: 800,
              color: '#0f172a',
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            {student.name}
          </h4>
          <p
            style={{
              color: accent.pillText,
              fontSize: '0.72rem',
              fontWeight: 700,
              marginTop: '4px',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            {student.role}
          </p>
        </div>
      </div>

      <div
        style={{
          padding: '13px 15px',
          borderRadius: '12px',
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          marginTop: 'auto',
        }}
      >
        <div
          style={{
            fontSize: '0.6rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#64748b',
            fontWeight: 700,
            marginBottom: '5px',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Selected For ({student.program})
        </div>
        <div
          style={{
            color: '#0f172a',
            fontSize: '0.84rem',
            fontWeight: 700,
            lineHeight: 1.5,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {student.school}
        </div>
      </div>
    </motion.article>
  );
}

export default function WinterSummerSchools() {
  const [season, setSeason] = useState('all');

  const showWinter = season === 'all' || season === 'winter';
  const showSummer = season === 'all' || season === 'summer';

  return (
    <section
      id="winter-summer-schools"
      aria-label="ACM India Winter and Summer Schools 2026"
      style={{
        padding: '110px 0',
        position: 'relative',
        borderTop: '1px solid rgba(56,189,248,0.08)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ width: '28px', height: '1px', background: '#38bdf8' }} />
            <span style={{ color: '#38bdf8', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>
              National Research Selections • 2026
            </span>
            <span style={{ width: '28px', height: '1px', background: '#38bdf8' }} />
          </div>

          <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.6rem, 3.8vw, 2.7rem)', fontWeight: 900, color: '#fff', letterSpacing: '0.07em', marginBottom: '14px' }}>
            ACM INDIA <span style={{ color: '#38bdf8', textShadow: '0 0 24px rgba(56,189,248,0.45)' }}>WINTER &amp; SUMMER</span> SCHOOLS
          </h2>

          <p style={{ color: 'rgba(255,255,255,0.58)', fontFamily: 'Inter, sans-serif', fontSize: '0.92rem', maxWidth: '680px', margin: '0 auto 28px', lineHeight: 1.75 }}>
            Seven ACM RSCOE scholars were competitively selected across India for the prestigious 2026 ACM India Winter and Summer Schools — representing our chapter on national research stages.
          </p>

          {/* Filter pills */}
          <div style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
            {[
              { id: 'all', label: `All Selections (${WINTER_SCHOOL_2026.length + SUMMER_SCHOOL_2026.length})` },
              { id: 'winter', label: `Winter School 2026 (${WINTER_SCHOOL_2026.length})` },
              { id: 'summer', label: `Summer School 2026 (${SUMMER_SCHOOL_2026.length})` },
            ].map((tab) => {
              const active = season === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSeason(tab.id)}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '999px',
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    border: active ? '1px solid #38bdf8' : '1px solid rgba(56,189,248,0.22)',
                    background: active ? 'rgba(56,189,248,0.16)' : 'rgba(255,255,255,0.03)',
                    color: active ? '#fff' : 'rgba(255,255,255,0.65)',
                    boxShadow: active ? '0 0 18px rgba(56,189,248,0.25)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Winter School 2026 */}
        {showWinter && (
          <div style={{ marginBottom: showSummer ? '54px' : '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(56,189,248,0.14)',
                  border: '1px solid rgba(56,189,248,0.35)',
                }}
              >
                <Snowflake size={18} color="#38bdf8" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.15rem', fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '0.06em' }}>
                  ACM INDIA WINTER SCHOOL <span style={{ color: '#38bdf8' }}>2026</span>
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.76rem', margin: '2px 0 0' }}>
                  Selected Scholars &amp; Specialized Tracks
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '22px' }}>
              {WINTER_SCHOOL_2026.map((student, idx) => (
                <ScholarCard
                  key={student.name}
                  student={student}
                  index={idx}
                  accent={{
                    color: '#0284c7',
                    border: 'rgba(56,189,248,0.4)',
                    glow: 'rgba(56,189,248,0.3)',
                    pillBg: '#e0f2fe',
                    pillBorder: '#7dd3fc',
                    pillText: '#0369a1',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Summer School 2026 */}
        {showSummer && (
          <div style={{ marginBottom: '56px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(251,191,36,0.14)',
                  border: '1px solid rgba(251,191,36,0.35)',
                }}
              >
                <Sun size={18} color="#fbbf24" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.15rem', fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '0.06em' }}>
                  ACM INDIA SUMMER SCHOOL <span style={{ color: '#fbbf24' }}>2026</span>
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.76rem', margin: '2px 0 0' }}>
                  Selected Scholars &amp; Specialized Tracks
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '22px' }}>
              {SUMMER_SCHOOL_2026.map((student, idx) => (
                <ScholarCard
                  key={student.name}
                  student={student}
                  index={idx}
                  accent={{
                    color: '#d97706',
                    border: 'rgba(251,191,36,0.45)',
                    glow: 'rgba(245,158,11,0.28)',
                    pillBg: '#fef3c7',
                    pillBorder: '#fcd34d',
                    pillText: '#b45309',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Promotional & Informational Banner about ACM India Schools */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            borderRadius: '20px',
            padding: '32px',
            background: 'linear-gradient(135deg, rgba(14,165,233,0.10), rgba(167,139,250,0.06), rgba(3,7,18,0.92))',
            border: '1px solid rgba(56,189,248,0.28)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Award size={24} color="#38bdf8" />
              <div>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7dd3fc', fontWeight: 700 }}>
                  Why Apply Through ACM RSCOE?
                </div>
                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.05rem, 2.2vw, 1.35rem)', fontWeight: 900, color: '#fff', margin: '3px 0 0' }}>
                  ABOUT ACM INDIA SUMMER &amp; WINTER SCHOOLS
                </h3>
              </div>
            </div>

            <a
              href="https://india.acm.org/education/acm-india-summer-and-winter-schools"
              target="_blank"
              rel="noopener noreferrer"
              className="membership-btn-premium"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.66rem', textDecoration: 'none', padding: '10px 18px' }}
            >
              <span>Explore ACM India Schools</span>
              <ExternalLink size={14} />
            </a>
          </div>

          <p style={{ color: 'rgba(255,255,255,0.74)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '22px', maxWidth: '920px' }}>
            ACM India Summer and Winter Schools are intensive two-week national programs designed to give talented undergraduate and postgraduate students direct exposure to cutting-edge computer science research. With specialized Women-Only and ACM Member tracks hosted at India’s premier engineering campuses, selected students learn directly from top researchers, build deep technical foundations, and bring that knowledge back to empower our RSCOE chapter.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
            {SCHOOL_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    padding: '16px 18px',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(56,189,248,0.16)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '8px' }}>
                    <Sparkles size={14} color="#38bdf8" />
                    <Icon size={16} color="#7dd3fc" />
                    <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.78rem', fontWeight: 700, color: '#fff' }}>
                      {item.title}
                    </span>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', lineHeight: 1.6, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <style>{`
        .school-scholar-card {
          position: relative;
          overflow: hidden;
          border-radius: 18px;
          border: 1px solid rgba(56,189,248,0.28);
          padding: 22px;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          display: flex;
          flex-direction: column;
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }
        .school-scholar-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 40px -18px rgba(56,189,248,0.38);
        }
        .school-scholar-card__trace {
          position: absolute;
          top: 0;
          left: -25%;
          width: 35%;
          height: 2px;
          animation: traceMove 4.5s linear infinite;
        }
      `}</style>
    </section>
  );
}
