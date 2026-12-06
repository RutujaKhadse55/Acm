import { useEffect, useMemo, useRef, useState } from 'react';

import { useInView } from '../hooks/useInView';
import { useScrollProgress } from '../hooks/useScrollProgress';
import TeamShowcaseCarousel from '../components/TeamShowcaseCarousel';

/* ============================================================
   DATA — adding a new member only requires editing these arrays
   ============================================================ */

const hodCoordinator = {
  name: 'Dr. Seema Kedar',
  role: 'Head of Department (HOD)',
  department: 'Department of Computer Engineering',
  image: '/Images/team/seemah.jpeg',
  linkedin: '#',
  bio: 'Leading the Department of Computer Engineering with vision and dedication — fostering innovation, research, and student excellence.',
};

const facultyCoordinator = {
  name: 'Prof. Ashwini Bhosale',
  role: 'Faculty Coordinator',
  department: 'Department of Computer Engineering',
  image: '/Images/mam.jpeg',
  linkedin: '#',
  bio: 'Guiding the chapter with a steady hand — turning curious students into builders, and builders into leaders.',
};

const coreTeam = [
  { name: 'Harshal Borase', role: 'President', department: 'Core Committee', image: '/Images/team/harshalborse.jpeg', linkedin: '#', bio: 'Leads the ACM RSCOE chapter vision, strategy, and cross-team execution.' },
  { name: 'Shikha Singh', role: 'Vice-President', department: 'Core Committee', image: '/Images/team/shikha.jpeg', linkedin: '#', bio: 'Supports chapter leadership and coordinates operations across all teams.' },
  { name: 'Vivek Dalimbkar', role: 'Treasurer', department: 'Core Committee', image: '/Images/team/vivek.jpeg', linkedin: '#', bio: 'Manages chapter budgets, financial planning, and event resource allocation.' },
  { name: 'Prachi Zodage', role: 'Secretary', department: 'Core Committee', image: '/Images/team/prachi.jpeg', linkedin: '#', bio: 'Maintains official records, documentation, and chapter communications.' },
];

const leadsTeam = [
  { name: 'Rutuja Khadse', role: 'Team Head', domain: 'Web Team', image: '/Images/team/rutuja.jpeg', linkedin: '#', bio: 'Architects the ACM RSCOE web platform, interactive portals, and modern React user experiences.' },
  { name: 'Nimisha Joshi', role: 'Team Head', domain: 'Design Team', image: '/Images/team/nimisha.jpeg', linkedin: '#', bio: 'Shapes visual identity, event branding, UI/UX systems, and creative assets across all chapter programs.' },
  { name: 'Swarali Narwade', role: 'Team Head', domain: 'PR Team', image: '/Images/team/swarali.jpeg', linkedin: '#', bio: 'Drives chapter outreach, campus engagement, public relations, and student community partnerships.' },
  { name: 'Shreyas Magar', role: 'Team Head', domain: 'Event Management', image: '/Images/team/shreyashmagar.jpeg', linkedin: '#', bio: 'Orchestrates flagship hackathons, technical seminars, logistics, and seamless on-ground event execution.' },
  { name: 'Tejas Gokhale', role: 'Team Head', domain: 'Video Editing', image: '/Images/team/Tejas_Gokhale .jpg.jpeg', linkedin: '#', bio: 'Produces chapter aftermovies, reels, and storytelling media capturing every hackathon and milestone.' },
  { name: 'Shivani Suryawanshi', role: 'Team Head', domain: 'AI/ML Team', image: '/Images/team/shivani.jpeg', linkedin: '#', bio: 'Leads machine learning workshops, applied AI research cohorts, and Gen-AI technical mentorship.' },
  { name: 'Roshani Patil', role: 'Team Head', domain: 'Android Team', image: '/Images/team/roshini.jpeg', linkedin: '#', bio: 'Guides Kotlin, Jetpack Compose, and mobile application engineering initiatives across student cohorts.' },
  { name: 'Pratik Shrishrimal', role: 'Team Head', domain: 'Sponsorship Team', image: '/Images/team/pratik.jpg', linkedin: '#', bio: 'Builds industry sponsorships, corporate collaborations, and funding support for chapter hackathons.' },
  { name: 'Yuvraj Kadam', role: 'Team Head', domain: 'Social Media Team', image: '/Images/team/yuvraj.png', linkedin: '#', bio: 'Curates ACM RSCOE digital storytelling, campaign growth, and community highlights across social channels.' },
];

