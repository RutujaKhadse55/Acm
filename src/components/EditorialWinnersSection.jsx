import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/achievementsData';
import './EditorialWinnersSection.css';

const FILTER_TABS = [
  { id: 'all', label: `All Wins (${ACHIEVEMENTS_DATA.length})` },
  { id: 'first', label: '1st Prize' },
  { id: 'second', label: '2nd Prize' },
  { id: 'third', label: '3rd Prize' },
];

const SPLIT_DURATION_MS = 1850;
const CYCLE_DURATION_MS = 5400;

function getRankDisplay(badge) {
  const lower = badge.toLowerCase();
  const sub = lower.includes('rank') ? 'RANK' : 'PRIZE';
  if (lower.includes('winner') || lower.includes('1st')) return { main: '1ST', sub };
  if (lower.includes('2nd')) return { main: '2ND', sub };
  if (lower.includes('3rd')) return { main: '3RD', sub };
  return { main: 'WIN', sub: 'PRIZE' };
}

function getBadgeToneClass(badge) {
  const lower = badge.toLowerCase();
  if (lower.includes('winner') || lower.includes('1st')) return 'is-gold';
  if (lower.includes('3rd')) return 'is-bronze';
  return '';
}

function WinnerEditorialCard({ achievement, index, onSpotlight }) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const images =
    achievement.images && achievement.images.length > 0 ? achievement.images : ['/Images/award1.jpg'];
  const activeSrc = images[photoIdx] || images[0];
  const rank = getRankDisplay(achievement.badge);

  return (
    <motion.article
      className="ew-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.24) }}
    >
      {/* Micro-header */}
      <div className="ew-card-micro">
        <span className={`ew-card-micro-badge ${getBadgeToneClass(achievement.badge)}`}>
          {achievement.badge}
        </span>
        <span className="ew-card-micro-college">{achievement.college}</span>
        <span>{achievement.date}</span>
      </div>

      {/* Centered Editorial Copy */}
      <div className="ew-card-body">
        <p className="ew-card-project">
          {achievement.project} • {achievement.duration}
        </p>
        <h3 className="ew-card-title">{achievement.title}</h3>
        <p className="ew-card-desc">{achievement.description}</p>

        {achievement.highlight && (
          <div className="ew-card-highlight">{achievement.highlight}</div>
        )}

        <div className="ew-card-members">
          {achievement.members.map((member) => (
            <span key={member} className="ew-member-pill">
              {member}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Split: 1ST / 2ND / 3RD + Crisp Photo */}
      <div className="ew-card-split">
        <div className="ew-card-rank-wrap" aria-hidden="true">
          <span className="ew-card-rank-num">{rank.main}</span>
          <span className="ew-card-rank-tag">{rank.sub}</span>
        </div>

        <div className="ew-card-photo-box">
          <img
            src={encodeURI(activeSrc)}
            alt={`${achievement.title} — photo ${photoIdx + 1}`}
            loading="lazy"
          />
          <button
            type="button"
            className="ew-spotlight-link"
            onClick={() => onSpotlight(index)}
            title="Play this win in the top showcase"
          >
            Showcase ↑
          </button>
          {images.length > 1 && (
            <div className="ew-photo-switcher" role="group" aria-label="Switch winner photo">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`ew-photo-dot ${idx === photoIdx ? 'is-active' : ''}`}
                  onClick={() => setPhotoIdx(idx)}
                  aria-label={`View photo ${idx + 1}`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function EditorialWinnersSection() {
  const stageRef = useRef(null);
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [phase, setPhase] = useState('split'); // 'split' -> 'expanded'
  const [isPlaying, setIsPlaying] = useState(true);
  const [filter, setFilter] = useState('all');

  const spotlight = ACHIEVEMENTS_DATA[spotlightIdx] || ACHIEVEMENTS_DATA[0];
  const spotlightImage =
    spotlight.images && spotlight.images.length > 0 ? spotlight.images[0] : '/Images/award1.jpg';
  const spotlightRank = getRankDisplay(spotlight.badge);

  // Clean 2-beat timer per hackathon winner:
  // Beat 1 ("split"): editorial headline + 1ST/2ND PRIZE on left + photo thumb on right
  // Beat 2 ("expanded"): quote & thumb exit cleanly, center photo zooms full crisp, rank glides right
  useEffect(() => {
    setPhase('split');
    const expandTimer = setTimeout(() => {
      setPhase('expanded');
    }, SPLIT_DURATION_MS);

    let advanceTimer;
    if (isPlaying) {
      advanceTimer = setTimeout(() => {
        setSpotlightIdx((i) => (i + 1) % ACHIEVEMENTS_DATA.length);
      }, CYCLE_DURATION_MS);
    }

    return () => {
      clearTimeout(expandTimer);
      if (advanceTimer) clearTimeout(advanceTimer);
    };
  }, [spotlightIdx, isPlaying]);

  const filteredWinners = ACHIEVEMENTS_DATA.map((item, idx) => ({ item, idx })).filter(({ item }) => {
    const badge = item.badge.toLowerCase();
    if (filter === 'first') return badge.includes('winner') || badge.includes('1st');
    if (filter === 'second') return badge.includes('2nd');
    if (filter === 'third') return badge.includes('3rd');
    return true;
  });

  const handlePrevSpotlight = () => {
    setSpotlightIdx((i) => (i - 1 + ACHIEVEMENTS_DATA.length) % ACHIEVEMENTS_DATA.length);
  };

  const handleNextSpotlight = () => {
    setSpotlightIdx((i) => (i + 1) % ACHIEVEMENTS_DATA.length);
  };

  const handleSelectSpotlight = (idx) => {
    setSpotlightIdx(idx);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isExpanded = phase === 'expanded';

  return (
    <section id="achievements-timeline" className="ew-root" aria-label="Hackathon winners editorial archive">
      {/* ── Part 1: Timed Kinetic Editorial Reveal (Cycles All Winners) ── */}
      <div ref={stageRef} className="ew-stage-outer">
        {/* Top Micro-bar */}
        <div className="ew-microbar">
          <span>{spotlight.college}</span>
          <span className="ew-microbar-center">ACM RSCOE • {spotlight.badge}</span>
          <span className="ew-microbar-right">
            {spotlight.project} • {spotlight.date}
          </span>
        </div>

        {/* Center Animated Stage */}
        <div className="ew-arena">
          <AnimatePresence mode="wait">
            <motion.div
              key={spotlight.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
              style={{ position: 'absolute', inset: 0 }}
            >
              {/* Beat 1: Editorial Split Composition */}
              <motion.div
                className="ew-split-layer"
                initial={{ opacity: 1, y: 0 }}
                animate={{
                  opacity: isExpanded ? 0 : 1,
                  y: isExpanded ? -16 : 0,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="ew-center-quote-wrap">
                  <h2 className="ew-italic-headline">
                    NATIONAL &amp; STATE PODIUM WINNERS
                  </h2>
                  <p className="ew-split-subline">{spotlight.title}</p>
                  <p className="ew-split-members">{spotlight.members.join(' • ')}</p>
                </div>

                <div className="ew-split-bottom">
                  <div className="ew-initial-thumb">
                    <img src={encodeURI(spotlightImage)} alt={spotlight.title} />
                  </div>
                </div>
              </motion.div>

              {/* Beat 2: Full Crisp Center-Expanding Team Photograph */}
              <motion.div
                className="ew-expanded-frame"
                initial={{ scale: 0.14, opacity: 0 }}
                animate={{
                  scale: isExpanded ? 1 : 0.14,
                  opacity: isExpanded ? 1 : 0,
                }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              >
                <img src={encodeURI(spotlightImage)} alt={spotlight.title} />
                <motion.div
                  className="ew-expanded-caption"
                  animate={{ opacity: isExpanded ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: isExpanded ? 0.35 : 0 }}
                >
                  <div className="ew-expanded-kicker">
                    {spotlight.badge} • {spotlight.college} • {spotlight.date}
                  </div>
                  <h3 className="ew-expanded-title">{spotlight.title}</h3>
                  <p className="ew-expanded-members">
                    {spotlight.project} — {spotlight.members.join(', ')}
                  </p>
                </motion.div>
              </motion.div>

              {/* Gliding Rank Display ("1ST PRIZE", "2ND PRIZE", "3RD PRIZE" — replaces "A") */}
              <motion.div
                className="ew-rank-mover"
                style={{ transformOrigin: 'bottom right' }}
                initial={{
                  left: '0%',
                  x: '0%',
                  scale: 1,
                  color: '#0f172a',
                  bottom: '8px',
                }}
                animate={{
                  left: isExpanded ? '98%' : '0%',
                  x: isExpanded ? '-100%' : '0%',
                  scale: isExpanded ? 0.56 : 1,
                  color: isExpanded ? '#ffffff' : '#0f172a',
                  bottom: isExpanded ? '20px' : '8px',
                }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              >
                <span className="ew-rank-main">{spotlightRank.main}</span>
                <span className="ew-rank-sub">{spotlightRank.sub}</span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Progress Segments & Controls */}
        <div className="ew-stage-footer">
          <div className="ew-progress-track" role="tablist" aria-label="Hackathon winners showcase">
            {ACHIEVEMENTS_DATA.map((item, idx) => {
              const active = idx === spotlightIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${item.title}`}
                  className={`ew-progress-seg ${active ? 'is-active' : ''}`}
                  onClick={() => setSpotlightIdx(idx)}
                >
                  {active && (
                    <motion.span
                      key={`fill-${item.id}-${isPlaying}`}
                      className="ew-progress-fill"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPlaying ? 1 : 0.35 }}
                      transition={{
                        duration: isPlaying ? CYCLE_DURATION_MS / 1000 : 0.25,
                        ease: 'linear',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="ew-spotlight-controls">
            <button
              type="button"
              className="ew-ctrl-btn"
              onClick={handlePrevSpotlight}
              aria-label="Previous hackathon winner"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="ew-ctrl-btn"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause showcase auto-advance' : 'Play showcase auto-advance'}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            </button>
            <span className="ew-ctrl-label">
              {spotlightRank.main} {spotlightRank.sub} • {spotlight.title}
            </span>
            <button
              type="button"
              className="ew-ctrl-btn"
              onClick={handleNextSpotlight}
              aria-label="Next hackathon winner"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Part 2: Complete Listed Archive of All Hackathon Winners ── */}
      <div className="ew-list-section">
        <div className="ew-list-inner">
          <div className="ew-list-header">
            <div className="ew-list-eyebrow">Honor Roll • Hackathon Podiums</div>
            <h2 className="ew-list-heading">HACKATHON WINNERS</h2>
            <p className="ew-list-sub">
              Every national, state, and inter-collegiate hackathon victory earned by ACM RSCOE squads.
            </p>

            <div className="ew-filters" role="tablist" aria-label="Filter winners by rank">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`ew-filter-btn ${filter === tab.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ew-grid">
            {filteredWinners.map(({ item, idx }) => (
              <WinnerEditorialCard
                key={item.id}
                achievement={item}
                index={idx}
                onSpotlight={handleSelectSpotlight}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
