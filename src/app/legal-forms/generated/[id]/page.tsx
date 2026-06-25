'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../../context/AuthContext';
import { useToast } from '../../../../context/ToastContext';
import { getDocuments } from '../../../../data/mockData';
import { generateLegalDocumentPDF } from '../../../../utils/pdf';
import { 
  FileText, 
  Download, 
  ChevronRight, 
  ArrowLeft, 
  CheckCircle,
  FileCheck,
  LayoutDashboard
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function GeneratedDocument({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { showToast } = useToast();

  const documents = getDocuments();
  const doc = documents.find(d => d.id === id);

  if (!doc) {
    return (
      <div className="flex-grow flex items-center justify-center p-12">
        <div className="text-center">
          <FileText className="w-12 h-12 text-slate-350 mx-auto mb-4" />
          <h3 className="font-bold text-[#000000]">Document Not Found</h3>
          <p className="text-slate-400 text-xs mt-2">
            The document ID may be invalid or it has been deleted.
          </p>
          <Link href="/dashboard" className="mt-4 inline-block text-xs font-semibold text-[#eab308]">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    try {
      generateLegalDocumentPDF(doc.documentName.replace('.pdf', ''), doc.generatedContent);
      showToast('Downloading document PDF...', 'success');
    } catch (err) {
      showToast('Error generating PDF', 'error');
    }
  };

  return (
    <div className="flex-grow bg-[#F9FAFB] py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Nav */}
        <div className="flex items-center justify-between mb-8">
          <Link 
            href="/legal-forms"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Legal Library</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-yellow-50 text-yellow-700 border border-yellow-100">
            <CheckCircle className="w-3.5 h-3.5 text-yellow-500" />
            <span>Document Compiled</span>
          </span>
        </div>

        {/* Success Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm mb-8">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-yellow-50 text-[#eab308]">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-headline text-[#000000]">
                Your Document is Ready
              </h1>
              <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
                We have generated **{doc.documentName.replace('.pdf', '')}** and saved a copy to your client dashboard records. You can review the contract text below and download a certified print PDF copy.
              </p>
              <div className="text-[10px] text-slate-400 font-medium mt-2">
                Compiled on: {new Date(doc.createdAt).toLocaleDateString()} at {new Date(doc.createdAt).toLocaleTimeString()}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-4">
            <button
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-600 hover:bg-yellow-700 text-white font-bold text-xs transition-all shadow-md cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF Document</span>
            </button>

            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#000000] hover:bg-[#1a1a1a] text-white font-semibold text-xs transition-all cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 text-[#eab308]" />
              <span>Go to Dashboard</span>
            </Link>
          </div>
        </div>

        {/* Scrolling Preview Container */}
        <div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 px-2">
            Document Content Preview
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 shadow-sm font-mono text-[11px] text-slate-700 leading-relaxed whitespace-pre-wrap select-none relative max-h-[500px] overflow-y-auto">
            
            {/* Draft watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
              <span className="text-slate-100/40 text-7xl font-headline font-bold uppercase tracking-widest transform -rotate-45 select-none">
                COMPILED POC
              </span>
            </div>

            {doc.generatedContent}
          </div>
        </div>

      </div>
    </div>
  );
}
