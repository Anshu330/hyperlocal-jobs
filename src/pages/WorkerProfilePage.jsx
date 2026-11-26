import React, { useState } from 'react';
import {
  User,
  Phone,
  MapPin,
  IndianRupee,
  Briefcase,
  CheckCircle2,
  Clock,
  Save,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES, HUBBALLI_AREAS } from '../data/mockJobs';

export default function WorkerProfilePage() {
  const { workerProfile, setWorkerProfile, t, showToast, savedJobIds, appliedJobIds } = useApp();
  const [form, setForm] = useState(workerProfile);

  const toggleSkill = (skillId) => {
    setForm((prev) => {
      const exists = prev.skills.includes(skillId);
      return {
        ...prev,
        skills: exists ? prev.skills.filter((s) => s !== skillId) : [...prev.skills, skillId],
      };
    });
  };

  // Calculate profile completion percentage
  const fieldsFilled = [
    form.name?.trim(),
    form.phone?.trim(),
    form.skills?.length > 0,
    form.experience,
    form.preferredLocation,
    form.expectedWage > 0,
    form.availability,
  ].filter(Boolean).length;
  const completionPct = Math.round((fieldsFilled / 7) * 100);

  const handleSave = (e) => {
    e.preventDefault();
    setWorkerProfile(form);
    showToast(t.profile.savedSuccess);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-7 pb-24 md:pb-12 space-y-6">
      {/* Header Card with Avatar & Completion */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-green-900 text-white flex items-center justify-center text-2xl font-extrabold shadow-sm shrink-0">
              {form.name ? form.name.charAt(0).toUpperCase() : <User className="w-8 h-8" />}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-stone-900">{t.profile.title}</h1>
              <p className="text-sm text-stone-600">{t.profile.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
              Saved: {savedJobIds.length}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-green-50 text-green-900 border border-green-200">
              Applied: {appliedJobIds.length}
            </span>
          </div>
        </div>

        {/* Completion Progress Bar */}
        <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200">
          <div className="flex items-center justify-between text-sm font-bold mb-2">
            <span className="text-stone-700">{t.profile.completion}</span>
            <span className="text-green-900">{completionPct}%</span>
          </div>
          <div className="w-full h-3 rounded-full bg-stone-200 overflow-hidden">
            <div
              className="h-full bg-green-800 rounded-full transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-stone-800 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-stone-800 mb-1.5">
              Mobile Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
              />
            </div>
          </div>
        </div>

        {/* Skills Multi-Select */}
        <div>
          <label className="block text-sm font-bold text-stone-800 mb-2">
            Your Skills (Tap to select)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {SKILL_CATEGORIES.map((cat) => {
              const active = form.skills.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleSkill(cat.id)}
                  className={`min-h-[48px] px-3 py-2.5 rounded-xl border-2 text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    active
                      ? 'bg-green-900 text-white border-green-900'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-green-400'
                  }`}
                >
                  {active && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  <span>{t.categories[cat.labelKey]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-stone-800 mb-1.5">
              Experience
            </label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
              >
                <option value="Less than 1 year">Less than 1 year</option>
                <option value="1–3 years">1–3 years</option>
                <option value="3–5 years">3–5 years</option>
                <option value="5+ years">5+ years</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-stone-800 mb-1.5">
              Preferred Area
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={form.preferredLocation}
                onChange={(e) => setForm({ ...form, preferredLocation: e.target.value })}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
              >
                {HUBBALLI_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-stone-800 mb-1.5">
              Expected Daily Wage (₹)
            </label>
            <div className="relative">
              <IndianRupee className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min="200"
                max="5000"
                step="50"
                value={form.expectedWage}
                onChange={(e) => setForm({ ...form, expectedWage: Number(e.target.value) })}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-stone-50 border border-stone-200 font-bold focus:outline-none focus:ring-2 focus:ring-green-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-stone-800 mb-1.5">
              Availability
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
              >
                <option value="Available Today">Available Today</option>
                <option value="Available This Week">Available This Week</option>
                <option value="Weekends Only">Weekends Only</option>
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full min-h-[54px] rounded-2xl bg-green-900 hover:bg-green-800 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <Save className="w-5 h-5" />
          <span>{t.profile.saveProfile}</span>
        </button>
      </form>
    </div>
  );
}
