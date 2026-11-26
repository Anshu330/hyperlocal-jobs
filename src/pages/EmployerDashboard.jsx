import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Briefcase,
  Users,
  LayoutDashboard,
  UserCheck,
  Phone,
  MessageCircle,
  Star,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES, HUBBALLI_AREAS } from '../data/mockJobs';

const INITIAL_FORM = {
  title: '',
  category: 'electrician',
  description: '',
  wage: '750',
  wageType: 'per day',
  location: 'Vidyanagar, Hubballi',
  preferredDistance: 'Within 5 km',
  workersNeeded: '1',
  jobDate: 'Today / Tomorrow',
  workingHours: '9:00 AM – 5:30 PM',
  phone: '9845098765',
  employerName: 'Basavaraj Gowda (Contractor)',
};

export default function EmployerDashboard() {
  const {
    t,
    jobs,
    postNewJob,
    employerApps,
    updateApplicationStatus,
    setSelectedJob,
  } = useApp();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'post' | 'myjobs' | 'apps' | 'profile'
  const [form, setForm] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const [postedJob, setPostedJob] = useState(null);

  const myJobs = jobs.filter((j) => j.isEmployerMine);

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.wage || !form.phone.trim()) {
      setFormError('Please fill in job title, description, wage, and phone number.');
      return;
    }
    if (Number(form.wage) < 100) {
      setFormError('Please enter a valid wage amount (at least ₹100).');
      return;
    }
    setFormError('');
    const created = postNewJob(form);
    setPostedJob(created);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-7 pb-24 md:pb-12 space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 bg-orange-50 px-3 py-1 rounded-full mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Employer Mode</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">{t.employer.title}</h1>
          <p className="text-stone-600 text-sm sm:text-base">{t.employer.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setPostedJob(null);
              setActiveTab('post');
            }}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold flex items-center gap-2 shadow-xs cursor-pointer"
          >
            <PlusCircle className="w-5 h-5" />
            <span>{t.employer.postJobBtn}</span>
          </button>

          <Link
            to="/"
            className="min-h-[48px] px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-sm flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.employer.backToWorker}</span>
          </Link>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-stone-200">
        {[
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'post', label: 'Post a Job', icon: PlusCircle },
          { id: 'myjobs', label: `My Jobs (${myJobs.length})`, icon: Briefcase },
          { id: 'apps', label: `Interested Workers (${employerApps.length})`, icon: Users },
          { id: 'profile', label: 'Employer Profile', icon: UserCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setPostedJob(null);
                setActiveTab(tab.id);
              }}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-green-900 text-white shadow-xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-stone-200 p-5">
              <p className="text-sm font-semibold text-stone-500">Active Job Posts</p>
              <p className="text-3xl font-extrabold text-green-900 mt-1">{myJobs.length}</p>
            </div>
            <div className="bg-white rounded-2xl border border-stone-200 p-5">
              <p className="text-sm font-semibold text-stone-500">Interested Workers</p>
              <p className="text-3xl font-extrabold text-orange-600 mt-1">{employerApps.length}</p>
            </div>
            <div className="bg-white rounded-2xl border border-stone-200 p-5">
              <p className="text-sm font-semibold text-stone-500">Shortlisted</p>
              <p className="text-3xl font-extrabold text-stone-900 mt-1">
                {employerApps.filter((a) => a.status === 'Shortlisted').length}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-stone-900">Recent Interested Workers</h2>
              <button
                type="button"
                onClick={() => setActiveTab('apps')}
                className="text-sm font-bold text-green-900 hover:underline cursor-pointer"
              >
                View all →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {employerApps.slice(0, 2).map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-stone-900">{app.workerName}</p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {app.skills.join(', ')} • {app.distanceKm} km away
                    </p>
                    <p className="text-xs font-bold text-green-900 mt-1">
                      Expected: ₹{app.expectedWage}/day
                    </p>
                  </div>
                  <a
                    href={`tel:+91${app.phone}`}
                    className="px-3.5 py-2 rounded-xl bg-green-900 text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: POST A JOB */}
      {activeTab === 'post' && (
        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs max-w-3xl">
          {postedJob ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-green-100 text-green-800 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-stone-900">
                  Job Posted Successfully!
                </h2>
                <p className="text-stone-600 mt-1">
                  “{postedJob.title}” (₹{postedJob.wage} {postedJob.wageType}) is now live for
                  workers in {postedJob.location}.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  to="/jobs"
                  className="px-6 py-3 rounded-xl bg-green-900 hover:bg-green-800 text-white font-bold"
                >
                  View in Worker Listings
                </Link>
                <button
                  type="button"
                  onClick={() => setPostedJob(null)}
                  className="px-6 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold cursor-pointer"
                >
                  Post Another Job
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePostSubmit} className="space-y-5">
              <h2 className="text-xl font-extrabold text-stone-900">Post a Local Job</h2>

              {formError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-semibold">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Electrician needed for shop wiring"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Category / Skill *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
                  >
                    {SKILL_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {t.categories[c.labelKey]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Your Name / Shop Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.employerName}
                    onChange={(e) => setForm({ ...form, employerName: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Wage Amount (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="100"
                    value={form.wage}
                    onChange={(e) => setForm({ ...form, wage: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 font-bold focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Wage Type *
                  </label>
                  <select
                    value={form.wageType}
                    onChange={(e) => setForm({ ...form, wageType: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
                  >
                    <option value="per day">Per Day</option>
                    <option value="per hour">Per Hour</option>
                    <option value="per job">Per Job (Fixed)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Area / Location *
                  </label>
                  <select
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
                  >
                    {HUBBALLI_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Preferred Worker Distance
                  </label>
                  <select
                    value={form.preferredDistance}
                    onChange={(e) => setForm({ ...form, preferredDistance: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-800"
                  >
                    <option value="Within 2 km">Within 2 km</option>
                    <option value="Within 5 km">Within 5 km</option>
                    <option value="Anywhere in Hubballi–Dharwad">Anywhere in Hubballi–Dharwad</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Workers Required
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="25"
                    value={form.workersNeeded}
                    onChange={(e) => setForm({ ...form, workersNeeded: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Job Date
                  </label>
                  <input
                    type="text"
                    value={form.jobDate}
                    onChange={(e) => setForm({ ...form, jobDate: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Working Hours
                  </label>
                  <input
                    type="text"
                    value={form.workingHours}
                    onChange={(e) => setForm({ ...form, workingHours: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full min-h-[48px] px-4 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-stone-800 mb-1.5">
                    Job Description *
                  </label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Briefly explain the work, tools available, and payment timing..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full p-4 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[56px] rounded-2xl bg-green-900 hover:bg-green-800 text-white font-extrabold text-lg shadow-sm cursor-pointer"
              >
                Post Job
              </button>
            </form>
          )}
        </div>
      )}

      {/* TAB: MY JOBS */}
      {activeTab === 'myjobs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-3 py-1 rounded-lg bg-green-900 text-white text-sm font-extrabold">
                    ₹{job.wage} {job.wageType}
                  </span>
                  <span className="text-xs font-semibold text-stone-500">{job.postedTime}</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900">{job.title}</h3>
                <p className="text-sm text-stone-600 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-orange-600" />
                  {job.location} • {job.workersNeeded} worker(s)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(job)}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold text-sm cursor-pointer"
              >
                Preview Listing
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB: INTERESTED WORKERS */}
      {activeTab === 'apps' && (
        <div className="space-y-4">
          {employerApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-extrabold text-stone-900">{app.workerName}</h3>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    {app.rating}
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      app.status === 'Shortlisted'
                        ? 'bg-green-100 text-green-900'
                        : 'bg-orange-50 text-orange-800'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
                <p className="text-sm font-semibold text-stone-700">
                  Applied for: <span className="text-green-900">{app.jobTitle}</span>
                </p>
                <p className="text-xs text-stone-600">
                  {app.experience} exp • {app.distanceKm} km away • Expected ₹{app.expectedWage}/day •{' '}
                  {app.appliedAt}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`tel:+91${app.phone}`}
                  className="px-4 py-2.5 rounded-xl bg-green-900 text-white text-sm font-bold flex items-center gap-1.5"
                >
                  <Phone className="w-4 h-4" />
                  Call
                </a>
                <a
                  href={`https://wa.me/91${app.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#16A34A] text-white text-sm font-bold flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() =>
                    updateApplicationStatus(
                      app.id,
                      app.status === 'Shortlisted' ? 'Interested' : 'Shortlisted'
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-sm font-bold cursor-pointer"
                >
                  {app.status === 'Shortlisted' ? 'Shortlisted ✓' : 'Shortlist'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB: EMPLOYER PROFILE */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl border border-stone-200 p-6 max-w-xl space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center text-xl font-extrabold">
              BG
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-stone-900">
                Basavaraj Gowda (Contractor)
              </h2>
              <p className="text-sm text-green-800 font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Phone Verified Employer
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm pt-2">
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
              <p className="text-xs text-stone-500 font-semibold">Area</p>
              <p className="font-bold text-stone-900">Gokul Road, Hubballi</p>
            </div>
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
              <p className="text-xs text-stone-500 font-semibold">Employer Rating</p>
              <p className="font-bold text-stone-900">4.7 ★ (41 reviews)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
