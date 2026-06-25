'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Building2, 
  FileText, 
  HeartHandshake, 
  ShieldCheck, 
  Sparkles, 
  FileCheck, 
  SearchCode, 
  CreditCard, 
  Clock, 
  ChevronRight, 
  UserCheck 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  const activeModules = [
    {
      title: 'Register Your Business',
      desc: 'Form your LLC or Corporation in North Carolina, Texas, or New York. Simple guided steps with expert platform review.',
      href: '/register-business',
      icon: Building2,
      active: true,
    },
    {
      title: 'Legal Forms',
      desc: 'Generate business contracts, NDA agreements, and contractor documents instantly with our live document compiler.',
      href: '/legal-forms',
      icon: FileText,
      active: true,
    },
  ];

  const comingSoonModules = [
    {
      title: 'Will & Trust',
      desc: 'Create secure estate planning documents, living trusts, and healthcare directives. Safeguard your family assets.',
      href: '/will-trust',
      icon: HeartHandshake,
      active: false,
    },
    {
      title: 'Attorney Consultation',
      desc: 'Connect directly with licensed attorneys for contract review, startup compliance, and personalized legal counsel.',
      href: '/attorneys',
      icon: UserCheck,
      active: false,
    },
  ];

  const trustFeatures = [
    {
      title: 'Guided Questionnaires',
      desc: 'Simple, conversational inputs designed to collect required legal info without jargon.',
      icon: Sparkles,
    },
    {
      title: 'Document Generation',
      desc: 'Live compilation technology formats your contracts instantly for download.',
      icon: FileCheck,
    },
    {
      title: 'Admin-Assisted Filing',
      desc: 'Every business registration is reviewed by our operations team before filing.',
      icon: ShieldCheck,
    },
    {
      title: 'Status Tracking',
      desc: 'Real-time dashboard timeline updates keep you informed at every milestone.',
      icon: Clock,
    },
    {
      title: 'Simulated Payments',
      desc: 'Test checkout experience mimicking Stripe test-mode for full verification.',
      icon: CreditCard,
    },
  ];

  return (
    <div className="flex-grow bg-[#F9FAFB]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32 border-b border-slate-100 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.04),transparent_50%)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-50 text-yellow-700 border border-yellow-100 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Modernizing Legal Technology</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline font-bold text-[#000000] tracking-tight leading-none">
              Start and manage your <br />
              <span className="text-[#eab308]">legal needs</span> in one place.
            </h1>
            
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Register your business, generate legal forms, and manage your legal requests through a simple guided platform.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link 
                href="/register-business"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#000000] text-white hover:bg-[#1a1a1a] font-medium text-sm transition-all shadow-md hover:shadow-lg shadow-[#000000]/10 cursor-pointer"
              >
                <span>Start Business Registration</span>
                <ChevronRight className="w-4 h-4 text-[#eab308]" />
              </Link>
              
              <Link 
                href="/legal-forms"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium text-sm transition-all shadow-sm cursor-pointer"
              >
                <span>Explore Legal Forms</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Grid Section */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-headline font-bold text-[#000000]">
            Select a service module to begin
          </h2>
          <p className="mt-2 text-slate-500 text-sm">
            Launch interactive tools or preview upcoming releases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Active Modules */}
          {activeModules.map((mod, i) => (
            <div 
              key={i}
              className="flex flex-col p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
              <div className="p-3 rounded-xl bg-slate-50 text-[#000000] w-fit group-hover:bg-yellow-50 group-hover:text-[#eab308] transition-colors">
                <mod.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-headline text-[#000000] mt-6 flex items-center gap-2">
                {mod.title}
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-yellow-50 text-yellow-700 border border-yellow-100 uppercase">
                  Active
                </span>
              </h3>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed flex-grow">
                {mod.desc}
              </p>
              <Link 
                href={mod.href}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#000000] hover:text-[#eab308] group/btn transition-colors cursor-pointer"
              >
                <span>Launch Questionnaire</span>
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform text-[#eab308]" />
              </Link>
            </div>
          ))}

          {/* Coming Soon Modules */}
          {comingSoonModules.map((mod, i) => (
            <div 
              key={i}
              className="flex flex-col p-8 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-none relative"
            >
              <div className="p-3 rounded-xl bg-slate-100 text-slate-400 w-fit">
                <mod.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-headline text-slate-500 mt-6 flex items-center gap-2">
                {mod.title}
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-500 uppercase">
                  Coming Soon
                </span>
              </h3>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed flex-grow">
                {mod.desc}
              </p>
              <Link
                href={mod.href}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-slate-600 group/btn transition-colors cursor-pointer"
              >
                <span>Preview Roadmap</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Features Grid */}
      <section className="py-20 bg-white border-t border-slate-150">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-headline font-bold text-[#000000] tracking-tight">
              Designed for Professional Precision
            </h2>
            <p className="mt-4 text-slate-500 text-sm">
              We combine guided step-by-step intelligence with manual backoffice compliance reviews to guarantee filing safety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {trustFeatures.map((feat, i) => (
              <div key={i} className="flex flex-col items-start p-4 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="p-2.5 rounded-lg bg-yellow-50 text-[#eab308] mb-4">
                  <feat.icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-[#000000] font-headline">{feat.title}</h4>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
