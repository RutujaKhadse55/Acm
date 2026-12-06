import { useEffect, useMemo, useRef, useState } from 'react';

import { useInView } from '../hooks/useInView';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useTilt } from '../hooks/useTilt';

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
  { name: 'Rutuja Khadse', role: 'Team Head', domain: 'Web Team', image: '/Images/team/rutuja.jpeg', linkedin: '#' },
  { name: 'Nimisha Joshi', role: 'Team Head', domain: 'Design Team', image: '/Images/team/nimisha.jpeg', linkedin: '#' },
  { name: 'Swarali Narwade', role: 'Team Head', domain: 'PR Team', image: '/Images/team/swarali.jpeg', linkedin: '#' },
  { name: 'Shreyas Magar', role: 'Team Head', domain: 'Event Management', image: '/Images/team/shreyashmagar.jpeg', linkedin: '#' },
  { name: 'Tejas Gokhale', role: 'Team Head', domain: 'Video Editing', image: '/Images/team/Tejas_Gokhale .jpg.jpeg', linkedin: '#' },
  { name: 'Shivani Suryawanshi', role: 'Team Head', domain: 'AI/ML Team', image: '/Images/team/shivani.jpeg', linkedin: '#' },
  { name: 'Roshani Patil', role: 'Team Head', domain: 'Android Team', image: '/Images/team/roshini.jpeg', linkedin: '#' },
  { name: 'Pratik Shrishrimal', role: 'Team Head', domain: 'Sponsorship Team', image: '/Images/team/pratik.jpg', linkedin: '#' },
  { name: 'Yuvraj Kadam', role: 'Team Head', domain: 'Social Media Team', image: '/Images/team/yuvraj.png', linkedin: '#' },
];

const teamHeroImage = '/Images/team/teamacmgroup.jpeg';

/* ============================================================
   SHARED PRIMITIVES
   ============================================================ */

function SectionTitle({ eyebrow, title, accentWord }) {
  return (
    <div className="team-section-title" aria-label={eyebrow}>
      <p className="team-section-title__eyebrow">{eyebrow}</p>
      <h2 className="team-section-title__h2">
        {title} <span className="team-section-title__accent">{accentWord}</span>
      </h2>
    </div>
  );
}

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

