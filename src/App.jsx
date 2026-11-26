import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CheckCircle2, Briefcase } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import JobDetailModal from './components/JobDetailModal';
import VoiceAssistantModal from './components/VoiceAssistantModal';
import ReportModal from './components/ReportModal';
import HomePage from './pages/HomePage';
import JobsPage from './pages/JobsPage';
import WorkerProfilePage from './pages/WorkerProfilePage';
import EmployerDashboard from './pages/EmployerDashboard';

function ToastBanner() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-3 rounded-2xl bg-stone-900 text-white text-sm font-bold shadow-xl flex items-center gap-2.5 animate-bounce">
      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
      <span>{toast.message}</span>
    </div>
  );
}

function Footer() {
  const { t } = useApp();
  return (
    <footer className="bg-white border-t border-stone-200 py-8 px-4 mb-16 md:mb-0">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-600">
        <div className="flex items-center gap-2 font-bold text-stone-900">
          <Briefcase className="w-4 h-4 text-green-900" />
          <span>RozgarNow</span>
          <span className="font-normal text-stone-500">— {t.brandTagline}</span>
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link to="/" className="hover:text-green-900">
            {t.nav.home}
          </Link>
          <Link to="/jobs" className="hover:text-green-900">
            {t.nav.findJobs}
          </Link>
          <Link to="/employer" className="hover:text-green-900">
            {t.nav.hiring}
          </Link>
          <Link to="/profile" className="hover:text-green-900">
            {t.nav.profile}
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/jobs" element={<JobsPage />} />
              <Route path="/profile" element={<WorkerProfilePage />} />
              <Route path="/employer" element={<EmployerDashboard />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <BottomNav />
          <JobDetailModal />
          <VoiceAssistantModal />
          <ReportModal />
          <ToastBanner />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
