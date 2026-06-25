import React from 'react';
import { Scale } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#000000] text-slate-400 py-12 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Slogan */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-slate-800 text-[#eab308]">
              <Scale className="w-5 h-5" />
            </div>
            <span className="text-white font-headline font-bold text-lg">
              Avontium
            </span>
          </div>

          {/* Legal / POC Notice */}
          <div className="text-center md:text-right max-w-md">
            <p className="text-xs text-slate-500 font-medium">
              Disclaimer: Avontium is a proof-of-concept (POC) application built for demonstration purposes only.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Avontium. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition-colors">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition-colors">Demo Credits</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
