import React from 'react';
import { UserCheck, ShieldAlert, Award, ChevronRight } from 'lucide-react';

export default function AttorneysPreview() {
  const cards = [
    {
      title: 'Business Attorney',
      desc: 'Formulate structural agreements, resolve equity disputes, and secure compliance with state commerce commissions.',
    },
    {
      title: 'Estate Planning Attorney',
      desc: 'Professional document reviews of revocable trusts, complex wills, and inheritance tax reduction structures.',
    },
    {
      title: 'Contract Review',
      desc: 'Get direct advice from business attorneys before signing enterprise contracts, leases, or vendor documents.',
    },
    {
      title: 'Startup Legal Support',
      desc: 'From venture funding advisories to custom IP assignments, secure your startup legal foundation.',
    },
  ];

  return (
    <div className="flex-grow bg-[#F9FAFB] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-50 text-yellow-700 border border-yellow-100 mb-6">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Attorney Consultation Portal</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-headline text-[#000000]">
            Attorney Consultation
          </h1>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed max-w-xl">
            Connect users with legal professionals for consultation, document review, and business support. Direct chat integrations coming soon.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {cards.map((card, i) => (
            <div key={i} className="p-8 rounded-2xl border border-slate-200 bg-white shadow-sm opacity-85 relative">
              <div className="absolute top-4 right-4 px-2 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-500 border border-slate-200 uppercase tracking-wider">
                Coming Soon
              </div>
              <h3 className="text-lg font-bold font-headline text-slate-700">
                {card.title}
              </h3>
              <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                {card.desc}
              </p>
              <button
                disabled
                className="mt-6 inline-flex items-center justify-center gap-1 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-400 font-semibold text-xs cursor-not-allowed"
              >
                <span>Available in next phase</span>
              </button>
            </div>
          ))}
        </div>

        {/* Informational Panel */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-8 flex flex-col md:flex-row gap-6 items-start">
          <div className="p-3 rounded-xl bg-yellow-50 text-[#eab308] flex-shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#000000] font-headline">Certified Attorney Network</h4>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-2xl">
              We are finalizing partnerships with licensed attorneys across Texas, North Carolina, and New York. All lawyers will be bar-certified with minimum 5 years corporate law experience.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