const STUDENT_TEAM_MEMBERS = [
  ...coreTeam.map((m) => ({ ...m, group: 'core' })),
  ...leadsTeam.map((m) => ({ ...m, group: 'leads' })),
];

const teamHeroImage = '/Images/team/teamacmgroup.jpeg';

/* ============================================================
   SHARED PRIMITIVES
   ============================================================ */

function PlaceholderImg({ src, alt, className = '', fallbackBg = true, rounded = false }) {
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setBroken(false);
  }, [src]);

  if (!src || broken) {
    const initials = (alt || 'ACM')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
    return (
      <div
        className={className}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: rounded ? 999 : 0,
          background: fallbackBg ? 'radial-gradient(circle at 50% 35%, rgba(56,189,248,0.18), rgba(3,7,18,0.92))' : 'transparent',
          border: '1px solid rgba(56,189,248,0.20)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 800,
          fontSize: '2rem',
          letterSpacing: '0.08em',
          color: '#38bdf8',
          textShadow: '0 0 18px rgba(56,189,248,0.45)',
        }}
        aria-label={alt}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      className={className}
      src={encodeURI(src)}
      alt={alt}
      draggable={false}
      onError={() => setBroken(true)}
      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%', display: 'block' }}
    />
  );
}

/* ============================================================
   HERO — panoramic banner that morphs into a vertical portrait
   ============================================================ */

function ParticleField({ count = 18 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.round(Math.random() * 100),
        size: 2 + Math.round(Math.random() * 4),
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 14,
        drift: (Math.random() - 0.5) * 60,
      })),
    [count]
  );

  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle-field__dot"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * TeamHero
 * Unfolding sliding panels on mount, camera focus pull, scale zoom,
 * and scroll-driven container shrink upward.
 */
