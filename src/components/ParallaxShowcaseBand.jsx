import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './ParallaxShowcaseBand.css';

export default function ParallaxShowcaseBand({
  id,
  eyebrow,
  word,
  caption,
  badge,
  ctaLabel,
  ctaTo,
  theme = 'light',
  photos = [],
}) {
  const ref = useRef(null);
  const isLight = theme === 'light';
  const isSingle = photos.length === 1;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], isSingle ? [16, -16] : [20, -24]);
  const yRight = useTransform(scrollYProgress, [0, 1], [56, -56]);
  const wordY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  const leftPhotos = photos.filter((_, idx) => idx % 2 === 0);
  const rightPhotos = photos.filter((_, idx) => idx % 2 === 1);

  return (
    <section
      id={id}
      ref={ref}
      aria-label={word}
      className={`ed-band ${isLight ? 'ed-band--light' : 'ed-band--dark'} ${isSingle ? 'ed-band--single' : ''}`}
      style={{
        background: isLight ? '#f4f4f1' : '#080e1c',
        color: isLight ? '#0f172a' : '#f8fafc',
      }}
    >
      <div className="ed-band__inner">
        <div className="ed-band__stickyCol">
          <div className="ed-band__stickyBox">
            <span
              className="ed-band__eyebrow"
              style={{ color: isLight ? '#0284c7' : '#38bdf8' }}
            >
              {eyebrow}
            </span>
            <motion.h2
              className="ed-band__word"
              style={{
                y: wordY,
                color: isLight ? '#0f172a' : '#ffffff',
              }}
            >
              {word}
            </motion.h2>
            {badge && (
              <span
                className="ed-band__badge"
                style={{
                  background: isLight ? '#e0f2fe' : 'rgba(56,189,248,0.14)',
                  border: isLight ? '1px solid #7dd3fc' : '1px solid rgba(56,189,248,0.38)',
                  color: isLight ? '#0369a1' : '#7dd3fc',
                }}
              >
                {badge}
              </span>
            )}
            <p
              className="ed-band__caption"
              style={{ color: isLight ? '#475569' : 'rgba(255,255,255,0.68)' }}
            >
              {caption}
            </p>
            {ctaLabel && ctaTo && (
              ctaTo.startsWith('#') ? (
                <a
                  href={ctaTo}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(ctaTo.slice(1))?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="ed-band__cta"
                  style={{
                    background: isLight ? '#0f172a' : '#ffffff',
                    color: isLight ? '#ffffff' : '#0f172a',
                  }}
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <Link
                  to={ctaTo}
                  className="ed-band__cta"
                  style={{
                    background: isLight ? '#0f172a' : '#ffffff',
                    color: isLight ? '#ffffff' : '#0f172a',
                  }}
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight size={15} />
                </Link>
              )
            )}
          </div>
        </div>

        {isSingle ? (
          <div className="ed-band__collage ed-band__collage--single">
            {photos.map((photo) => (
              <motion.figure
                key={photo.src}
                style={{ y: yLeft }}
                className="ed-photo ed-photo--single"
              >
                <img
                  src={encodeURI(photo.src)}
                  alt={photo.alt}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 25%',
                    display: 'block',
                  }}
                />
              </motion.figure>
            ))}
          </div>
        ) : (
          <div className="ed-band__collage">
            <motion.div className="ed-band__col ed-band__col--left" style={{ y: yLeft }}>
              {leftPhotos.map((photo) => (
                <figure key={photo.src} className="ed-photo ed-photo--portrait">
                  <img
                    src={encodeURI(photo.src)}
                    alt={photo.alt}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 25%',
                      display: 'block',
                    }}
                  />
                </figure>
              ))}
            </motion.div>
            <motion.div className="ed-band__col ed-band__col--right" style={{ y: yRight }}>
              {rightPhotos.map((photo) => (
                <figure key={photo.src} className="ed-photo ed-photo--portrait">
                  <img
                    src={encodeURI(photo.src)}
                    alt={photo.alt}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 25%',
                      display: 'block',
                    }}
                  />
                </figure>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
