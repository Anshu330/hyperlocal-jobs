import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

// Custom crisp SVG marker icon so Vite asset bundling never breaks Leaflet pins
const createJobIcon = (wage) =>
  L.divIcon({
    className: 'custom-rozgar-pin',
    html: `<div style="background:#14532D;color:#fff;font-weight:800;font-size:12px;padding:4px 8px;border-radius:9999px;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.28);white-space:nowrap;">₹${wage}</div>`,
    iconSize: [60, 28],
    iconAnchor: [30, 14],
  });

export default function JobMap({ jobs }) {
  const { setSelectedJob, t } = useApp();

  if (!jobs || jobs.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-stone-200 p-8 text-center text-stone-600">
        {t.jobs.noJobs}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
      <div className="px-5 py-3.5 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-stone-800">
          <MapPin className="w-4 h-4 text-green-800" />
          <span>Hubballi–Dharwad Job Map ({jobs.length} nearby)</span>
        </div>
        <span className="text-xs text-stone-500">Tap any ₹ pin to preview & apply</span>
      </div>

      <div className="h-[420px] sm:h-[480px] w-full relative">
        <MapContainer
          center={[15.3647, 75.124]}
          zoom={13}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {jobs.map((job) => (
            <Marker
              key={job.id}
              position={[job.lat || 15.3647, job.lng || 75.124]}
              icon={createJobIcon(job.wage)}
            >
              <Popup>
                <div className="min-w-[190px] space-y-1.5 py-1">
                  <p className="font-extrabold text-stone-900 text-sm leading-snug m-0">
                    {job.title}
                  </p>
                  <p className="text-xs font-bold text-green-900 m-0">
                    ₹{job.wage} {job.wageType} • {job.distanceKm} km away
                  </p>
                  <p className="text-xs text-stone-600 m-0">{job.location}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedJob(job)}
                    className="mt-2 w-full py-1.5 px-3 rounded-lg bg-green-900 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>{t.jobs.viewJob}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