function TeamHero() {
  const cardRef = useRef(null);
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const [unfolded, setUnfolded] = useState(false);
  const [focusZoom, setFocusZoom] = useState(false);
  const [showSweep, setShowSweep] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.1, once: true });

  const [scrollRef, progress] = useScrollProgress({ range: 0.85 });

  useEffect(() => {
    if (inView) {
      const t1 = setTimeout(() => setUnfolded(true), 200);
      const t2 = setTimeout(() => setFocusZoom(true), 2400);
      const t3 = setTimeout(() => setShowSweep(true), 2900);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [inView]);

  const onMouseMove = (e) => {
    if (!focusZoom) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setGlow({ x: px * 100, y: py * 100 });
    setTilt({ rx: (0.5 - py) * 3.2, ry: (px - 0.5) * 3.2 });
  };

  const onMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const widthVal = 100 - progress * 18;
  const heightVal = 80 - progress * 20;
  const radiusVal = progress * 24;

  return (
    <div ref={scrollRef} className="team-hero-wrap" style={{ position: 'relative' }}>
      <div
        ref={ref}
        className="team-hero-sticky"
        style={{
          position: 'sticky',
          top: '80px',
          height: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          zIndex: 10,
        }}
      >
        <div
          ref={cardRef}
          className={`team-hero-card ${unfolded ? 'team-hero-card--unfolded' : ''}`}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{
            width: `${widthVal}vw`,
            height: `${heightVal}vh`,
            borderRadius: `${radiusVal}px`,
            position: 'relative',
            overflow: 'hidden',
            boxShadow: `0 0 ${progress * 50}px rgba(56, 189, 248, ${0.15 * progress})`,
            border: progress > 0.05 ? `${progress * 1.5}px solid rgba(56, 189, 248, 0.2)` : 'none',
            '--gx': `${glow.x}%`,
            '--gy': `${glow.y}%`,
            transition: 'border-radius 0.08s ease, width 0.08s ease, height 0.08s ease, border 0.08s ease',
          }}
        >
          <div className="hero-morph__glowBg" />
          <ParticleField count={16} />
          <div className="hero-light-rays" />

          {/* Sliding panels */}
          <div
            className="hero-curtain hero-curtain--left"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '50%',
              height: '100%',
              background: '#030712',
              zIndex: 10,
              transform: unfolded ? 'translateX(-100%)' : 'translateX(0)',
              transition: 'transform 2.2s cubic-bezier(0.25, 1, 0.3, 1)',
            }}
          />
          <div
            className="hero-curtain hero-curtain--right"
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: '50%',
              height: '100%',
              background: '#030712',
              zIndex: 10,
              transform: unfolded ? 'translateX(100%)' : 'translateX(0)',
              transition: 'transform 2.2s cubic-bezier(0.25, 1, 0.3, 1)',
            }}
          />
          <div
            className="hero-seam"
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background: '#38bdf8',
              boxShadow: '0 0 15px #38bdf8, 0 0 30px #0ea5e9',
              zIndex: 11,
              transform: 'translateX(-50%)',
              opacity: unfolded ? 0 : 1,
              transition: 'opacity 0.8s ease-in-out',
              pointerEvents: 'none',
            }}
          />

          <img
            className="hero-image"
            src={teamHeroImage}
            alt="The ACM RSCOE team"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${focusZoom ? 1.05 : 1.0}) translate(${tilt.rx * -3}px, ${tilt.ry * -3}px)`,
              filter: unfolded ? 'blur(0px)' : 'blur(8px)',
              transition: 'transform 1.8s cubic-bezier(0.25, 1, 0.5, 1), filter 2.0s ease',
            }}
          />

          {showSweep && (
            <div
              className="hero-sweep-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%)',
                zIndex: 5,
                pointerEvents: 'none',
                animation: 'sweepOnce 1.6s ease-in-out forwards',
              }}
            />
          )}

          <div className="hero-morph__overlay" />
          <div className="hero-morph__vignette" />

          <div className={`hero-morph__panel ${unfolded ? 'hero-morph__panel--in' : ''}`} style={{ transitionDelay: '2.0s' }}>
            <div className="hero-morph__panel-inner" style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(56, 189, 248, 0.18)' }}>
              <div className="hero-morph__title">OUR TEAM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   FACULTY COORDINATORS (Light Editorial Layout Matching Profile View)
   ============================================================ */

function FacultyEditorialCard({ data, index, total }) {
  const parts = data.name.split(' ');
  const lead = parts.slice(0, -1).join(' ');
  const last = parts[parts.length - 1] || '';

  return (
    <div className="tsc-faculty-item">
      <div className="tsc-detail-topbar">
        <span className="tsc-detail-kicker">
          {data.role} • {data.department}
        </span>
        <span className="tsc-counter-tot">
          {index + 1} / {total}
        </span>
      </div>

      <h3 className="tsc-detail-nameBanner">
        {lead && <span className="tsc-detail-nameMuted">{lead} </span>}
        <span>{last}</span>
      </h3>

      <div className="tsc-detail-grid">
        <div className="tsc-detail-photo">
          <PlaceholderImg src={data.image} alt={data.name} />
        </div>

        <div className="tsc-detail-panel">
          <div className="tsc-detail-topRow">
            <p className="tsc-detail-bio">{data.bio}</p>

            <div className="tsc-seal" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="tsc-seal-spin">
                <defs>
                  <path
                    id={`facultySealPath-${index}`}
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#0369a1"
                  fontSize="7.4"
                  fontWeight="800"
                  fontFamily="Orbitron, sans-serif"
                  letterSpacing="2"
                >
                  <textPath href={`#facultySealPath-${index}`}>
                    • ACM RSCOE • CHAPTER MENTOR
                  </textPath>
                </text>
              </svg>
              <span className="tsc-seal-core">ACM</span>
            </div>
          </div>

          <div className="tsc-detail-stats">
            <div>
              <div className="tsc-stat-val">{data.role}</div>
              <div className="tsc-stat-lbl">Leadership Role</div>
            </div>
            <div>
              <div className="tsc-stat-val">{data.department}</div>
              <div className="tsc-stat-lbl">Department</div>
            </div>
            <div>
              <div className="tsc-stat-val">JSPM RSCOE</div>
              <div className="tsc-stat-lbl">Student Chapter</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FacultySection() {
  const facultyList = [hodCoordinator, facultyCoordinator];

  return (
    <section className="tsc-faculty-section" aria-label="Faculty Coordinators">
      <div className="tsc-inner">
        <div className="tsc-faculty-header">
          <p className="tsc-eyebrow">Department Leadership</p>
          <h2 className="tsc-heading">
            FACULTY <span className="tsc-heading-accent">COORDINATORS</span>
          </h2>
        </div>

        <div className="tsc-faculty-list">
          {facultyList.map((person, idx) => (
            <FacultyEditorialCard
              key={person.name}
              data={person}
              index={idx}
              total={facultyList.length}
            />
          ))}
        </div>

        <div className="tsc-faculty-divider" aria-hidden="true" />
      </div>
    </section>
  );
}

