import React from 'react';
import { HeartHandshake, ShieldCheck, FileText, ChevronRight } from 'lucide-react';

export default function WillTrustPreview() {
  const cards = [
    {
      title: 'Last Will & Testament',
      desc: 'Formulate instructions for the distribution of your assets and nominate guardians for minor children.',
    },
    {
      title: 'Living Trust',
      desc: 'Protect family properties and assets from probate court procedures with a revocable trust container.',
    },
    {
      title: 'Power of Attorney',
      desc: 'Appoint trusted representatives to handle your business and financial assets in emergency situations.',
    },
    {
      title: 'Healthcare Directive',
      desc: 'Establish clear medical treatment directives and nominate agents for medical decisions.',
    },
  ];

  return (
    <div className="flex-grow bg-[#F9FAFB] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-50 text-yellow-700 border border-yellow-100 mb-6">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Estate Planning Roadmap</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-headline text-[#000000]">
            Will & Trust
          </h1>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed max-w-xl">
            Create estate planning documents through guided questionnaires. Safeguard your family assets and define distributions in a few minutes.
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
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#000000] font-headline">Secure Estate Encryption</h4>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-2xl">
              Our Will & Trust templates are currently undergoing comprehensive review by partner attorneys to ensure absolute adherence to state probate laws. Subscriptions will lock in custom phase-one rates.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
