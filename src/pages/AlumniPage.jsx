import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Building2, Sparkles, ArrowRight } from 'lucide-react';
import { ALUMNI_DATA } from '../data/alumniData';

export default function AlumniPage() {
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Placed', 'Senior Roles', 'Hackathon Finalists'];
  const filtered = ALUMNI_DATA.filter((a) => {
    if (filter === 'All') return true;
    if (filter === 'Placed') return a.badge === 'Placed';
    if (filter === 'Senior Roles') return a.badge === 'Senior SE' || a.badge === 'SDE';
    return a.badge.toLowerCase().includes('finalist');
  });

  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '88px',
        background: 'linear-gradient(180deg, #030712 0%, #071226 50%, #030712 100%)',
        position: 'relative',
        overflowX: 'hidden',
      }}
      aria-label="ACM RSCOE Alumni Page"
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '44px 24px 96px' }}>
        {/* Header with Crisp White Highlight Pill */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '999px',
              background: '#ffffff',
              color: '#030712',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '16px',
              boxShadow: '0 8px 24px rgba(56,189,248,0.22)',
            }}
          >
            <Award size={14} color="#0284c7" />
            <span>Our Legacy • ACM RSCOE Alumni</span>
          </span>

          <h1
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 'clamp(2rem, 4.8vw, 3.5rem)',
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#fff',
              margin: '0 0 14px',
            }}
          >
            WHERE OUR ALUMNI <span style={{ color: '#38bdf8', textShadow: '0 0 24px rgba(56,189,248,0.5)' }}>ARE TODAY</span>
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.68)', maxWidth: '620px', margin: '0 auto 28px', fontSize: '0.94rem', lineHeight: 1.7 }}>
            Once an ACMian, Always an ACMian — meet the former ACM RSCOE leaders and builders excelling at global tech companies and national innovation stages.
          </p>

          {/* Filter pills */}
          <div style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: active ? '1px solid #ffffff' : '1px solid rgba(255,255,255,0.2)',
                    background: active ? '#ffffff' : 'rgba(255,255,255,0.05)',
                    color: active ? '#030712' : 'rgba(255,255,255,0.78)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Frosted-White Editorial Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '20px', marginBottom: '56px' }}>
          {filtered.map((alumnus, idx) => (
            <motion.article
              key={alumnus.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              style={{
                borderRadius: '20px',
                padding: '24px',
                background: 'rgba(255, 255, 255, 0.96)',
                color: '#0f172a',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                boxShadow: '0 20px 45px -20px rgba(2, 132, 199, 0.35)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: '999px',
                    background: '#e0f2fe',
                    border: '1px solid #7dd3fc',
                    color: '#0369a1',
                    fontSize: '0.64rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  {alumnus.badge}
                </span>
                {alumnus.previousRole && (
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: '#f1f5f9',
                      border: '1px solid #cbd5e1',
                      color: '#334155',
                      fontSize: '0.66rem',
                      fontWeight: 700,
                    }}
                  >
                    ✨ {alumnus.previousRole}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '2.5px solid #0ea5e9',
                    flexShrink: 0,
                    background: '#e2e8f0',
                  }}
                >
                  <img
                    src={encodeURI(alumnus.image)}
                    alt={alumnus.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%' }}
                  />
                </div>
                <div>
                  <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.02rem', fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1.3 }}>
                    {alumnus.name}
                  </h2>
                  {alumnus.company && (
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#0284c7', fontSize: '0.82rem', fontWeight: 700, marginTop: '4px' }}>
                      <Building2 size={14} />
                      <span>{alumnus.company}</span>
                    </div>
                  )}
                </div>
              </div>

              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  marginTop: 'auto',
                }}
              >
                <div style={{ fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>
                  Career &amp; Milestone
                </div>
                <p style={{ margin: 0, color: '#1e293b', fontSize: '0.84rem', fontWeight: 600, lineHeight: 1.5 }}>
                  {alumnus.achievement}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Alumni Mentorship Banner */}
        <div
          style={{
            borderRadius: '20px',
            padding: '28px 32px',
            background: 'linear-gradient(135deg, rgba(56,189,248,0.16), rgba(3,7,18,0.92))',
            border: '1px solid rgba(56,189,248,0.35)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#7dd3fc', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '6px' }}>
              <Sparkles size={14} />
              <span>Senior–Alumni Mentorship Loop</span>
            </div>
            <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.2rem', fontWeight: 800, color: '#fff', margin: '0 0 8px' }}>
              Want to Connect &amp; Grow with ACM RSCOE?
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.86rem', lineHeight: 1.65, margin: 0 }}>
              Our alumni return every year for Meet &amp; Greet evenings, resume reviews, and technical mentorship sessions for current students.
            </p>
          </div>
          <Link
            to="/apply"
            className="membership-btn-premium"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.7rem', textDecoration: 'none' }}
          >
            <span>Join ACM Chapter</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
