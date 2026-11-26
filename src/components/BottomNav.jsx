import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Mic, User, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function BottomNav() {
  const { t, setVoiceModalOpen } = useApp();
  const { pathname } = useLocation();

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-stone-200 px-2 py-1.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
      aria-label="Mobile Navigation"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        <Link
          to="/"
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-bold ${
            pathname === '/' ? 'text-green-900 bg-green-50' : 'text-stone-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>{t.nav.home}</span>
        </Link>

        <Link
          to="/jobs"
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-bold ${
            pathname === '/jobs' ? 'text-green-900 bg-green-50' : 'text-stone-500'
          }`}
        >
          <Search className="w-5 h-5" />
          <span>{t.nav.findJobs}</span>
        </Link>

        <button
          type="button"
          onClick={() => setVoiceModalOpen(true)}
          className="flex flex-col items-center -mt-5 cursor-pointer"
          aria-label={t.nav.voice}
        >
          <div className="w-14 h-14 rounded-full bg-orange-600 text-white flex items-center justify-center shadow-lg border-4 border-white">
            <Mic className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold text-orange-700 mt-0.5">{t.nav.voice}</span>
        </button>

        <Link
          to="/employer"
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-bold ${
            pathname.startsWith('/employer') ? 'text-green-900 bg-green-50' : 'text-stone-500'
          }`}
        >
          <Building2 className="w-5 h-5" />
          <span>{t.nav.hiring}</span>
        </Link>

        <Link
          to="/profile"
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-bold ${
            pathname === '/profile' ? 'text-green-900 bg-green-50' : 'text-stone-500'
          }`}
        >
          <User className="w-5 h-5" />
          <span>{t.nav.profile}</span>
        </Link>
      </div>
    </nav>
  );
}
