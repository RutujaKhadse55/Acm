import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ParallaxShowcaseBand from './ParallaxShowcaseBand';

export default function EditorialScrollShowcase() {
  const portalRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: portalRef,
    offset: ['start start', 'end end'],
  });

  // Expanding circle-to-fullscreen reveal when scrolling past Hero
  const portalWidth = useTransform(scrollYProgress, [0, 0.85], ['38vw', '100vw']);
  const portalHeight = useTransform(scrollYProgress, [0, 0.85], ['38vw', '100vh']);
  const portalRadius = useTransform(scrollYProgress, [0, 0.8], ['999px', '0px']);
  const imgScale = useTransform(scrollYProgress, [0, 0.9], [1.14, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0.45, 0.85], [0, 1]);
  const overlayY = useTransform(scrollYProgress, [0.45, 0.85], [28, 0]);

  return (
    <section id="editorial-showcase" aria-label="Editorial Scroll Showcase" style={{ position: 'relative' }}>
      {/* ── Part 1: Scroll-Expanding Circle Portal Reveal ── */}
      <div ref={portalRef} className="ed-portal-track">
        <div className="ed-portal-sticky">
          <motion.div
            className="ed-portal-frame"
            style={{
              width: portalWidth,
              height: portalHeight,
              borderRadius: portalRadius,
            }}
          >
            <motion.img
              src="/Images/team/teamacmgroup.jpeg"
              alt="ACM RSCOE Student Chapter"
              style={{
                scale: imgScale,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 30%',
                display: 'block',
              }}
            />
            <div className="ed-portal-scrim" />

            <motion.div
              className="ed-portal-caption"
              style={{
                opacity: overlayOpacity,
                y: overlayY,
              }}
            >
              <span className="ed-portal-tag">JSPM RSCOE • ACM INDIA</span>
              <h2 className="ed-portal-title">BUILT LIKE ONE FAMILY.</h2>
              <p className="ed-portal-sub">
                From freshman coding circles to national hackathon podiums and ACM India Winter &amp; Summer Schools.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Part 2: Achievements (Outstanding Emerging Chapter Award 2022 Only) ── */}
      <ParallaxShowcaseBand
        id="achievements"
        eyebrow="National Recognition"
        word="ACHIEVEMENTS"
        badge="🏆 Outstanding Emerging Chapter Award 2022"
        caption="The JSPM RSCOE ACM Student Chapter was honored with the Outstanding Emerging Chapter Award 2022 by the Association for Computing Machinery (ACM India) in recognition of its exceptional contributions to innovation, technical excellence, and student engagement."
        ctaLabel="All Achievements"
        ctaTo="/achievements"
        theme="light"
        photos={[
          { src: '/Images/award1.jpg', alt: 'Outstanding Emerging Chapter Award 2022', speed: -40 },
        ]}
      />

      <style>{`
        .ed-portal-track {
          position: relative;
          height: 185vh;
          background: linear-gradient(180deg, #030712 0%, #0a1020 100%);
        }
        .ed-portal-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .ed-portal-frame {
          position: relative;
          min-width: 240px;
          min-height: 240px;
          max-width: 100vw;
          max-height: 100vh;
          overflow: hidden;
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.55);
          z-index: 2;
        }
        .ed-portal-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(3,7,18,0.86) 0%, rgba(3,7,18,0.18) 55%, rgba(3,7,18,0.28) 100%);
          pointer-events: none;
        }
        .ed-portal-caption {
          position: absolute;
          left: clamp(20px, 5vw, 64px);
          bottom: clamp(28px, 6vh, 64px);
          right: clamp(20px, 5vw, 64px);
          max-width: 680px;
          z-index: 3;
        }
        .ed-portal-tag {
          display: inline-block;
          padding: 5px 12px;
          border-radius: 999px;
          background: #ffffff;
          color: #0f172a;
          font-size: 0.64rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          margin-bottom: 12px;
        }
        .ed-portal-title {
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(1.7rem, 4.4vw, 3.4rem);
          font-weight: 900;
          color: #ffffff;
          margin: 0 0 10px;
          line-height: 1.08;
          letter-spacing: 0.04em;
        }
        .ed-portal-sub {
          color: rgba(255,255,255,0.82);
          font-size: clamp(0.86rem, 1.4vw, 1.02rem);
          line-height: 1.65;
          margin: 0;
        }

        @media (max-width: 900px) {
          .ed-portal-track {
            height: 150vh;
          }
        }
      `}</style>
    </section>
  );
}
