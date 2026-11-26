import React, { useState, useMemo } from 'react';
import { Search, Mic, List, Map as MapIcon, Bookmark } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES } from '../data/mockJobs';
import { computeJobMatch } from '../utils/matching';
import JobCard from '../components/JobCard';
import JobMap from '../components/JobMap';

export default function JobsPage() {
  const {
    t,
    jobs,
    savedJobIds,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    setVoiceModalOpen,
    workerProfile,
  } = useApp();

  const [sortBy, setSortBy] = useState('nearest');
  const [onlySaved, setOnlySaved] = useState(false);
  const [viewMode, setViewMode] = useState('list');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs
      .filter((job) => {
        if (onlySaved && !savedJobIds.includes(job.id)) return false;
        if (selectedCategory !== 'all' && job.category !== selectedCategory) return false;
        if (q) {
          const hay = `${job.title} ${job.category} ${job.location} ${job.employerName} ${job.skills.join(' ')} ${job.wage}`.toLowerCase();
          return hay.includes(q);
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
  }, [jobs, onlySaved, savedJobIds, selectedCategory, searchQuery, sortBy, workerProfile]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-7 pb-24 md:pb-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">{t.nav.findJobs}</h1>
          <p className="text-stone-600 mt-1">
            {filtered.length} {t.jobs.availableCount}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVoiceModalOpen(true)}
          className="px-5 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <Mic className="w-5 h-5" />
          <span>{t.hero.voiceCta}</span>
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.hero.searchPlaceholder}
              className="w-full min-h-[48px] pl-11 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-base focus:outline-none focus:ring-2 focus:ring-green-800"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Sort jobs"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-h-[48px] px-3.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-bold text-stone-800 cursor-pointer"
            >
              <option value="nearest">{t.jobs.sortNearest}</option>
              <option value="pay">{t.jobs.sortPay}</option>
              <option value="match">{t.jobs.sortMatch}</option>
            </select>

            <button
              type="button"
              onClick={() => setOnlySaved((p) => !p)}
              className={`min-h-[48px] px-4 rounded-xl border text-sm font-bold flex items-center gap-1.5 cursor-pointer ${
                onlySaved
                  ? 'bg-amber-50 border-amber-400 text-amber-900'
                  : 'bg-stone-50 border-stone-200 text-stone-700'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${onlySaved ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>
                {t.jobs.saved} ({savedJobIds.length})
              </span>
            </button>

            <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'list' ? 'bg-white text-green-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                <List className="w-4 h-4" />
                <span>{t.jobs.listView}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`px-3 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'map' ? 'bg-white text-green-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                <MapIcon className="w-4 h-4" />
                <span>{t.jobs.mapView}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-sm font-bold border cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-green-900 text-white border-green-900'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            {t.categories.all}
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-bold border cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-green-900 text-white border-green-900'
                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
              }`}
            >
              {t.categories[cat.labelKey]}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-stone-200 p-10 text-center space-y-4">
          <p className="text-lg font-semibold text-stone-700">{t.jobs.noJobs}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setOnlySaved(false);
            }}
            className="px-6 py-3 rounded-xl bg-green-900 text-white font-bold cursor-pointer"
          >
            {t.jobs.clearFilters}
          </button>
        </div>
      ) : viewMode === 'map' ? (
        <JobMap jobs={filtered} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