/* ============================================================
   PAGE
   ============================================================ */

export default function TeamPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '80px',
        background: 'linear-gradient(180deg, #030712 0%, #060d1f 100%)',
        position: 'relative',
        overflowX: 'clip',
      }}
      aria-label="Team page"
    >
      <style>{`
        /* ---------------- HERO LIGHT RAYS & SWEEP ---------------- */
        .hero-light-rays {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            45deg,
            rgba(56, 189, 248, 0.025) 0px,
            rgba(56, 189, 248, 0.025) 2px,
            transparent 2px,
            transparent 12px
          );
          pointer-events: none;
          z-index: 2;
        }

        @keyframes sweepOnce {
          0% { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(200%) skewX(-15deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; }
        }

        .team-section-title{margin:0 auto;text-align:center;}
        .team-section-title__eyebrow{color:#38bdf8;font-size:0.7rem;letter-spacing:0.35em;text-transform:uppercase;font-weight:600;margin-bottom:12px;font-family:'Inter',sans-serif;}
        .team-section-title__h2{font-family:'Orbitron',sans-serif;font-size:clamp(2rem,4vw,3.5rem);font-weight:900;letter-spacing:0.1em;text-transform:uppercase;color:#fff;margin:0;}
        .team-section-title__accent{color:#38bdf8;text-shadow:0 0 20px rgba(56,189,248,0.5);}

        .container-1300{max-width:1320px;margin:0 auto;padding:0 20px;}

        /* ---------------- HERO MORPH ---------------- */
        .hero-morph__overlay{
          position:absolute;inset:0;
          background:linear-gradient(110deg, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0.06) 40%, rgba(3,7,18,0.7) 100%);
        }
        .hero-morph__vignette{position:absolute;inset:0;box-shadow:inset 0 0 120px rgba(0,0,0,0.55);pointer-events:none;}
        .hero-morph__glowBg{
          position:absolute; inset:0; z-index:-1;
          background:radial-gradient(420px circle at var(--gx,50%) var(--gy,50%), rgba(56,189,248,0.35), transparent 60%);
          opacity:0.9; filter:blur(6px); pointer-events:none;
        }
        .hero-morph__panel{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);width:min(92%, 760px);transition:opacity 200ms linear;}
        .hero-morph__panel-inner{padding:20px 22px;border-radius:18px;background:rgba(255,255,255,0.05);border:1px solid rgba(56,189,248,0.22);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 0 28px rgba(56,189,248,0.12);text-align:center;}
        .hero-morph__title{font-family:'Orbitron',sans-serif;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#fff;font-size:clamp(1.6rem,4vw,2.6rem);margin:0;}

        .particle-field{position:absolute;inset:0;overflow:hidden;pointer-events:none;}
        .particle-field__dot{
          position:absolute; bottom:-10px; border-radius:999px;
          background:radial-gradient(circle, rgba(125,211,252,0.95), rgba(56,189,248,0.1));
          box-shadow:0 0 8px rgba(56,189,248,0.7);
          animation-name:particleFloat; animation-timing-function:ease-in; animation-iteration-count:infinite;
        }
        @keyframes particleFloat{
          0%{transform:translate(0,0);opacity:0;}
          10%{opacity:0.9;}
          100%{transform:translate(var(--drift), -340px);opacity:0;}
        }
      `}</style>

      <TeamHero />

      <FacultySection />

      <TeamShowcaseCarousel members={STUDENT_TEAM_MEMBERS} />
    </main>
  );
}
