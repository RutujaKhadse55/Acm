import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import './TeamShowcaseCarousel.css';

const FILTER_GROUPS = [
  { id: 'all', label: 'All Members' },
  { id: 'core', label: 'Core Committee' },
  { id: 'leads', label: 'Team Heads' },
];

function MemberImage({ src, alt }) {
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
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #e0f2fe, #cbd5e1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 900,
          fontSize: '2.2rem',
          color: '#0284c7',
        }}
        aria-label={alt}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={encodeURI(src)}
      alt={alt}
      draggable={false}
      onError={() => setBroken(true)}
    />
  );
}

export default function TeamShowcaseCarousel({ members = [] }) {
  const [group, setGroup] = useState('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const filtered =
    group === 'all' ? members : members.filter((m) => m.group === group);

  const safeIdx = filtered.length > 0 ? activeIdx % filtered.length : 0;
  const activeMember = filtered[safeIdx] || members[0];

  // Auto-advance the stepped team carousel smoothly unless paused, hovered, or viewing profile
  useEffect(() => {
    if (!isPlaying || isHovered || expanded || filtered.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % filtered.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, expanded, filtered.length]);

  const handleGroupChange = (nextGroup) => {
    setGroup(nextGroup);
    setActiveIdx(0);
    setExpanded(false);
  };

  const handlePrev = () => {
    if (filtered.length === 0) return;
    setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
  };

  const handleNext = () => {
    if (filtered.length === 0) return;
    setActiveIdx((i) => (i + 1) % filtered.length);
  };

  // Up to 4 visible cards in stepped cascade (0 = front spotlight, 1..3 = stepped stack behind)
  const visibleStack = [];
  const stackLimit = Math.min(4, filtered.length);
  for (let offset = 0; offset < stackLimit; offset++) {
    const idx = (safeIdx + offset) % filtered.length;
    visibleStack.push({ member: filtered[idx], offset, idx });
  }

  const nameParts = (activeMember?.name || '').split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ');

  return (
    <section
      id="team-showcase"
      className="tsc-root"
      aria-label="Interactive ACM RSCOE team showcase"
    >
      <div className="tsc-inner">
        {/* Category Filters */}
        <div className="tsc-filters" role="tablist" aria-label="Filter team members">
          {FILTER_GROUPS.map((tab) => {
            const count =
              tab.id === 'all'
                ? members.length
                : members.filter((m) => m.group === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={group === tab.id}
                className={`tsc-filter-btn ${group === tab.id ? 'is-active' : ''}`}
                onClick={() => handleGroupChange(tab.id)}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {!expanded ? (
            <motion.div
              key="carousel-view"
              className="tsc-stage"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left Editorial Heading Column */}
              <div className="tsc-left-col">
                <div>
                  <p className="tsc-eyebrow">Chapter Leadership</p>
                  <h2 className="tsc-heading">
                    MEET OUR
                    <span className="tsc-heading-accent">TEAM</span>
                  </h2>
                </div>
                <p className="tsc-blurb">
                  When vision meets execution — explore the core committee and domain heads driving innovation, hackathons, and student leadership at ACM RSCOE.
                </p>
              </div>

              {/* Right Stepped Portrait Cascade */}
              <div
                className="tsc-right-col"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="tsc-cascade-viewport">
                  {visibleStack.map(({ member, offset, idx }) => {
                    const isFront = offset === 0;
                    const translateX = offset * 172 - offset * offset * 14;
                    const scale = 1 - offset * 0.14;
                    const opacity = Math.max(0.45, 1 - offset * 0.18);

                    return (
                      <motion.button
                        key={member.name}
                        type="button"
                        layout
                        aria-label={
                          isFront
                            ? `Open profile for ${member.name}`
                            : `Preview ${member.name}`
                        }
                        className={`tsc-stack-card ${isFront ? 'is-front' : ''}`}
                        onClick={() => {
                          if (isFront) {
                            setExpanded(true);
                          } else {
                            setActiveIdx(idx);
                          }
                        }}
                        initial={false}
                        animate={{
                          x: translateX,
                          y: offset * 8,
                          scale,
                          opacity,
                          zIndex: 10 - offset,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 230,
                          damping: 26,
                        }}
                      >
                        <MemberImage src={member.image} alt={member.name} />
                        {isFront && (
                          <span className="tsc-hover-pill" aria-hidden="true">
                            <ArrowUpRight size={18} />
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Active Member Details, Auto-play Controls & Counter */}
                <div className="tsc-bottom-bar">
                  <div className="tsc-active-meta">
                    <motion.div
                      key={activeMember?.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <h3 className="tsc-active-name">{activeMember?.name}</h3>
                      <p className="tsc-active-role">
                        {activeMember?.role}
                        {activeMember?.domain || activeMember?.department
                          ? ` • ${activeMember.domain || activeMember.department}`
                          : ''}
                      </p>
                    </motion.div>

                    <div className="tsc-nav-pills">
                      <button
                        type="button"
                        className="tsc-pill-btn"
                        onClick={handlePrev}
                        aria-label="Previous team member"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button
                        type="button"
                        className="tsc-pill-btn"
                        onClick={() => setIsPlaying((p) => !p)}
                        aria-label={isPlaying ? 'Pause auto-slide' : 'Play auto-slide'}
                      >
                        {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                      </button>
                      <button
                        type="button"
                        className="tsc-view-btn"
                        onClick={() => setExpanded(true)}
                      >
                        <span>Profile</span>
                        <ArrowUpRight size={13} />
                      </button>
                      <button
                        type="button"
                        className="tsc-pill-btn"
                        onClick={handleNext}
                        aria-label="Next team member"
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="tsc-counter" aria-live="polite">
                    <span className="tsc-counter-cur">{safeIdx + 1}</span>
                    <span className="tsc-counter-tot">/ {filtered.length}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`detail-${activeMember?.name}`}
              className="tsc-detail"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="tsc-detail-topbar">
                <button
                  type="button"
                  className="tsc-back-btn"
                  onClick={() => {
                    setExpanded(false);
                  }}
                >
                  <ArrowLeft size={14} />
                  <span>Back to Team</span>
                </button>
                <span className="tsc-detail-kicker">
                  {activeMember?.role} •{' '}
                  {activeMember?.domain || activeMember?.department || 'ACM RSCOE'}
                </span>
                <span className="tsc-counter-tot">
                  {safeIdx + 1} / {filtered.length}
                </span>
              </div>

              <h2 className="tsc-detail-nameBanner">
                <span className="tsc-detail-nameMuted">{firstName} </span>
                <span>{lastName}</span>
              </h2>

              <div className="tsc-detail-grid">
                <div className="tsc-detail-photo">
                  <MemberImage src={activeMember?.image} alt={activeMember?.name} />
                </div>

                <div className="tsc-detail-panel">
                  <div className="tsc-detail-topRow">
                    <p className="tsc-detail-bio">{activeMember?.bio}</p>

                    <div className="tsc-seal" aria-hidden="true">
                      <svg viewBox="0 0 100 100" className="tsc-seal-spin">
                        <defs>
                          <path
                            id="tscSealPath"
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
                          <textPath href="#tscSealPath">
                            • ACM RSCOE • CHAPTER TEAM
                          </textPath>
                        </text>
                      </svg>
                      <span className="tsc-seal-core">ACM</span>
                    </div>
                  </div>

                  <div className="tsc-detail-stats">
                    <div>
                      <div className="tsc-stat-val">{activeMember?.role}</div>
                      <div className="tsc-stat-lbl">Position</div>
                    </div>
                    <div>
                      <div className="tsc-stat-val">
                        {activeMember?.domain || activeMember?.department || 'ACM Chapter'}
                      </div>
                      <div className="tsc-stat-lbl">Division</div>
                    </div>
                    <div>
                      <div className="tsc-stat-val">JSPM RSCOE</div>
                      <div className="tsc-stat-lbl">Student Chapter</div>
                    </div>
                  </div>

                  <div className="tsc-detail-actions">
                    <button
                      type="button"
                      className="tsc-back-btn"
                      onClick={handlePrev}
                    >
                      <ArrowLeft size={14} />
                      <span>Previous Member</span>
                    </button>
                    <button
                      type="button"
                      className="tsc-back-btn"
                      onClick={handleNext}
                    >
                      <span>Next Member</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
