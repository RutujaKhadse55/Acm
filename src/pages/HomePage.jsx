import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Achievements from '../components/Achievements';
import About from '../components/About';
import Gallery from '../components/Gallery';
import JoinCommittee from '../components/JoinCommittee';
import Viralsection from '../components/Viralsection';
import InsightsPreview from '../components/InsightsPreview';
import ReachUsMap from '../components/ReachUsMap';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <main>
      <Hero />
      <Achievements />
      <Viralsection />
      <About />
      <InsightsPreview />
      <Gallery />
      <JoinCommittee />
      <ReachUsMap />
    </main>
  );
}
