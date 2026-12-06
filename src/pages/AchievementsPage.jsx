import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import EditorialWinnersSection from '../components/EditorialWinnersSection';

/* ─────────────────────────────────────────────
   FLOATING PARTICLES CANVAS
───────────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const particles = [];
    const COUNT = 70;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.2 + 0.4,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.55 + 0.15,
        hue: Math.random() * 50 + 200,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 85%, 68%, ${p.alpha})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 85%, 68%, 0.04)`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56,189,248,${0.1 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function AchievementsPage() {
  return (
    <main style={{ background: '#030712', minHeight: '100vh', overflowX: 'clip' }}>
      {/* ══ HERO ══ */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          background: '#030712',
        }}
      >
        <ParticleCanvas />

        {/* Gradient mesh */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            background: `
              radial-gradient(ellipse 80% 60% at 20% 30%, rgba(56,189,248,0.11) 0%, transparent 60%),
              radial-gradient(ellipse 60% 50% at 80% 70%, rgba(167,139,250,0.09) 0%, transparent 55%),
              radial-gradient(ellipse 40% 40% at 50% 50%, rgba(96,165,250,0.05) 0%, transparent 50%)
            `,
            animation: 'meshPulse 9s ease-in-out infinite alternate',
          }}
        />

        {/* Glowing circles */}
        <div style={{ position: 'absolute', top: '15%', left: '8%', zIndex: 0, width: '280px', height: '280px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 70%)', animation: 'circleFloat 7s ease-in-out infinite', filter: 'blur(18px)' }} />
        <div style={{ position: 'absolute', bottom: '22%', right: '8%', zIndex: 0, width: '240px', height: '240px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(167,139,250,0.09) 0%, transparent 70%)', animation: 'circleFloat 9s ease-in-out infinite reverse', filter: 'blur(18px)' }} />
        <div style={{ position: 'absolute', top: '48%', right: '4%', zIndex: 0, width: '160px', height: '160px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 70%)', animation: 'circleFloat 11s ease-in-out infinite 2s', filter: 'blur(14px)' }} />

        {/* Moving lines */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.14, pointerEvents: 'none' }} aria-hidden="true">
          <line x1="0" y1="28%" x2="100%" y2="28%" stroke="#38bdf8" strokeWidth="0.5" strokeDasharray="6 14" style={{ animation: 'lineDrift 18s linear infinite' }} />
          <line x1="0" y1="58%" x2="100%" y2="58%" stroke="#a78bfa" strokeWidth="0.5" strokeDasharray="4 20" style={{ animation: 'lineDrift 22s linear infinite reverse' }} />
          <line x1="0" y1="78%" x2="100%" y2="78%" stroke="#38bdf8" strokeWidth="0.5" strokeDasharray="8 18" style={{ animation: 'lineDrift 14s linear infinite 3s' }} />
        </svg>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '110px 24px 60px', maxWidth: '920px', width: '100%' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ marginBottom: '24px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 20px',
                borderRadius: '999px',
                background: 'rgba(56,189,248,0.09)',
                border: '1px solid rgba(56,189,248,0.22)',
                color: '#38bdf8',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.68rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8', animation: 'dotPulse 2s ease infinite' }} />
              ACM RSCOE • Team Achievements
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.9rem, 5.5vw, 4rem)', fontWeight: 900, lineHeight: 1.2, letterSpacing: '0.04em', marginBottom: '22px', color: '#fff' }}
          >
            Celebrating{' '}
            <span style={{ background: 'linear-gradient(135deg, #38bdf8, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Innovation.
            </span>
            <br />
            Recognizing{' '}
            <span style={{ background: 'linear-gradient(135deg, #a78bfa, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Excellence.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ color: 'rgba(255,255,255,0.58)', fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.88rem, 1.8vw, 1.05rem)', lineHeight: 1.82, maxWidth: '660px', margin: '0 auto 44px' }}
          >
            Our members are constantly pushing boundaries through hackathons, research, innovation,
            entrepreneurship, and technical competitions across India.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '64px' }}
          >
            <a
              href="#achievements-timeline"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('achievements-timeline')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="ach-hero-btn-primary"
            >
              View Achievements
            </a>
            <Link to="/apply" className="ach-hero-btn-secondary">
              Join ACM
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══ EDITORIAL KINETIC WINNERS ARCHIVE (All Hackathon Winners) ══ */}
      <EditorialWinnersSection />

      {/* ══ STYLES ══ */}
      <style>{`
        @keyframes meshPulse { 0% { opacity:0.8; } 100% { opacity:1; transform:scale(1.02); } }
        @keyframes circleFloat { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-28px); } }
        @keyframes lineDrift { 0% { stroke-dashoffset:0; } 100% { stroke-dashoffset:-100; } }
        @keyframes dotPulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.5; transform:scale(0.8); } }
        @keyframes traceMove { 0% { left:-20%; } 100% { left:110%; } }

        .ach-hero-btn-primary {
          display:inline-flex; align-items:center; gap:8px;
          padding:13px 30px; border-radius:12px;
          background:linear-gradient(135deg,#38bdf8,#60a5fa);
          color:#030712; font-family:'Orbitron',sans-serif;
          font-size:0.7rem; font-weight:700; letter-spacing:0.18em;
          text-transform:uppercase; text-decoration:none;
          transition:all 0.35s ease;
          box-shadow:0 0 28px rgba(56,189,248,0.28), 0 4px 18px rgba(56,189,248,0.18);
          position:relative; overflow:hidden;
        }
        .ach-hero-btn-primary:hover { transform:translateY(-3px) scale(1.03); box-shadow:0 0 50px rgba(56,189,248,0.55),0 8px 28px rgba(56,189,248,0.28); }

        .ach-hero-btn-secondary {
          display:inline-flex; align-items:center; gap:8px;
          padding:13px 30px; border-radius:12px;
          background:transparent; color:#38bdf8;
          font-family:'Orbitron',sans-serif; font-size:0.7rem; font-weight:700;
          letter-spacing:0.18em; text-transform:uppercase; text-decoration:none;
          border:1.5px solid rgba(56,189,248,0.45);
          transition:all 0.35s ease; position:relative; overflow:hidden;
        }
        .ach-hero-btn-secondary:hover {
          transform:translateY(-3px); border-color:#38bdf8; color:#7dd3fc;
          box-shadow:0 0 28px rgba(56,189,248,0.22), inset 0 0 18px rgba(56,189,248,0.04);
        }

        .ach-timeline-card:hover { transform:translateY(-4px) !important; box-shadow:0 16px 40px rgba(0,0,0,0.4); }
        .ach-timeline-card:hover .timeline-card-img { transform: scale(1.08) !important; }

        @media (max-width:640px) {
          .ach-hero-btn-primary, .ach-hero-btn-secondary { width:100%; justify-content:center; }
        }
      `}</style>
    </main>
  );
}
