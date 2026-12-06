import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import EditorialScrollShowcase from '../components/EditorialScrollShowcase';
import About from '../components/About';
import Gallery from '../components/Gallery';
import Viralsection from '../components/Viralsection';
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
      <EditorialScrollShowcase />
      <Viralsection />
      <About />
      <Gallery />
      <ReachUsMap />
    </main>
  );
}
