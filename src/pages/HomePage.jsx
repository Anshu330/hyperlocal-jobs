import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Mic,
  Search,
  MapPin,
  Zap,
  Wrench,
  Hammer,
  Paintbrush,
  Ruler,
  Truck,
  HardHat,
  Sparkles,
  ShieldCheck,
  IndianRupee,
  Lock,
  Star,
  List,
  Map as MapIcon,
  Building2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES } from '../data/mockJobs';
import { computeJobMatch } from '../utils/matching';
import JobCard from '../components/JobCard';
import JobMap from '../components/JobMap';
import HeroIllustration from '../components/HeroIllustration';

const ICON_MAP = {
  Zap,
  Wrench,
  Hammer,
  Paintbrush,
  Ruler,
  Truck,
  HardHat,
  Sparkles,
};

export default function HomePage() {
  const {
    t,
    location,
    jobs,
    setVoiceModalOpen,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    workerProfile,
  } = useApp();

  const [sortBy, setSortBy] = useState('nearest'); // 'nearest' | 'pay' | 'match'
  const [wageTypeFilter, setWageTypeFilter] = useState('all');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'map'

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs
      .filter((job) => {
        if (selectedCategory !== 'all' && job.category !== selectedCategory) return false;
        if (wageTypeFilter !== 'all' && job.wageType !== wageTypeFilter) return false;
        if (q) {
          const haystack = `${job.title} ${job.category} ${job.location} ${job.employerName} ${job.skills.join(' ')} ${job.wage}`.toLowerCase();
          return haystack.includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'pay') return b.wage - a.wage;
        if (sortBy === 'match') {
          return computeJobMatch(b, workerProfile).score - computeJobMatch(a, workerProfile).score;
        }
        return a.distanceKm - b.distanceKm;
      });
  }, [jobs, selectedCategory, wageTypeFilter, searchQuery, sortBy, workerProfile]);

  return (
    <div className="space-y-12 pb-24 md:pb-12">
      {/* HERO SECTION */}
      <section className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            {/* Location Indicator Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-900 text-sm font-bold">
              <MapPin className="w-4 h-4 text-orange-600" />
              <span>
                {t.hero.locationLabel}: <span className="underline decoration-green-400">{location}</span>
              </span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight leading-[1.12]">
                {t.hero.headline}
              </h1>
              <p className="mt-3 text-xl sm:text-2xl font-bold text-green-900">
                {t.hero.subheadline}
              </p>
            </div>

            {/* PRIMARY VOICE CTA */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setVoiceModalOpen(true)}
                className="w-full sm:w-auto min-h-[64px] px-7 py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-lg sm:text-xl flex items-center justify-center gap-3.5 shadow-lg hover:shadow-xl transition-all cursor-pointer animate-voice-pulse"
              >
                <span className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center">
                  <Mic className="w-6 h-6" />
                </span>
                <span>{t.hero.voiceCta}</span>
              </button>
              <p className="text-sm font-medium text-stone-600 pl-1">
                🎙️ {t.hero.voiceHint}
              </p>
            </div>

            {/* Secondary Manual Search Bar */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-2.5 pt-1"
            >
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full min-h-[52px] pl-12 pr-4 py-3 rounded-2xl bg-[#FAF9F6] border border-stone-300 text-base text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-green-800 focus:bg-white"
                />
              </div>
              <Link
                to="/employer"
                className="min-h-[52px] px-5 py-3 rounded-2xl bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-800 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors shrink-0"
              >
                <Building2 className="w-5 h-5 text-green-900" />
                <span>{t.hero.hiringCta}</span>
              </Link>
            </form>
          </div>

          <div className="lg:col-span-5">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* QUICK SKILL CATEGORIES */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              {t.categories.title}
            </h2>
            <p className="text-stone-600 text-base mt-1">{t.categories.subtitle}</p>
          </div>
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className="text-sm font-bold text-green-900 underline cursor-pointer"
            >
              {t.categories.all}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Wrench;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(active ? 'all' : cat.id)}
                className={`min-h-[104px] p-3.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2.5 text-center transition-all cursor-pointer ${
                  active
                    ? 'bg-green-900 text-white border-green-900 shadow-md scale-[1.02]'
                    : 'bg-white text-stone-800 border-stone-200 hover:border-green-400 hover:shadow-xs'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                    active ? 'bg-white/15 text-white' : cat.color
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold leading-tight">
                  {t.categories[cat.labelKey]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* NEARBY JOBS SECTION */}
      <section id="nearby-jobs" className="max-w-6xl mx-auto px-4 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              {t.jobs.nearbyTitle}
            </h2>
            <p className="text-stone-600 font-semibold mt-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-green-100 text-green-900 font-extrabold mr-1.5">
                {filteredJobs.length}
              </span>
              {t.jobs.availableCount}
            </p>
          </div>

          {/* Sort, Pay Type, Map/List Toggle */}
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Sort jobs"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm font-bold text-stone-800 cursor-pointer"
            >
              <option value="nearest">{t.jobs.sortNearest}</option>
              <option value="pay">{t.jobs.sortPay}</option>
              <option value="match">{t.jobs.sortMatch}</option>
            </select>

            <select
              aria-label="Filter pay type"
              value={wageTypeFilter}
              onChange={(e) => setWageTypeFilter(e.target.value)}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm font-bold text-stone-800 cursor-pointer"
            >
              <option value="all">{t.jobs.allTypes}</option>
              <option value="per day">Per Day</option>
              <option value="per job">Per Job</option>
            </select>

            <div className="flex bg-stone-200/80 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'list' ? 'bg-white text-green-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                <List className="w-4 h-4" />
                <span>{t.jobs.listView}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'map' ? 'bg-white text-green-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                <MapIcon className="w-4 h-4" />
                <span>{t.jobs.mapView}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Job Cards or Map */}
        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-3xl border border-stone-200 p-10 text-center space-y-4">
            <p className="text-lg font-semibold text-stone-700">{t.jobs.noJobs}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setWageTypeFilter('all');
              }}
              className="px-6 py-3 rounded-xl bg-green-900 text-white font-bold cursor-pointer"
            >
              {t.jobs.clearFilters}
            </button>
          </div>
        ) : viewMode === 'map' ? (
          <JobMap jobs={filteredJobs} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* HOW IT WORKS IN 3 STEPS */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="bg-green-950 text-white rounded-3xl p-6 sm:p-10">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold">{t.howItWorks.title}</h2>
            <p className="text-green-100 mt-1.5 text-base">{t.howItWorks.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white/10 border border-white/15 rounded-2xl p-5 space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-orange-600 flex items-center justify-center">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">{t.howItWorks.step1Title}</h3>
              <p className="text-sm text-green-100 leading-relaxed">{t.howItWorks.step1Desc}</p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-5 space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center">
                <IndianRupee className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">{t.howItWorks.step2Title}</h3>
              <p className="text-sm text-green-100 leading-relaxed">{t.howItWorks.step2Desc}</p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-5 space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-green-600 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">{t.howItWorks.step3Title}</h3>
              <p className="text-sm text-green-100 leading-relaxed">{t.howItWorks.step3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST & SAFETY */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">{t.trust.title}</h2>
          <p className="text-stone-600 mt-1 text-base">{t.trust.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-2">
            <ShieldCheck className="w-7 h-7 text-green-800" />
            <h3 className="font-bold text-stone-900">{t.trust.item1Title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">{t.trust.item1Desc}</p>
          </div>
          <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-2">
            <IndianRupee className="w-7 h-7 text-orange-600" />
            <h3 className="font-bold text-stone-900">{t.trust.item2Title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">{t.trust.item2Desc}</p>
          </div>
          <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-2">
            <Lock className="w-7 h-7 text-green-800" />
            <h3 className="font-bold text-stone-900">{t.trust.item3Title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">{t.trust.item3Desc}</p>
          </div>
          <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-2">
            <Star className="w-7 h-7 text-amber-500" />
            <h3 className="font-bold text-stone-900">{t.trust.item4Title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">{t.trust.item4Desc}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
