import React from 'react';
import {
  X,
  Phone,
  MessageCircle,
  Bookmark,
  ShieldCheck,
  MapPin,
  Clock,
  Calendar,
  Star,
  Flag,
  CheckCircle2,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { computeJobMatch } from '../utils/matching';

export default function JobDetailModal() {
  const {
    selectedJob,
    setSelectedJob,
    t,
    savedJobIds,
    appliedJobIds,
    toggleSaveJob,
    applyToJob,
    setReportJobTarget,
    workerProfile,
  } = useApp();

  if (!selectedJob) return null;

  const isSaved = savedJobIds.includes(selectedJob.id);
  const isApplied = appliedJobIds.includes(selectedJob.id);
  const match = computeJobMatch(selectedJob, workerProfile);

  const wageUnit =
    selectedJob.wageType === 'per job'
      ? t.jobs.perJob
      : selectedJob.wageType === 'per hour'
      ? t.jobs.perHour
      : t.jobs.perDay;

  const whatsappText = encodeURIComponent(
    `Namaste ${selectedJob.employerName}, I saw your job "${selectedJob.title}" on RozgarNow and I am interested.`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => setSelectedJob(null)}
    >
      <div
        className="bg-white w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-stone-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-900">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {match.score}
              {t.jobs.matchSuffix}
            </span>
            <span className="text-xs font-medium text-stone-500">{selectedJob.postedTime}</span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedJob(null)}
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Title & Wage */}
          <div>
            <div className="inline-flex items-baseline gap-1.5 bg-green-900 text-white px-4 py-2 rounded-2xl mb-3">
              <span className="text-2xl font-extrabold">₹{selectedJob.wage}</span>
              <span className="text-sm font-semibold text-green-100">{wageUnit}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-stone-900 leading-snug">
              {selectedJob.title}
            </h2>
          </div>

          {/* Employer Card */}
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">
                Employer
              </p>
              <p className="text-lg font-bold text-stone-900">{selectedJob.employerName}</p>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                {selectedJob.verified && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-green-800 bg-green-100 px-2.5 py-0.5 rounded-md">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t.jobs.verified}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-md">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  {selectedJob.rating} ({selectedJob.ratingCount || 12} reviews)
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleSaveJob(selectedJob.id)}
              className={`px-4 py-2.5 rounded-xl border font-bold text-sm flex items-center gap-2 cursor-pointer ${
                isSaved
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
              {isSaved ? t.jobs.saved : t.jobs.save}
            </button>
          </div>

          {/* Key Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200">
              <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-stone-500">Area & Distance</p>
                <p className="font-bold text-stone-900">{selectedJob.location}</p>
                <p className="text-xs font-bold text-orange-700">
                  {selectedJob.distanceKm} {t.jobs.away}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200">
              <Clock className="w-5 h-5 text-green-800 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-stone-500">Working Hours</p>
                <p className="font-bold text-stone-900">{selectedJob.workingHours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200">
              <Calendar className="w-5 h-5 text-green-800 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-stone-500">Job Date</p>
                <p className="font-bold text-stone-900">{selectedJob.jobDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200">
              <Users className="w-5 h-5 text-green-800 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-stone-500">Workers Needed</p>
                <p className="font-bold text-stone-900">{selectedJob.workersNeeded || 1} worker(s)</p>
              </div>
            </div>
          </div>

          {/* Why this matches you */}
          <div className="bg-green-50/80 border border-green-200 rounded-2xl p-4">
            <p className="text-sm font-bold text-green-950 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              {t.jobs.whyMatch} ({match.score}
              {t.jobs.matchSuffix})
            </p>
            <div className="flex flex-wrap gap-2">
              {match.reasons.map((reason) => (
                <span
                  key={reason}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-green-900 text-xs font-bold border border-green-200"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-700" />
                  {reason}
                </span>
              ))}
            </div>
          </div>

          {/* Description & Skills */}
          <div>
            <h3 className="text-base font-bold text-stone-900 mb-2">Job Description</h3>
            <p className="text-stone-700 leading-relaxed text-base">{selectedJob.description}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {selectedJob.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-xl bg-stone-100 text-stone-800 text-sm font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Privacy Note */}
          <p className="text-xs text-stone-500 bg-stone-50 px-3.5 py-2.5 rounded-xl border border-stone-200">
            🔒 {t.jobs.approxAreaNote}
          </p>

          {/* Primary Contact & Apply Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href={`tel:+91${selectedJob.phone}`}
              className="min-h-[54px] px-5 py-3 rounded-2xl bg-green-900 hover:bg-green-800 text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-sm transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>{t.jobs.call}</span>
            </a>

            <a
              href={`https://wa.me/91${selectedJob.phone}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[54px] px-5 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-sm transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t.jobs.whatsapp}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => applyToJob(selectedJob)}
              className={`flex-1 min-h-[52px] px-5 py-3 rounded-2xl font-bold text-base flex items-center justify-center gap-2 border-2 transition-colors cursor-pointer ${
                isApplied
                  ? 'bg-green-50 border-green-700 text-green-900'
                  : 'bg-orange-50 border-orange-500 text-orange-800 hover:bg-orange-100'
              }`}
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>{isApplied ? t.jobs.applied : t.jobs.apply}</span>
            </button>

            <button
              type="button"
              onClick={() => setReportJobTarget(selectedJob)}
              className="min-h-[52px] px-4 py-3 rounded-2xl text-stone-500 hover:text-red-700 hover:bg-red-50 font-semibold text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Flag className="w-4 h-4" />
              <span>{t.jobs.report}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
