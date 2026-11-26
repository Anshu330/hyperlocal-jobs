import React, { useState } from 'react';
import { X, Flag, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';

const REPORT_REASONS = [
  'Incorrect or unclear wage',
  'Fake or spam job listing',
  'Unsafe working conditions',
  'Employer asking for upfront fee',
  'Other issue',
];

export default function ReportModal() {
  const { reportJobTarget, setReportJobTarget, reportJob } = useApp();
  const [selectedReason, setSelectedReason] = useState(REPORT_REASONS[0]);

  if (!reportJobTarget) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/55 flex items-center justify-center p-4"
      onClick={() => setReportJobTarget(null)}
    >
      <div
        className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-stone-200 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-red-700">
            <ShieldAlert className="w-6 h-6" />
            <h3 className="text-lg font-extrabold">Report Job Listing</h3>
          </div>
          <button
            type="button"
            onClick={() => setReportJobTarget(null)}
            className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-stone-600">
          Reporting: <span className="font-bold text-stone-900">{reportJobTarget.title}</span>
        </p>

        <div className="space-y-2">
          {REPORT_REASONS.map((reason) => (
            <label
              key={reason}
              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                selectedReason === reason
                  ? 'border-red-500 bg-red-50 text-red-900 font-semibold'
                  : 'border-stone-200 hover:bg-stone-50 text-stone-700'
              }`}
            >
              <input
                type="radio"
                name="reportReason"
                value={reason}
                checked={selectedReason === reason}
                onChange={() => setSelectedReason(reason)}
                className="accent-red-600"
              />
              <span className="text-sm">{reason}</span>
            </label>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setReportJobTarget(null)}
            className="flex-1 py-3 rounded-xl bg-stone-100 font-bold text-stone-700 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => reportJob(reportJobTarget.id, selectedReason)}
            className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Flag className="w-4 h-4" />
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
}
