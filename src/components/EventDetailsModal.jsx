import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Images,
  Sparkles,
  Layers,
  Maximize2,
  Users,
  Trophy,
  Ticket,
  Award,
  ExternalLink,
  Gamepad2,
} from 'lucide-react';

function ModalImage({ src, alt, style, onClick }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0b1525, #0d2133)',
          color: 'rgba(56,189,248,0.55)',
          fontSize: '0.75rem',
          gap: '8px',
          ...style,
        }}
      >
        <Images size={28} />
        <span>Image unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={encodeURI(src)}
      alt={alt}
      style={style}
      onClick={onClick}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
}

export default function EventDetailsModal({
  event,
  eventIndex,
  totalEvents,
  isOpen,
  onClose,
  onPrevEvent,
  onNextEvent,
}) {
  const gallery = event?.gallery?.length ? event.gallery : event?.image ? [event.image] : [];
  const [photoIndex, setPhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Reset photo index when switching events or opening modal
  useEffect(() => {
    setPhotoIndex(0);
    setLightboxOpen(false);
  }, [event?.id, isOpen]);

  const nextPhoto = useCallback(() => {
    if (gallery.length <= 1) return;
    setPhotoIndex((prev) => (prev + 1) % gallery.length);
  }, [gallery.length]);

  const prevPhoto = useCallback(() => {
    if (gallery.length <= 1) return;
    setPhotoIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  }, [gallery.length]);

  // Lock body scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight') {
        nextPhoto();
      } else if (e.key === 'ArrowLeft') {
        prevPhoto();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, lightboxOpen, onClose, nextPhoto, prevPhoto]);

  const activePhoto = gallery[photoIndex] || event?.image;

  return (
    <>
      <AnimatePresence>
        {isOpen && event && (
          <motion.div
            key="event-details-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1200,
              background: 'rgba(2, 6, 18, 0.86)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="event-modal-shell"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '1160px',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '20px',
                overflow: 'hidden',
                background: 'linear-gradient(160deg, rgba(9, 17, 36, 0.98) 0%, rgba(3, 7, 18, 0.99) 100%)',
                border: '1px solid rgba(56, 189, 248, 0.26)',
                boxShadow: '0 28px 90px rgba(0, 0, 0, 0.8), 0 0 50px rgba(56, 189, 248, 0.14)',
              }}
            >
              {/* Ambient glow */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-80px',
                  right: '-80px',
                  width: '320px',
                  height: '320px',
                  background: 'radial-gradient(circle, rgba(56,189,248,0.16), transparent 70%)',
                  filter: 'blur(50px)',
                  pointerEvents: 'none',
                }}
              />

              {/* ── Sticky Header ───────────────────────────────────────── */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  padding: '18px 24px',
                  borderBottom: '1px solid rgba(56, 189, 248, 0.14)',
                  background: 'rgba(3, 7, 18, 0.72)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      background: 'rgba(56,189,248,0.14)',
                      border: '1px solid rgba(56,189,248,0.4)',
                      color: '#38bdf8',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {event.tag}
                  </span>
                  <span
                    style={{
                      color: 'rgba(255,255,255,0.45)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    Event {eventIndex + 1} of {totalEvents}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      color: '#7dd3fc',
                      fontSize: '0.75rem',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    <Images size={13} />
                    {gallery.length} {gallery.length === 1 ? 'Photo' : 'Photos'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close event details"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                    color: '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(56,189,248,0.18)';
                    e.currentTarget.style.borderColor = '#38bdf8';
                    e.currentTarget.style.boxShadow = '0 0 16px rgba(56,189,248,0.35)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    e.currentTarget.style.borderColor = 'rgba(56,189,248,0.25)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* ── Scrollable Body ─────────────────────────────────────── */}
              <div
                className="event-modal-scroll"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  overflowY: 'auto',
                  padding: '28px 24px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '32px',
                }}
              >
                {/* Top Hero Split: Featured Photo Stage + Detailed Info */}
                <div className="event-modal-grid">
                  {/* LEFT: Featured Photo Stage & Thumbnail Strip */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div
                      style={{
                        position: 'relative',
                        height: '380px',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        background: '#020612',
                        border: '1px solid rgba(56, 189, 248, 0.22)',
                        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      {/* Soft blurred backdrop so mixed portrait/landscape photos look seamless */}
                      {activePhoto && (
                        <img
                          src={encodeURI(activePhoto)}
                          alt=""
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            filter: 'blur(24px) brightness(0.32)',
                            transform: 'scale(1.12)',
                            pointerEvents: 'none',
                          }}
                        />
                      )}

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activePhoto}
                          initial={{ opacity: 0, scale: 1.02 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{
                            position: 'relative',
                            zIndex: 1,
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '8px',
                          }}
                        >
                          <ModalImage
                            src={activePhoto}
                            alt={`${event.title} photo ${photoIndex + 1}`}
                            onClick={() => setLightboxOpen(true)}
                            style={{
                              maxWidth: '100%',
                              maxHeight: '100%',
                              width: 'auto',
                              height: 'auto',
                              objectFit: 'contain',
                              borderRadius: '10px',
                              cursor: 'zoom-in',
                            }}
                          />
                        </motion.div>
                      </AnimatePresence>

                      {/* Photo counter badge */}
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          zIndex: 3,
                          padding: '5px 11px',
                          borderRadius: '999px',
                          background: 'rgba(3, 7, 18, 0.78)',
                          border: '1px solid rgba(56, 189, 248, 0.28)',
                          backdropFilter: 'blur(8px)',
                          color: '#e0f2fe',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        Photo {photoIndex + 1} / {gallery.length}
                      </div>

                      {/* Expand to full-screen lightbox */}
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label="Open full-screen photo view"
                        title="View full size"
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          zIndex: 3,
                          width: '34px',
                          height: '34px',
                          borderRadius: '10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'rgba(3, 7, 18, 0.78)',
                          border: '1px solid rgba(56, 189, 248, 0.28)',
                          backdropFilter: 'blur(8px)',
                          color: '#38bdf8',
                          cursor: 'pointer',
                        }}
                      >
                        <Maximize2 size={15} />
                      </button>

                      {/* Prev / Next Photo Arrows */}
                      {gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={prevPhoto}
                            aria-label="Previous photo"
                            style={{
                              position: 'absolute',
                              left: '12px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              zIndex: 3,
                              width: '38px',
                              height: '38px',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: 'rgba(3, 7, 18, 0.75)',
                              border: '1px solid rgba(56, 189, 248, 0.3)',
                              backdropFilter: 'blur(8px)',
                              color: '#38bdf8',
                              cursor: 'pointer',
                            }}
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={nextPhoto}
                            aria-label="Next photo"
                            style={{
                              position: 'absolute',
                              right: '12px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              zIndex: 3,
                              width: '38px',
                              height: '38px',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: 'rgba(3, 7, 18, 0.75)',
                              border: '1px solid rgba(56, 189, 248, 0.3)',
                              backdropFilter: 'blur(8px)',
                              color: '#38bdf8',
                              cursor: 'pointer',
                            }}
                          >
                            <ChevronRight size={18} />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Horizontal Thumbnail Strip */}
                    {gallery.length > 1 && (
                      <div
                        style={{
                          display: 'flex',
                          gap: '8px',
                          overflowX: 'auto',
                          paddingBottom: '4px',
                        }}
                      >
                        {gallery.map((imgSrc, idx) => {
                          const isSelected = idx === photoIndex;
                          return (
                            <button
                              key={`${imgSrc}-${idx}`}
                              type="button"
                              onClick={() => setPhotoIndex(idx)}
                              aria-label={`Select photo ${idx + 1}`}
                              style={{
                                flexShrink: 0,
                                width: '68px',
                                height: '50px',
                                borderRadius: '8px',
                                overflow: 'hidden',
                                padding: 0,
                                cursor: 'pointer',
                                border: isSelected
                                  ? '2px solid #38bdf8'
                                  : '1px solid rgba(255,255,255,0.14)',
                                boxShadow: isSelected
                                  ? '0 0 12px rgba(56,189,248,0.45)'
                                  : 'none',
                                opacity: isSelected ? 1 : 0.65,
                                transition: 'all 0.2s ease',
                                background: '#040916',
                              }}
                            >
                              <ModalImage
                                src={imgSrc}
                                alt={`${event.title} thumbnail ${idx + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* RIGHT: Event Information & Highlights */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <h2
                        id="event-modal-title"
                        style={{
                          fontFamily: 'Orbitron, sans-serif',
                          fontSize: 'clamp(1.45rem, 2.5vw, 2.05rem)',
                          fontWeight: 900,
                          color: '#fff',
                          lineHeight: 1.2,
                          marginBottom: '8px',
                          textShadow: '0 0 24px rgba(56,189,248,0.22)',
                        }}
                      >
                        {event.title}
                      </h2>
                      {event.subtitle && (
                        <p
                          style={{
                            color: '#7dd3fc',
                            fontSize: '0.88rem',
                            fontWeight: 500,
                            fontFamily: 'Inter, sans-serif',
                          }}
                        >
                          {event.subtitle}
                        </p>
                      )}
                    </div>

                    {/* Metadata Grid */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                        gap: '10px',
                      }}
                    >
                      <div className="event-meta-chip">
                        <Calendar size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                        <div>
                          <div className="event-meta-label">Year / Date</div>
                          <div className="event-meta-value">{event.date}</div>
                        </div>
                      </div>

                      <div className="event-meta-chip">
                        <MapPin size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                        <div>
                          <div className="event-meta-label">Venue</div>
                          <div className="event-meta-value">{event.location}</div>
                        </div>
                      </div>

                      <div className="event-meta-chip">
                        <Layers size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                        <div>
                          <div className="event-meta-label">Format</div>
                          <div className="event-meta-value">{event.format || event.tag}</div>
                        </div>
                      </div>

                      <div className="event-meta-chip">
                        <Users size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                        <div>
                          <div className="event-meta-label">Organized By</div>
                          <div className="event-meta-value">{event.organizer || 'ACM RSCOE'}</div>
                        </div>
                      </div>

                      {event.prizePool && (
                        <div className="event-meta-chip">
                          <Trophy size={15} color="#fbbf24" style={{ flexShrink: 0 }} />
                          <div>
                            <div className="event-meta-label">Prize Pool</div>
                            <div className="event-meta-value" style={{ color: '#fde68a' }}>
                              {event.prizePool}
                            </div>
                          </div>
                        </div>
                      )}

                      {event.registrationFee && (
                        <div className="event-meta-chip">
                          <Ticket size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                          <div>
                            <div className="event-meta-label">Registration Fee</div>
                            <div className="event-meta-value">{event.registrationFee}</div>
                          </div>
                        </div>
                      )}

                      {event.rewards && (
                        <div className="event-meta-chip" style={{ gridColumn: '1 / -1' }}>
                          <Award size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                          <div>
                            <div className="event-meta-label">Rewards</div>
                            <div className="event-meta-value">{event.rewards}</div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div
                      style={{
                        height: '1px',
                        background: 'linear-gradient(to right, rgba(56,189,248,0.35), transparent)',
                      }}
                    />

                    {/* Full Description */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <h3
                        style={{
                          fontFamily: 'Orbitron, sans-serif',
                          fontSize: '0.72rem',
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: '#38bdf8',
                        }}
                      >
                        About the Event
                      </h3>
                      <p
                        style={{
                          color: 'rgba(255,255,255,0.78)',
                          fontSize: '0.9rem',
                          lineHeight: 1.75,
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        {event.description}
                      </p>
                      {event.detailedSummary && (
                        <p
                          style={{
                            color: 'rgba(255,255,255,0.62)',
                            fontSize: '0.86rem',
                            lineHeight: 1.75,
                            fontFamily: 'Inter, sans-serif',
                          }}
                        >
                          {event.detailedSummary}
                        </p>
                      )}
                    </div>

                    {/* Key Highlights */}
                    {event.highlights?.length > 0 && (
                      <div
                        style={{
                          background: 'rgba(56, 189, 248, 0.04)',
                          border: '1px solid rgba(56, 189, 248, 0.14)',
                          borderRadius: '14px',
                          padding: '16px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '12px',
                            color: '#38bdf8',
                            fontFamily: 'Orbitron, sans-serif',
                            fontSize: '0.7rem',
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                          }}
                        >
                          <Sparkles size={14} />
                          <span>Key Highlights</span>
                        </div>
                        <ul
                          style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '9px',
                          }}
                        >
                          {event.highlights.map((item) => (
                            <li
                              key={item}
                              style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '10px',
                                color: 'rgba(255,255,255,0.75)',
                                fontSize: '0.84rem',
                                lineHeight: 1.55,
                                fontFamily: 'Inter, sans-serif',
                              }}
                            >
                              <span
                                style={{
                                  width: '6px',
                                  height: '6px',
                                  borderRadius: '50%',
                                  background: '#38bdf8',
                                  boxShadow: '0 0 8px #38bdf8',
                                  marginTop: '7px',
                                  flexShrink: 0,
                                }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Topic / Focus Tags */}
                    {event.topics?.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {event.topics.map((topic) => (
                          <span
                            key={topic}
                            style={{
                              padding: '4px 11px',
                              borderRadius: '999px',
                              background: 'rgba(56, 189, 248, 0.09)',
                              border: '1px solid rgba(56, 189, 248, 0.24)',
                              color: '#7dd3fc',
                              fontSize: '0.7rem',
                              fontWeight: 500,
                              fontFamily: 'Inter, sans-serif',
                            }}
                          >
                            #{topic}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Tagline + External Website Button */}
                    {(event.tagline || (event.link && event.link !== '#')) && (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          flexWrap: 'wrap',
                          paddingTop: '4px',
                        }}
                      >
                        {event.tagline && (
                          <span
                            style={{
                              fontFamily: 'Orbitron, sans-serif',
                              fontSize: '0.75rem',
                              letterSpacing: '0.1em',
                              color: '#bae6fd',
                            }}
                          >
                            ✨ {event.tagline}
                          </span>
                        )}
                        {event.link && event.link !== '#' && (
                          <a
                            href={event.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="membership-btn-premium"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              fontSize: '0.68rem',
                              textDecoration: 'none',
                              padding: '10px 20px',
                            }}
                          >
                            <span>Visit Event Site</span>
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* ── Event Rounds (if provided) ───────────────────────── */}
                {event.rounds?.length > 0 && (
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '16px',
                      }}
                    >
                      <Gamepad2 size={18} color="#38bdf8" />
                      <h3
                        style={{
                          fontFamily: 'Orbitron, sans-serif',
                          fontSize: '1rem',
                          fontWeight: 800,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: '#fff',
                        }}
                      >
                        ARENA <span style={{ color: '#38bdf8' }}>ROUNDS</span>
                      </h3>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '14px',
                      }}
                    >
                      {event.rounds.map((round) => (
                        <div
                          key={round.name}
                          style={{
                            padding: '16px 18px',
                            borderRadius: '14px',
                            background: 'rgba(56, 189, 248, 0.04)',
                            border: '1px solid rgba(56, 189, 248, 0.18)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                          }}
                        >
                          <span
                            style={{
                              alignSelf: 'flex-start',
                              padding: '3px 10px',
                              borderRadius: '999px',
                              background: 'rgba(56, 189, 248, 0.14)',
                              border: '1px solid rgba(56, 189, 248, 0.3)',
                              color: '#38bdf8',
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              fontFamily: 'Inter, sans-serif',
                            }}
                          >
                            {round.mode}
                          </span>
                          <h4
                            style={{
                              fontFamily: 'Orbitron, sans-serif',
                              fontSize: '0.88rem',
                              fontWeight: 700,
                              color: '#fff',
                              lineHeight: 1.35,
                            }}
                          >
                            {round.name}
                          </h4>
                          <p
                            style={{
                              color: 'rgba(255,255,255,0.68)',
                              fontSize: '0.82rem',
                              lineHeight: 1.6,
                              fontFamily: 'Inter, sans-serif',
                            }}
                          >
                            {round.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── Complete Event Photo Gallery Grid ────────────────── */}
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      marginBottom: '16px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Images size={18} color="#38bdf8" />
                      <h3
                        style={{
                          fontFamily: 'Orbitron, sans-serif',
                          fontSize: '1rem',
                          fontWeight: 800,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: '#fff',
                        }}
                      >
                        EVENT <span style={{ color: '#38bdf8' }}>GALLERY</span>
                      </h3>
                    </div>
                    <span
                      style={{
                        color: 'rgba(255,255,255,0.48)',
                        fontSize: '0.75rem',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      Click any photo to view full screen ({gallery.length} photos)
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
                      gap: '12px',
                    }}
                  >
                    {gallery.map((imgSrc, idx) => {
                      const isCurrent = idx === photoIndex;
                      return (
                        <button
                          key={`${imgSrc}-grid-${idx}`}
                          type="button"
                          onClick={() => {
                            setPhotoIndex(idx);
                            setLightboxOpen(true);
                          }}
                          className="event-gallery-tile"
                          aria-label={`View ${event.title} photo ${idx + 1} in full screen`}
                          style={{
                            position: 'relative',
                            height: '138px',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            padding: 0,
                            cursor: 'pointer',
                            background: '#040a18',
                            border: isCurrent
                              ? '2px solid #38bdf8'
                              : '1px solid rgba(56, 189, 248, 0.16)',
                            boxShadow: isCurrent
                              ? '0 0 18px rgba(56, 189, 248, 0.35)'
                              : 'none',
                          }}
                        >
                          <ModalImage
                            src={imgSrc}
                            alt={`${event.title} gallery photo ${idx + 1}`}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              transition: 'transform 0.35s ease',
                            }}
                          />
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              background:
                                'linear-gradient(to top, rgba(3,7,18,0.65) 0%, transparent 45%)',
                              pointerEvents: 'none',
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              bottom: '8px',
                              left: '10px',
                              fontFamily: 'Orbitron, sans-serif',
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              color: isCurrent ? '#38bdf8' : 'rgba(255,255,255,0.8)',
                            }}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            style={{
                              position: 'absolute',
                              bottom: '8px',
                              right: '8px',
                              width: '24px',
                              height: '24px',
                              borderRadius: '6px',
                              background: 'rgba(3,7,18,0.68)',
                              border: '1px solid rgba(56,189,248,0.28)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#38bdf8',
                            }}
                          >
                            <Maximize2 size={11} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* ── Footer Event Switcher ───────────────────────────────── */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '14px 24px',
                  borderTop: '1px solid rgba(56, 189, 248, 0.14)',
                  background: 'rgba(3, 7, 18, 0.82)',
                }}
              >
                <button
                  type="button"
                  onClick={onPrevEvent}
                  className="event-nav-footer-btn"
                >
                  <ChevronLeft size={16} />
                  <span>Previous Event</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    fontFamily: 'Orbitron, sans-serif',
                    cursor: 'pointer',
                  }}
                >
                  Back to Events
                </button>

                <button
                  type="button"
                  onClick={onNextEvent}
                  className="event-nav-footer-btn"
                >
                  <span>Next Event</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Full-Screen Photo Lightbox ──────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && lightboxOpen && activePhoto && (
          <motion.div
            key="event-photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${event?.title} full screen photo`}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1300,
              background: 'rgba(2, 5, 14, 0.95)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen photo"
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(56,189,248,0.35)',
                color: '#fff',
                cursor: 'pointer',
                zIndex: 2,
              }}
            >
              <X size={20} />
            </button>

            <div
              style={{
                position: 'absolute',
                top: '24px',
                left: '24px',
                padding: '6px 14px',
                borderRadius: '999px',
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                color: '#e0f2fe',
                fontSize: '0.78rem',
                fontFamily: 'Inter, sans-serif',
                zIndex: 2,
              }}
            >
              {event?.title} • {photoIndex + 1} / {gallery.length}
            </div>

            {gallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevPhoto();
                }}
                aria-label="Previous photo"
                style={{
                  position: 'absolute',
                  left: '20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(56,189,248,0.35)',
                  color: '#38bdf8',
                  cursor: 'pointer',
                  zIndex: 2,
                }}
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '92vw',
                maxHeight: '84vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ModalImage
                src={activePhoto}
                alt={`${event?.title} full screen photo ${photoIndex + 1}`}
                style={{
                  maxWidth: '92vw',
                  maxHeight: '84vh',
                  borderRadius: '14px',
                  objectFit: 'contain',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  boxShadow: '0 24px 80px rgba(0, 0, 0, 0.85)',
                }}
              />
            </div>

            {gallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                aria-label="Next photo"
                style={{
                  position: 'absolute',
                  right: '20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(56,189,248,0.35)',
                  color: '#38bdf8',
                  cursor: 'pointer',
                  zIndex: 2,
                }}
              >
                <ChevronRight size={22} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .event-modal-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
          gap: 28px;
          align-items: start;
        }
        .event-meta-chip {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(56, 189, 248, 0.14);
        }
        .event-meta-label {
          font-size: 0.58rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.42);
          font-family: Inter, sans-serif;
          margin-bottom: 2px;
        }
        .event-meta-value {
          font-size: 0.78rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          font-family: Inter, sans-serif;
          line-height: 1.3;
        }
        .event-gallery-tile {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .event-gallery-tile:hover {
          transform: translateY(-2px);
          border-color: rgba(56, 189, 248, 0.65) !important;
          box-shadow: 0 8px 24px rgba(56, 189, 248, 0.25) !important;
        }
        .event-gallery-tile:hover img {
          transform: scale(1.06);
        }
        .event-nav-footer-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 999px;
          background: rgba(56, 189, 248, 0.1);
          border: 1px solid rgba(56, 189, 248, 0.3);
          color: #7dd3fc;
          font-family: Inter, sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .event-nav-footer-btn:hover {
          background: rgba(56, 189, 248, 0.2);
          border-color: #38bdf8;
          color: #fff;
        }
        @media (max-width: 860px) {
          .event-modal-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
