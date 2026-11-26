import React from 'react';
import { ShieldCheck, MapPin, IndianRupee } from 'lucide-react';

export default function HeroIllustration() {
  return (
    <div className="relative bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 shadow-sm overflow-hidden">
      {/* Subtle warm backdrop */}
      <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-green-50 pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-orange-50 pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Clean SVG Scene of Local Workers */}
        <svg
          viewBox="0 0 420 220"
          className="w-full h-auto rounded-2xl bg-[#FAF9F6] border border-stone-100"
          role="img"
          aria-label="Illustration of local workers in Hubballi finding nearby jobs"
        >
          {/* Sky & Sun */}
          <circle cx="355" cy="48" r="24" fill="#FDE68A" />
          <path d="M0 175 Q120 150 220 170 T420 165 L420 220 L0 220 Z" fill="#DCFCE7" />

          {/* Simple local buildings */}
          <rect x="28" y="96" width="58" height="80" rx="6" fill="#E7E5E0" />
          <rect x="38" y="110" width="14" height="16" rx="2" fill="#FFFFFF" />
          <rect x="60" y="110" width="14" height="16" rx="2" fill="#FFFFFF" />
          <rect x="330" y="88" width="64" height="86" rx="6" fill="#E7E5E0" />
          <rect x="342" y="104" width="16" height="16" rx="2" fill="#FFFFFF" />
          <rect x="366" y="104" width="16" height="16" rx="2" fill="#FFFFFF" />

          {/* Worker 1 (Left - Electrician/Technician in Green Vest) */}
          <circle cx="135" cy="95" r="18" fill="#8D5524" />
          <path d="M117 92 C117 75, 153 75, 153 92 Z" fill="#F59E0B" />
          <rect x="113" y="116" width="44" height="58" rx="14" fill="#14532D" />
          <rect x="125" y="116" width="20" height="58" fill="#166534" />
          {/* Wrench / Tool */}
          <rect x="160" y="128" width="8" height="32" rx="4" fill="#57534E" />

          {/* Worker 2 (Center - Mason/Helper with Helmet) */}
          <circle cx="215" cy="86" r="20" fill="#A5694F" />
          <path d="M194 82 C194 63, 236 63, 236 82 Z" fill="#EA580C" />
          <rect x="190" y="109" width="50" height="66" rx="16" fill="#1E3A8A" />
          <rect x="200" y="115" width="30" height="45" rx="6" fill="#F59E0B" opacity="0.9" />

          {/* Worker 3 (Right - Housekeeping/Painter) */}
          <circle cx="290" cy="96" r="17" fill="#9C6644" />
          <path d="M273 94 C273 78, 307 78, 307 94 Z" fill="#1C1917" />
          <rect x="270" y="116" width="40" height="58" rx="14" fill="#0F766E" />
        </svg>

        {/* Live Trust Pills */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-2.5">
            <IndianRupee className="w-4 h-4 text-green-800 mx-auto mb-1" />
            <p className="text-xs font-extrabold text-green-950">₹500–₹950</p>
            <p className="text-[11px] text-stone-600">Clear Daily Pay</p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-2.5">
            <MapPin className="w-4 h-4 text-orange-700 mx-auto mb-1" />
            <p className="text-xs font-extrabold text-orange-950">0.8–4.8 km</p>
            <p className="text-[11px] text-stone-600">Near Your Home</p>
          </div>
          <div className="bg-stone-100 border border-stone-200 rounded-2xl p-2.5">
            <ShieldCheck className="w-4 h-4 text-green-800 mx-auto mb-1" />
            <p className="text-xs font-extrabold text-stone-900">100% Direct</p>
            <p className="text-[11px] text-stone-600">No Middlemen</p>
          </div>
        </div>
      </div>
    </div>
  );
}
