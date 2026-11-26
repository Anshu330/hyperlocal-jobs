import React from 'react';
import {
  MapPin,
  Clock,
  Star,
  Bookmark,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { computeJobMatch } from '../utils/matching';

export default function JobCard({ job }) {
  const {
    t,
    savedJobIds,
    appliedJobIds,
    toggleSaveJob,
    setSelectedJob,
    workerProfile,
  } = useApp();

  const isSaved = savedJobIds.includes(job.id);
  const isApplied = appliedJobIds.includes(job.id);
  const match = computeJobMatch(job, workerProfile);

  const wageUnit =
    job.wageType === 'per job'
      ? t.jobs.perJob
      : job.wageType === 'per hour'
      ? t.jobs.perHour
      : t.jobs.perDay;

  return (
    <article className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:shadow-md hover:border-green-300 transition-all flex flex-col justify-between gap-4">
      <div>
        {/* Top Row: Match Badge + Wage + Bookmark */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-50 text-green-900 border border-green-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {match.score}
              {t.jobs.matchSuffix}
            </span>
            <span className="text-xs font-medium text-stone-500">{job.postedTime}</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSaveJob(job.id);
            }}
            aria-label={isSaved ? t.jobs.saved : t.jobs.save}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-amber-50 border-amber-300 text-amber-700'
                : 'bg-stone-50 border-stone-200 text-stone-500 hover:text-stone-800 hover:bg-stone-100'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
          </button>
        </div>

        {/* Wage Highlight Box */}
        <div className="inline-flex items-baseline gap-1 bg-green-900 text-white px-3.5 py-1.5 rounded-xl mb-3">
          <span className="text-xl font-extrabold tracking-tight">₹{job.wage}</span>
          <span className="text-xs font-semibold text-green-100">{wageUnit}</span>
        </div>

        {/* Job Title */}
        <h3
          onClick={() => setSelectedJob(job)}
          className="text-lg font-bold text-stone-900 leading-snug mb-2 cursor-pointer hover:text-green-900 transition-colors"
        >
          {job.title}
        </h3>

        {/* Employer + Verified + Rating */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-700 mb-3">
          <span className="font-semibold">{job.employerName}</span>
          {job.verified && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-green-800 bg-green-50 px-2 py-0.5 rounded-md">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.jobs.verified}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            {job.rating}
          </span>
        </div>

        {/* Location & Hours */}
        <div className="space-y-1.5 text-sm text-stone-600 mb-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-orange-600 shrink-0" />
            <span className="font-medium text-stone-800">{job.location}</span>
            <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-full">
              {job.distanceKm} {t.jobs.away}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-stone-400 shrink-0" />
            <span>
              {job.workingHours} • {job.jobDate}
            </span>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 text-xs font-semibold"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="pt-2 border-t border-stone-100 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedJob(job)}
          className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-green-900 hover:bg-green-800 text-white font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>{t.jobs.viewJob}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        {isApplied && (
          <span className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-green-50 text-green-800 text-xs font-bold border border-green-200">
            <CheckCircle2 className="w-4 h-4" />
            {t.jobs.applied}
          </span>
        )}
      </div>
    </article>
  );
}
