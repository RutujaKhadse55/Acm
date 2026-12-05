import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import TeamPage from './pages/TeamPage';
import BackgroundBlobs from './components/BackgroundBlobs';
import AchievementsPage from './pages/AchievementsPage';
import ApplyPage from './pages/ApplyPage';
import InsightsPage from './pages/InsightsPage';
import BlogsPage from './pages/BlogsPage';
import CalendarPage from './pages/CalendarPage';
import SchoolsPage from './pages/SchoolsPage';
import AlumniPage from './pages/AlumniPage';
import ChatbotPage from './pages/ChatbotPage';
import Chatbot from './components/Chatbot';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const targetId = hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen" >
        <BackgroundBlobs />
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/schools" element={<SchoolsPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/apply" element={<ApplyPage />} />
        </Routes>
        <Footer />
        <FloatingChatbotGate />
      </div>
    </BrowserRouter>
  );
}

function FloatingChatbotGate() {
  const { pathname } = useLocation();
  if (pathname === '/chatbot') return null;
  return <Chatbot />;
}

