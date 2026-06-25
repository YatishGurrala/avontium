'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, FileText, CheckCircle2, ChevronRight } from 'lucide-react';

const CATEGORIES = ['All', 'Business Forms', 'Real Estate Forms', 'Employment Forms', 'Personal Legal Forms'] as const;

const FORM_TEMPLATES = [
  {
    id: 'operating_agreement',
    title: 'Operating Agreement',
    category: 'Business Forms',
    desc: 'Establish ownership percentages, voting rules, and management structure for LLC members.',
    active: true,
  },
  {
    id: 'nda',
    title: 'NDA Agreement',
    category: 'Business Forms',
    desc: 'Protect confidential company information, trade secrets, and proprietary data from unauthorized disclosure.',
    active: true,
  },
  {
    id: 'independent_contractor',
    title: 'Independent Contractor Agreement',
    category: 'Employment Forms',
    desc: 'Define work scope, payment milestones, and intellectual property ownership for contractors.',
    active: false,
  },
  {
    id: 'lease',
    title: 'Lease Agreement',
    category: 'Real Estate Forms',
    desc: 'Standard residential tenancy agreement detailing monthly rents, security deposits, and rules.',
    active: false,
  },
  {
    id: 'bill_of_sale',
    title: 'Bill of Sale',
    category: 'Personal Legal Forms',
    desc: 'Document the official transfer of ownership for vehicles, equipment, or personal property.',
    active: false,
  },
  {
    id: 'employment_agreement',
    title: 'Employment Agreement',
    category: 'Employment Forms',
    desc: 'Formal contract detailing roles, salaries, benefits, and standard workplace policies.',
    active: false,
  },
];

export default function LegalForms() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = FORM_TEMPLATES.filter(form => {
    const matchesCategory = selectedCategory === 'All' || form.category === selectedCategory;
    const matchesSearch = form.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          form.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex-grow bg-[#F9FAFB] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl text-left mb-12">
          <h1 className="text-3xl font-bold font-headline text-[#000000]">
            Legal Forms Library
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Instantly customize, generate, and download legally formatted contracts and corporate agreements.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 mb-10 border-b border-slate-200 pb-8">
          {/* Search bar */}
          <div className="relative flex-grow max-w-lg">
            <Search className="absolute left-4 top-1/2 w-4 h-4 text-slate-400 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search legal forms..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full min-h-[48px] pl-11 pr-4 rounded-xl border border-slate-200 bg-white focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#000000] border-[#000000] text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.length > 0 ? (
            filteredTemplates.map(form => (
              <div 
                key={form.id} 
                className={`flex flex-col p-6 rounded-2xl border bg-white shadow-sm transition-all relative overflow-hidden group ${
                  form.active 
                    ? 'border-slate-200 hover:shadow-md hover:border-slate-300' 
                    : 'border-slate-100 opacity-90'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#eab308] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded uppercase tracking-wider">
                    {form.category}
                  </span>
                  {form.active && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-yellow-700 bg-yellow-50 border border-yellow-100 px-2 py-0.5 rounded uppercase tracking-wider">
                      <CheckCircle2 className="w-3 h-3 text-yellow-500" />
                      <span>Ready to Compile</span>
                    </span>
                  )}
                </div>

                <h3 className={`text-lg font-bold font-headline mt-4 ${
                  form.active ? 'text-[#000000]' : 'text-slate-500'
                }`}>
                  {form.title}
                </h3>

                <p className="text-slate-500 text-xs mt-3 leading-relaxed flex-grow">
                  {form.desc}
                </p>

                {form.active ? (
                  <Link
                    href={`/legal-forms/create/${form.id}`}
                    className="mt-6 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-[#000000] text-white hover:bg-[#1a1a1a] font-semibold text-xs transition-all cursor-pointer"
                  >
                    <span>Create Form</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#eab308]" />
                  </Link>
                ) : (
                  <button
                    disabled
                    className="mt-6 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-400 font-semibold text-xs cursor-not-allowed"
                  >
                    <span>Coming in Phase 2</span>
                  </button>
                )}
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-16 bg-white border border-slate-100 rounded-2xl p-8">
              <div className="p-3 rounded-full bg-slate-50 text-slate-400 w-fit mx-auto mb-4">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-700 font-headline">No matching forms found</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                Try adjusting your search query or switching categories.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
