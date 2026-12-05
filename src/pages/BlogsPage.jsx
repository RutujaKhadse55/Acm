import TechBlogsSection from '../components/TechBlogsSection';

export default function BlogsPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '80px',
        background: 'linear-gradient(180deg, #030712 0%, #060d1f 100%)',
        position: 'relative',
        overflowX: 'hidden',
      }}
      aria-label="ACM Technical Blogs Page"
    >
      <div className="blogs-page-wrap" style={{ maxWidth: '1240px', margin: '0 auto', padding: '48px 24px 90px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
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
            Written by ACM RSCOE Student Members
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
            ACM TECH <span style={{ color: '#38bdf8', textShadow: '0 0 24px rgba(56,189,248,0.5)' }}>BLOGS</span>
          </h1>
          <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
            <div style={{ height: '1px', width: '64px', background: 'linear-gradient(to right, transparent, #38bdf8)', opacity: 0.5 }} />
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 8px #38bdf8' }} />
            <div style={{ height: '1px', width: '64px', background: 'linear-gradient(to left, transparent, #38bdf8)', opacity: 0.5 }} />
          </div>
        </div>

        <TechBlogsSection />
      </div>
    </main>
  );
}
