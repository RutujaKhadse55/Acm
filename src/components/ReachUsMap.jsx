import { useState } from 'react';
import { MapPin, Mail, Navigation, Building2, Map, Satellite, ExternalLink } from 'lucide-react';

const MAP_QUERY = encodeURIComponent("JSPM's Rajarshi Shahu College of Engineering, Tathawade, Pune, Maharashtra 411033");

export default function ReachUsMap() {
  const [mapType, setMapType] = useState('m'); // 'm' = Standard Map, 'k' = Satellite View

  const mapSrc = `https://maps.google.com/maps?q=${MAP_QUERY}&t=${mapType}&z=16&ie=UTF8&iwloc=&output=embed`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;
  const openMapHref = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

  return (
    <section
      id="reach-us"
      aria-label="Reach Us and JSPM RSCOE Tathawade Map"
      style={{
        position: 'relative',
        padding: '96px 0 110px',
        overflow: 'hidden',
        borderTop: '1px solid rgba(56,189,248,0.1)',
      }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '680px',
          height: '320px',
          background: 'radial-gradient(ellipse, rgba(56,189,248,0.12), transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
        }}
      />

      <div className="reach-container" style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ width: '24px', height: '1px', background: '#38bdf8' }} />
            <p style={{ color: '#38bdf8', fontSize: '0.7rem', letterSpacing: '0.32em', textTransform: 'uppercase', fontWeight: 700, margin: 0, fontFamily: 'Inter, sans-serif' }}>
              Campus Location • Tathawade, Pune
            </p>
            <span style={{ width: '24px', height: '1px', background: '#38bdf8' }} />
          </div>

          <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.9rem, 4vw, 3.1rem)', fontWeight: 900, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff', margin: 0 }}>
            REACH <span style={{ color: '#38bdf8', textShadow: '0 0 22px rgba(56,189,248,0.5)' }}>US</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.56)', maxWidth: '580px', margin: '12px auto 0', fontSize: '0.9rem', lineHeight: 1.7 }}>
            Visit the ACM RSCOE Student Chapter at JSPM’s Rajarshi Shahu College of Engineering, Tathawade, Pune.
          </p>
        </div>

        {/* Grid */}
        <div className="reach-grid">
          {/* Left: Crisp Frosted-White Contact & Address Card */}
          <div
            className="reach-card"
            style={{
              padding: '28px',
              borderRadius: '20px',
              background: 'rgba(255, 255, 255, 0.97)',
              border: '1px solid rgba(56,189,248,0.38)',
              boxShadow: '0 22px 50px -20px rgba(2, 132, 199, 0.35)',
              color: '#0f172a',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <div>
              <div style={{ fontSize: '0.64rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#0284c7', fontWeight: 800, marginBottom: '6px' }}>
                Official Chapter Venue
              </div>
              <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.15rem', fontWeight: 900, color: '#0f172a', margin: 0, lineHeight: 1.35 }}>
                JSPM’s RSCOE, Tathawade
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#e0f2fe', border: '1px solid #7dd3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={17} color="#0284c7" />
                </div>
                <div>
                  <div style={{ color: '#0f172a', fontSize: '0.84rem', fontWeight: 700 }}>Campus Address</div>
                  <p style={{ color: '#475569', fontSize: '0.8rem', lineHeight: 1.6, margin: '2px 0 0' }}>
                    JSPM’s Rajarshi Shahu College of Engineering (RSCOE), Ashok Nagar, Tathawade, Pimpri-Chinchwad, Pune, Maharashtra 411033
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#e0f2fe', border: '1px solid #7dd3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Building2 size={17} color="#0284c7" />
                </div>
                <div>
                  <div style={{ color: '#0f172a', fontSize: '0.84rem', fontWeight: 700 }}>Department</div>
                  <p style={{ color: '#475569', fontSize: '0.8rem', lineHeight: 1.6, margin: '2px 0 0' }}>
                    Department of Computer Engineering • ACM Student Chapter
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#e0f2fe', border: '1px solid #7dd3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={17} color="#0284c7" />
                </div>
                <div>
                  <div style={{ color: '#0f172a', fontSize: '0.84rem', fontWeight: 700 }}>Email</div>
                  <a
                    href="mailto:acm@rscoe.edu.in"
                    style={{ color: '#0284c7', fontSize: '0.82rem', textDecoration: 'none', fontWeight: 700 }}
                  >
                    acm@rscoe.edu.in
                  </a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '8px' }}>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="membership-btn-premium"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.68rem', textDecoration: 'none', padding: '11px 18px' }}
              >
                <Navigation size={14} />
                <span>Get Directions</span>
              </a>

              <a
                href={openMapHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '11px 16px',
                  borderRadius: '8px',
                  background: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: '#0f172a',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <span>Open Google Maps</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Right: Interactive Map with Map Type Selector */}
          <div
            className="glass-card"
            style={{
              overflow: 'hidden',
              background: 'rgba(10, 15, 29, 0.78)',
              border: '1px solid rgba(56,189,248,0.24)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Map toolbar */}
            <div
              style={{
                padding: '12px 16px',
                borderBottom: '1px solid rgba(56,189,248,0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#bae6fd', fontSize: '0.76rem', fontWeight: 600 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 8px #38bdf8' }} />
                <span>JSPM RSCOE • Tathawade Campus Map</span>
              </div>

              <div style={{ display: 'inline-flex', gap: '6px' }} role="group" aria-label="Map view type">
                <button
                  type="button"
                  onClick={() => setMapType('m')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: mapType === 'm' ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.12)',
                    background: mapType === 'm' ? 'rgba(56,189,248,0.2)' : 'rgba(255,255,255,0.03)',
                    color: mapType === 'm' ? '#fff' : 'rgba(255,255,255,0.65)',
                  }}
                >
                  <Map size={13} />
                  <span>Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMapType('k')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: mapType === 'k' ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.12)',
                    background: mapType === 'k' ? 'rgba(56,189,248,0.2)' : 'rgba(255,255,255,0.03)',
                    color: mapType === 'k' ? '#fff' : 'rgba(255,255,255,0.65)',
                  }}
                >
                  <Satellite size={13} />
                  <span>Satellite</span>
                </button>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="reach-mapWrap" style={{ position: 'relative', width: '100%', minHeight: '360px', flex: 1 }}>
              <iframe
                title="JSPM RSCOE Tathawade Campus Map"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="reach-iframe"
                style={{
                  width: '100%',
                  height: '100%',
                  minHeight: '360px',
                  border: 0,
                  display: 'block',
                  filter: mapType === 'm' ? 'contrast(1.04) saturate(0.92)' : 'none',
                }}
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .reach-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.35fr);
          gap: 24px;
          align-items: stretch;
        }
        .reach-grid > * {
          min-width: 0;
        }
        @media (max-width: 900px) {
          .reach-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .reach-container {
            padding: 0 14px !important;
          }
          .reach-card {
            padding: 20px 16px !important;
          }
          .reach-mapWrap,
          .reach-iframe {
            min-height: 270px !important;
          }
        }
      `}</style>
    </section>
  );
}
