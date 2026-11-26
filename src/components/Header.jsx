import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, MapPin, User, Mic, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';
import { HUBBALLI_AREAS } from '../data/mockJobs';

export default function Header() {
  const { language, setLanguage, location, setLocation, t, setVoiceModalOpen } = useApp();
  const routerLoc = useLocation();
  const isEmployerRoute = routerLoc.pathname.startsWith('/employer');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-green-900 text-white flex items-center justify-center shadow-sm group-hover:bg-green-800 transition-colors">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-green-950 block leading-none">
              Rozgar<span className="text-orange-600">Now</span>
            </span>
            <span className="text-[11px] font-medium text-stone-500 hidden sm:block mt-0.5">
              Hubballi–Dharwad
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
              routerLoc.pathname === '/'
                ? 'bg-green-50 text-green-900'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            to="/jobs"
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
              routerLoc.pathname === '/jobs'
                ? 'bg-green-50 text-green-900'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            {t.nav.findJobs}
          </Link>
          <button
            type="button"
            onClick={() => setVoiceModalOpen(true)}
            className="px-3.5 py-2 rounded-xl text-sm font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Mic className="w-4 h-4" />
            {t.nav.voice}
          </button>
        </nav>

        {/* Right Controls: Location, Language, Hiring CTA, Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Location Selector */}
          <div className="hidden lg:flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200/70 px-3 py-2 rounded-xl border border-stone-200 transition-colors">
            <MapPin className="w-4 h-4 text-green-800 shrink-0" />
            <select
              aria-label="Select location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-transparent text-sm font-semibold text-stone-800 focus:outline-none cursor-pointer pr-1"
            >
              {HUBBALLI_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          {/* Language Toggle */}
          <div
            className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200"
            role="group"
            aria-label="Language selector"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  language === lang.code
                    ? 'bg-green-900 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Employer CTA */}
          <Link
            to={isEmployerRoute ? '/' : '/employer'}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
              isEmployerRoute
                ? 'bg-stone-200 text-stone-800 hover:bg-stone-300'
                : 'bg-orange-600 text-white hover:bg-orange-700 shadow-xs'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>{isEmployerRoute ? t.nav.home : t.nav.hiring}</span>
          </Link>

          {/* Profile Icon */}
          <Link
            to="/profile"
            aria-label={t.nav.profile}
            className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
              routerLoc.pathname === '/profile'
                ? 'bg-green-900 text-white border-green-900'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <User className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Mobile Location Sub-bar */}
      <div className="lg:hidden border-t border-stone-100 bg-stone-50/80 px-4 py-1.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-stone-700 font-medium">
          <MapPin className="w-3.5 h-3.5 text-green-800 shrink-0" />
          <select
            aria-label="Select location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="bg-transparent font-semibold text-stone-800 focus:outline-none"
          >
            {HUBBALLI_AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
        <Link
          to={isEmployerRoute ? '/' : '/employer'}
          className="sm:hidden font-bold text-orange-700 hover:underline"
        >
          {isEmployerRoute ? t.nav.home : `${t.nav.hiring} →`}
        </Link>
      </div>
    </header>
  );
}
