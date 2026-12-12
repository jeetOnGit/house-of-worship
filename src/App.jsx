import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Toast from './components/ui/Toast';
import SermonModal from './components/modals/SermonModal';
import EventRSVPModal from './components/modals/EventRSVPModal';
import MinistryModal from './components/modals/MinistryModal';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SermonsPage from './pages/SermonsPage';
import MinistriesPage from './pages/MinistriesPage';
import EventsPage from './pages/EventsPage';
import GivePage from './pages/GivePage';
import VisitPage from './pages/VisitPage';
import BeliefsPage from "./pages/BeliefsPage";
import GalleryPage from "./pages/GalleryPage";
import PrayerRequestPage from "./pages/PrayerRequestPage";


export default function App() {
  const { pathname } = useLocation();
  const [activeSermon, setActiveSermon] = useState(null);
  const [activeEvent, setActiveEvent] = useState(null);
  const [activeMinistry, setActiveMinistry] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1C2623] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onSelectSermon={setActiveSermon}
                onSelectEvent={setActiveEvent}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/beliefs" element={<BeliefsPage />} />
          <Route path="/ministries" element={<MinistriesPage onSelectMinistry={setActiveMinistry} />} />
          <Route path="/sermons" element={<SermonsPage onSelectSermon={setActiveSermon} />} />
          <Route path="/events" element={<EventsPage onSelectEvent={setActiveEvent} />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/prayer-request" element={<PrayerRequestPage onToast={showToast} />} />
          <Route path="/give" element={<GivePage onToast={showToast} />} />
          <Route path="/visit" element={<VisitPage onToast={showToast} />} />
        </Routes>
      </main>

      <Footer />

      {activeSermon && (
        <SermonModal sermon={activeSermon} onClose={() => setActiveSermon(null)} />
      )}
      {activeEvent && (
        <EventRSVPModal
          event={activeEvent}
          onClose={() => setActiveEvent(null)}
          onSuccess={(msg) => {
            setActiveEvent(null);
            showToast(msg);
          }}
        />
      )}
      {activeMinistry && (
        <MinistryModal
          ministry={activeMinistry}
          onClose={() => setActiveMinistry(null)}
          onSuccess={(msg) => {
            setActiveMinistry(null);
            showToast(msg);
          }}
        />
      )}
      {toast && <Toast message={toast} />}
    </div>
  );
}