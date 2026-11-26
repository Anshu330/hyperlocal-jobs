import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_JOBS, INITIAL_EMPLOYER_APPLICATIONS } from '../data/mockJobs';
import { translations } from '../data/translations';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  LANG: 'rozgarnow_lang_v1',
  LOCATION: 'rozgarnow_location_v1',
  JOBS: 'rozgarnow_jobs_v1',
  SAVED: 'rozgarnow_saved_v1',
  APPLIED: 'rozgarnow_applied_v1',
  REPORTED: 'rozgarnow_reported_v1',
  PROFILE: 'rozgarnow_profile_v1',
  APPS: 'rozgarnow_employer_apps_v1',
};

const DEFAULT_PROFILE = {
  name: 'Raju Karigar',
  phone: '9880123456',
  skills: ['electrician', 'helper'],
  experience: '3–5 years',
  preferredLocation: 'Vidyanagar, Hubballi',
  expectedWage: 650,
  availability: 'Available Today',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [language, setLanguage] = useState(() => readStorage(STORAGE_KEYS.LANG, 'en'));
  const [location, setLocation] = useState(() =>
    readStorage(STORAGE_KEYS.LOCATION, 'Hubballi, Karnataka')
  );
  const [jobs, setJobs] = useState(() => readStorage(STORAGE_KEYS.JOBS, INITIAL_JOBS));
  const [savedJobIds, setSavedJobIds] = useState(() => readStorage(STORAGE_KEYS.SAVED, []));
  const [appliedJobIds, setAppliedJobIds] = useState(() => readStorage(STORAGE_KEYS.APPLIED, []));
  const [reportedJobs, setReportedJobs] = useState(() => readStorage(STORAGE_KEYS.REPORTED, []));
  const [workerProfile, setWorkerProfile] = useState(() =>
    readStorage(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE)
  );
  const [employerApps, setEmployerApps] = useState(() =>
    readStorage(STORAGE_KEYS.APPS, INITIAL_EMPLOYER_APPLICATIONS)
  );

  const [selectedJob, setSelectedJob] = useState(null);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [reportJobTarget, setReportJobTarget] = useState(null);
  const [toast, setToast] = useState(null);

  // Global search & filter state so Voice Assistant can also drive listings
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANG, JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOCATION, JSON.stringify(location));
  }, [location]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPLIED, JSON.stringify(appliedJobIds));
  }, [appliedJobIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REPORTED, JSON.stringify(reportedJobs));
  }, [reportedJobs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(workerProfile));
  }, [workerProfile]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPS, JSON.stringify(employerApps));
  }, [employerApps]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  const toggleSaveJob = (jobId) => {
    setSavedJobIds((prev) => {
      const exists = prev.includes(jobId);
      const next = exists ? prev.filter((id) => id !== jobId) : [...prev, jobId];
      showToast(exists ? 'Removed from saved jobs' : 'Job saved!');
      return next;
    });
  };

  const applyToJob = (job) => {
    if (appliedJobIds.includes(job.id)) {
      showToast('You have already shown interest in this job');
      return;
    }
    setAppliedJobIds((prev) => [...prev, job.id]);
    const newApp = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      workerName: workerProfile.name || 'Local Worker',
      skills: workerProfile.skills.length ? workerProfile.skills : [job.category],
      experience: workerProfile.experience || '2 years',
      distanceKm: job.distanceKm,
      rating: 4.7,
      expectedWage: workerProfile.expectedWage || job.wage,
      phone: workerProfile.phone || '9880123456',
      status: 'Interested',
      appliedAt: 'Just now',
    };
    setEmployerApps((prev) => [newApp, ...prev]);
    showToast('Interest sent! You can also call or WhatsApp directly.');
  };

  const postNewJob = (jobData) => {
    const newJob = {
      id: `job-${Date.now()}`,
      title: jobData.title.trim(),
      category: jobData.category,
      employerName: jobData.employerName?.trim() || 'Local Employer',
      verified: true,
      wage: Number(jobData.wage),
      wageType: jobData.wageType,
      location: jobData.location.trim(),
      distanceKm: Number((Math.random() * 2.2 + 0.5).toFixed(1)),
      skills: [jobData.category.charAt(0).toUpperCase() + jobData.category.slice(1)],
      workingHours: jobData.workingHours.trim() || '9:00 AM – 5:30 PM',
      jobDate: jobData.jobDate || 'Today / Tomorrow',
      workersNeeded: Number(jobData.workersNeeded || 1),
      postedTime: 'Just now',
      rating: 4.8,
      ratingCount: 1,
      phone: jobData.phone.trim(),
      description: jobData.description.trim(),
      lat: 15.3647 + (Math.random() - 0.5) * 0.03,
      lng: 75.124 + (Math.random() - 0.5) * 0.03,
      isEmployerMine: true,
    };
    setJobs((prev) => [newJob, ...prev]);
    showToast('Job posted! Now visible to nearby workers.');
    return newJob;
  };

  const reportJob = (jobId, reason) => {
    setReportedJobs((prev) => [...prev, { jobId, reason, at: new Date().toISOString() }]);
    setReportJobTarget(null);
    showToast('Thank you. Report submitted for safety review.');
  };

  const updateApplicationStatus = (appId, status) => {
    setEmployerApps((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, status } : app))
    );
    showToast(`Worker marked as ${status}`);
  };

  const t = translations[language] || translations.en;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        location,
        setLocation,
        jobs,
        savedJobIds,
        appliedJobIds,
        reportedJobs,
        workerProfile,
        setWorkerProfile,
        employerApps,
        selectedJob,
        setSelectedJob,
        voiceModalOpen,
        setVoiceModalOpen,
        reportJobTarget,
        setReportJobTarget,
        toast,
        showToast,
        toggleSaveJob,
        applyToJob,
        postNewJob,
        reportJob,
        updateApplicationStatus,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