function IconLink({ href, label, kind }) {
  const isValid = Boolean(href && href !== '#');
  const icons = {
    linkedin: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6.94 8.5H4V20H6.94V8.5Z" fill="currentColor" />
        <path d="M5.47 4C4.63 4 4 4.7 4 5.52C4 6.34 4.63 7.04 5.47 7.04C6.31 7.04 6.94 6.34 6.94 5.52C6.94 4.7 6.31 4 5.47 4Z" fill="currentColor" />
        <path d="M20 20H17.06V14.35C17.06 13.03 16.78 12.19 15.48 12.19C14.36 12.19 13.98 12.95 13.98 14.2V20H11.04V8.5H13.87V9.99H13.91C14.29 9.27 15.24 8.32 16.64 8.32C19.04 8.32 20 9.86 20 12.52V20Z" fill="currentColor" />
      </svg>
    ),
  };

  return (
    <a
      href={isValid ? href : undefined}
      target={isValid ? '_blank' : undefined}
      rel={isValid ? 'noreferrer' : undefined}
      aria-label={label}
      className={`social-icon ${isValid ? '' : 'social-icon--disabled'}`}
      onClick={(e) => {
        if (!isValid) e.preventDefault();
      }}
    >
      {icons[kind]}
    </a>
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
   FACULTY SPOTLIGHT
   ============================================================ */

function FacultySpotlight({ data }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [ref, inView] = useInView({ threshold: 0.25, once: true });

  const onMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="container-1300" style={{ padding: '26px 0 18px' }}>
      <div
        ref={ref}
        className={`faculty-spotlight ${inView ? 'faculty-spotlight--in' : ''}`}
      >
        <div className="faculty-spotlight__blueprint" aria-hidden="true" />
        <div
          ref={cardRef}
          className="faculty-spotlight__card glass-card"
          onMouseMove={onMouseMove}
          style={{ '--sx': `${spot.x}%`, '--sy': `${spot.y}%` }}
        >
          <div className="faculty-spotlight__photoWrap">
            <div className="faculty-spotlight__ring" />
            <PlaceholderImg src={data.image} alt={data.name} rounded className="faculty-spotlight__photo" />
          </div>

          <div className="faculty-spotlight__meta">
            <div className="faculty-spotlight__name">{data.name}</div>
            <div className="faculty-spotlight__role">{data.role}</div>
            <div className="faculty-spotlight__dept">{data.department}</div>
            <p className="faculty-spotlight__bio">{data.bio}</p>
            <div className="faculty-spotlight__social">
              <IconLink href={data.linkedin} label="LinkedIn" kind="linkedin" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PREMIUM PROFILE CARD (core + leads)
   ============================================================ */

function PremiumCard({ person, index, variant }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(7);
  const [inViewRef, inView] = useInView({ threshold: 0.15, once: true });

  const setRefs = (el) => {
    ref.current = el;
    inViewRef.current = el;
  };

  return (
    <article
      ref={setRefs}
      className={`premium-card premium-card--${variant} ${inView ? 'premium-card--in' : ''}`}
      style={{ transitionDelay: `${Math.min(index, 8) * 70}ms` }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      role="group"
      aria-label={`${person.name}, ${person.role}`}
    >
      <div className="premium-card__shine" aria-hidden="true" />
      <div className="premium-card__imgWrap">
        <PlaceholderImg src={person.image} alt={person.name} className="premium-card__img" />
      </div>

      <div className="premium-card__body">
        <div className="premium-card__name">{person.name}</div>
        <div className="premium-card__role">{person.role}</div>
        {person.domain && <div className="premium-card__domain">{person.domain}</div>}
        {person.bio && <p className="premium-card__bio">{person.bio}</p>}

        <div className="premium-card__social">
          <IconLink href={person.linkedin} label="LinkedIn" kind="linkedin" />
        </div>
      </div>
    </article>
  );
}

function PremiumGrid({ people, variant }) {
  return (
    <div className={`premium-grid premium-grid--${variant}`}>
      {people.map((p, idx) => (
        <PremiumCard key={`${p.name}-${idx}`} person={p} index={idx} variant={variant} />
      ))}
    </div>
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
        overflowX: 'hidden',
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

        /* ---------------- FACULTY SPOTLIGHT ---------------- */
        .faculty-spotlight{position:relative;}
        .faculty-spotlight__blueprint{
          position:absolute;inset:-30px;z-index:-1;opacity:0.18;pointer-events:none;
          background-image:linear-gradient(rgba(56,189,248,0.5) 1px, transparent 1px),linear-gradient(90deg, rgba(56,189,248,0.5) 1px, transparent 1px);
          background-size:42px 42px;
          -webkit-mask-image:radial-gradient(circle at 50% 50%, black, transparent 70%);
                  mask-image:radial-gradient(circle at 50% 50%, black, transparent 70%);
        }
        .faculty-spotlight__card{
          max-width:920px;margin:0 auto;padding:30px;border-radius:24px;
          display:flex;gap:26px;align-items:center;flex-wrap:wrap;justify-content:center;
          position:relative;overflow:hidden;
          opacity:0;transform:translateY(30px) scale(0.97);
          transition:opacity 800ms cubic-bezier(.2,.9,.2,1), transform 800ms cubic-bezier(.2,.9,.2,1);
        }
        .faculty-spotlight--in .faculty-spotlight__card{opacity:1;transform:translateY(0) scale(1);animation:facultyFloat 6s ease-in-out 800ms infinite;}
        @keyframes facultyFloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-7px);}}
        .faculty-spotlight__card::before{
          content:'';position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(280px circle at var(--sx,50%) var(--sy,50%), rgba(56,189,248,0.28), transparent 65%);
        }
        .faculty-spotlight__photoWrap{position:relative;width:150px;height:150px;flex:0 0 auto;}
        .faculty-spotlight__ring{position:absolute;inset:-10px;border-radius:999px;border:1px solid rgba(56,189,248,0.4);box-shadow:0 0 30px rgba(56,189,248,0.25);animation:ringPulse 3.2s ease-in-out infinite;}
        @keyframes ringPulse{0%,100%{opacity:0.5;transform:scale(1);}50%{opacity:1;transform:scale(1.04);}}
        .faculty-spotlight__photo{border-radius:999px;border:1px solid rgba(56,189,248,0.3);box-shadow:0 0 28px rgba(56,189,248,0.18);}
        .faculty-spotlight__meta{text-align:left;min-width:0;max-width:480px;flex:1 1 260px;}
        @media (max-width:640px){
          .faculty-spotlight__card{padding:22px 16px;}
          .faculty-spotlight__meta{text-align:center;}
        }
        .faculty-spotlight__name{font-family:'Orbitron',sans-serif;font-weight:900;color:#fff;letter-spacing:0.06em;font-size:1.4rem;}
        .faculty-spotlight__role{margin-top:8px;color:rgba(56,189,248,0.95);font-family:'Inter',sans-serif;font-weight:800;font-size:1rem;}
        .faculty-spotlight__dept{margin-top:6px;color:rgba(255,255,255,0.65);font-family:'Inter',sans-serif;font-weight:600;font-size:0.92rem;}
        .faculty-spotlight__bio{margin:12px 0 0;color:rgba(255,255,255,0.72);font-family:'Inter',sans-serif;font-size:0.92rem;line-height:1.6;}
        .faculty-spotlight__social{margin-top:14px;}

        /* ---------------- PREMIUM GRID (core + leads) ---------------- */
        .premium-grid{margin-top:24px;display:grid;gap:20px;grid-template-columns:repeat(3, minmax(0, 1fr));}
        .premium-grid--core{grid-template-columns:repeat(4, minmax(0, 1fr));}
        @media (max-width:1100px){.premium-grid--core{grid-template-columns:repeat(2, minmax(0, 1fr));}}
        @media (max-width:980px){.premium-grid{grid-template-columns:repeat(2, minmax(0, 1fr));}}
        @media (max-width:600px){.premium-grid,.premium-grid--core{grid-template-columns:1fr;}}

        .premium-card{
          position:relative;border-radius:22px;border:1px solid rgba(56,189,248,0.16);
          background:rgba(255,255,255,0.025);overflow:hidden;
          box-shadow:0 0 26px rgba(56,189,248,0.08);
          transition:transform .35s cubic-bezier(.2,.9,.2,1), box-shadow .35s ease, border-color .35s ease, opacity .6s ease;
          opacity:0; transform:translateY(34px) scale(0.96);
        }
        .premium-card--in{opacity:1;transform:translateY(0) scale(1);}
        .premium-card:hover{box-shadow:0 0 44px rgba(56,189,248,0.28);border-color:rgba(56,189,248,0.5);}
        .premium-card__shine{
          position:absolute;inset:0;pointer-events:none;opacity:0;
          background:radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(56,189,248,0.30), transparent 60%);
          transition:opacity .3s ease;
        }
        .premium-card:hover .premium-card__shine{opacity:1;}
        .premium-card__imgWrap{width:100%;aspect-ratio:4/3;overflow:hidden;background:rgba(56,189,248,0.06);}
        .premium-card__img{transition:transform .5s ease;}
        .premium-card:hover .premium-card__img{transform:scale(1.06);}
        .premium-card__body{padding:18px 18px 20px;}
        .premium-card__name{font-family:'Orbitron',sans-serif;font-weight:900;color:#fff;font-size:1.05rem;letter-spacing:0.04em;}
        .premium-card__role{margin-top:6px;color:rgba(56,189,248,0.95);font-family:'Inter',sans-serif;font-weight:700;font-size:0.9rem;}
        .premium-card__domain{margin-top:4px;color:rgba(255,255,255,0.6);font-family:'Inter',sans-serif;font-weight:600;font-size:0.82rem;text-transform:uppercase;letter-spacing:0.06em;}
        .premium-card__bio{margin:10px 0 0;color:rgba(255,255,255,0.65);font-family:'Inter',sans-serif;font-size:0.85rem;line-height:1.55;}
        .premium-card__social{margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;}

        .premium-card--in:nth-child(odd),
        .premium-card--in:nth-child(even){animation:cardBurst .6s cubic-bezier(.2,.9,.2,1) both;}
        @keyframes cardBurst{0%{filter:drop-shadow(0 0 0 rgba(56,189,248,0));}60%{filter:drop-shadow(0 0 18px rgba(56,189,248,0.35));}100%{filter:drop-shadow(0 0 0 rgba(56,189,248,0));}}

        /* ---------------- SOCIAL ICONS ---------------- */
        .social-icon{width:30px;height:30px;border-radius:999px;border:1px solid rgba(56,189,248,0.25);background:rgba(56,189,248,0.06);box-shadow:0 0 18px rgba(56,189,248,0.1);color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;transition:transform .2s ease, box-shadow .2s ease, border-color .2s ease, background .2s ease;}
        .social-icon:hover{transform:translateY(-3px) scale(1.07);box-shadow:0 0 26px rgba(56,189,248,0.32);border-color:rgba(56,189,248,0.6);background:rgba(56,189,248,0.12);}
        .social-icon--disabled{opacity:0.45;}
      `}</style>

      <TeamHero />

      <div style={{ padding: '18px 0 6px' }}>
        <div className="container-1300">
          <SectionTitle eyebrow="DEPARTMENT LEADERSHIP" title="FACULTY" accentWord="MENTORS" />
        </div>
      </div>

      <FacultySpotlight data={hodCoordinator} />
      <FacultySpotlight data={facultyCoordinator} />

      <div style={{ padding: '36px 0 10px' }}>
        <div className="container-1300">
          <SectionTitle eyebrow="CORE COMMITTEE" title="CORE" accentWord="COMMITTEE" />
          <PremiumGrid people={coreTeam} variant="core" />
        </div>
      </div>

      <div style={{ padding: '54px 0 10px' }}>
        <div className="container-1300">
          <SectionTitle eyebrow="TEAM HEADS" title="TEAM" accentWord="HEADS" />
          <PremiumGrid people={leadsTeam} variant="leads" />
        </div>
      </div>

      <div style={{ height: 64 }} />
    </main>
  );
}
