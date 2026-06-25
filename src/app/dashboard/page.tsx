'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getApplications, getLegalFormOrders, getDocuments } from '../../data/mockData';
import { generateBusinessSummaryPDF, generateLegalDocumentPDF } from '../../utils/pdf';
import { BusinessApplication, LegalFormOrder, Document } from '../../types';
import { 
  Building2, 
  FileText, 
  Download, 
  ExternalLink, 
  HelpCircle, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  FileCheck,
  ChevronRight,
  ShieldCheck,
  Mail
} from 'lucide-react';

const STATUS_STEPS = ['Submitted', 'Under Review', 'Filing In Progress', 'Completed'] as const;

export default function CustomerDashboard() {
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [applications, setApplications] = useState<BusinessApplication[]>([]);
  const [formOrders, setFormOrders] = useState<LegalFormOrder[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  
  const [expandedApp, setExpandedApp] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    
    // Load customer data
    const allApps = getApplications();
    const customerApps = allApps.filter(a => a.userId === user.id);

    const allOrders = getLegalFormOrders();
    const customerOrders = allOrders.filter(o => o.userId === user.id);

    const allDocs = getDocuments();
    const customerDocs = allDocs.filter(d => d.userId === user.id);

    setTimeout(() => {
      setApplications(customerApps);
      setFormOrders(customerOrders);
      setDocuments(customerDocs);
    }, 0);
  }, [user]);

  const handleDownloadSummary = (app: BusinessApplication) => {
    try {
      generateBusinessSummaryPDF(app);
      showToast(`Downloading summary for ${app.businessName}...`, 'success');
    } catch (err) {
      showToast('Error generating summary PDF', 'error');
    }
  };

  const handleDownloadDoc = (doc: Document) => {
    try {
      generateLegalDocumentPDF(doc.documentName.replace('.pdf', ''), doc.generatedContent);
      showToast(`Downloading ${doc.documentName}...`, 'success');
    } catch (err) {
      showToast('Error downloading document PDF', 'error');
    }
  };

  const getStatusColor = (status: BusinessApplication['status']) => {
    switch (status) {
      case 'Submitted': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'Under Review': return 'text-amber-700 bg-amber-50 border-amber-100';
      case 'Filing In Progress': return 'text-indigo-650 bg-indigo-50 border-indigo-100';
      case 'Completed': return 'text-yellow-700 bg-yellow-50 border-yellow-100';
      case 'Rejected': return 'text-red-700 bg-red-50 border-red-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const getStatusStepIndex = (status: BusinessApplication['status']) => {
    if (status === 'Rejected') return -1;
    return STATUS_STEPS.indexOf(status as typeof STATUS_STEPS[number]);
  };

  if (!user) {
    return (
      <div className="flex-grow bg-[#F9FAFB] py-20 flex items-center justify-center">
        <div className="text-center max-w-sm p-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <HelpCircle className="w-12 h-12 text-[#eab308] mx-auto mb-4" />
          <h2 className="text-lg font-bold font-headline text-[#000000]">Authentication Needed</h2>
          <p className="text-slate-500 text-xs mt-2 leading-relaxed">
            Please switch to the **Customer** role in the top navigation switcher to view this dashboard page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-[#F9FAFB] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-headline text-[#000000]">
              Welcome back, {user.name}
            </h1>
            <p className="text-slate-500 text-xs mt-1.5">
              Client Portal ID: <span className="font-mono text-[11px] font-bold text-slate-700">{user.id}</span>
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/register-business"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#000000] text-white hover:bg-[#1a1a1a] text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-[#eab308]" />
              <span>Register Another Business</span>
            </Link>
            <Link
              href="/legal-forms"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-slate-500" />
              <span>Compile Contract</span>
            </Link>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left / Center 2 Columns: Applications & Timelines */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Applications List */}
            <div>
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 px-1">
                Active Business Filings
              </h2>

              {applications.length > 0 ? (
                <div className="space-y-6">
                  {applications.map(app => {
                    const activeStepIdx = getStatusStepIndex(app.status);
                    const isExpanded = expandedApp === app.id;

                    return (
                      <div 
                        key={app.id} 
                        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-all"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
                          <div>
                            <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest">
                              {app.applicationId}
                            </span>
                            <h3 className="text-lg font-bold font-headline text-[#000000] mt-0.5">
                              {app.businessName}
                            </h3>
                            <div className="text-xs text-slate-500 mt-1">
                              {app.entityType} • {app.state}
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(app.status)}`}>
                              {app.status}
                            </span>
                            
                            <button
                              onClick={() => setExpandedApp(isExpanded ? null : app.id)}
                              className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
                            >
                              {isExpanded ? 'Hide Details' : 'View Details'}
                            </button>
                          </div>
                        </div>

                        {/* Status Stepper Timeline */}
                        {app.status !== 'Rejected' && (
                          <div className="my-8 px-2 sm:px-6">
                            <div className="relative flex items-center justify-between">
                              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />
                              <div 
                                className="absolute top-1/2 left-0 h-0.5 bg-yellow-500 -translate-y-1/2 -z-10 transition-all duration-500" 
                                style={{ width: `${activeStepIdx === 3 ? 100 : activeStepIdx * 33.3}%` }}
                              />
                              
                              {STATUS_STEPS.map((step, idx) => (
                                <div key={step} className="flex flex-col items-center">
                                  <div 
                                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                                      idx <= activeStepIdx
                                        ? 'bg-yellow-500 text-white scale-110 shadow-sm'
                                        : 'bg-white border-2 border-slate-200 text-slate-350'
                                    }`}
                                  >
                                    {idx <= activeStepIdx ? (
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                    ) : (
                                      <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                    )}
                                  </div>
                                  <span className={`text-[9px] font-bold mt-2 uppercase tracking-wider ${
                                    idx <= activeStepIdx ? 'text-[#000000] font-semibold' : 'text-slate-400'
                                  }`}>
                                    {step === 'Under Review' ? 'Admin Review' : step}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Expanded Details Section */}
                        {isExpanded && (
                          <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600 animate-in fade-in duration-300">
                            <div>
                              <h4 className="font-bold text-[#000000] uppercase tracking-wider mb-2">Business Details</h4>
                              <div className="space-y-1.5">
                                <p><span className="text-slate-400">Office Email:</span> {app.businessEmail}</p>
                                <p><span className="text-slate-400">Office Phone:</span> {app.businessPhone}</p>
                                <p><span className="text-slate-400">Office Address:</span> {app.businessAddress}</p>
                                <p><span className="text-slate-400">Purpose:</span> {app.businessPurpose}</p>
                              </div>
                              
                              <h4 className="font-bold text-[#000000] uppercase tracking-wider mt-4 mb-2">Filing Fees</h4>
                              <div className="space-y-1.5">
                                <p><span className="text-slate-400">Platform Fee:</span> ${app.platformFee}</p>
                                <p><span className="text-slate-400">State Filing Fee:</span> ${app.stateFilingFee}</p>
                                <p><span className="text-slate-400">Total Charged:</span> <span className="font-bold text-[#eab308]">${app.totalEstimate}</span></p>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-bold text-[#000000] uppercase tracking-wider mb-2">Owners & Roles</h4>
                              <div className="space-y-2">
                                {app.owners.map((owner, oIdx) => (
                                  <div key={oIdx} className="p-2 rounded bg-slate-50 border border-slate-100">
                                    <p className="font-bold text-[#000000]">{owner.fullName} <span className="text-[10px] text-slate-400 font-normal">({owner.role})</span></p>
                                    <p className="text-slate-500 mt-0.5">{owner.ownershipPercentage}% Ownership • {owner.phone}</p>
                                  </div>
                                ))}
                              </div>

                              {app.adminNotes && (
                                <div className="mt-4 p-3 rounded-lg bg-amber-50/50 border border-amber-100 text-[11px]">
                                  <p className="font-bold text-amber-800 uppercase tracking-wider">Filing Operations Notes:</p>
                                  <p className="text-amber-900 mt-1 leading-relaxed">{app.adminNotes}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Card Actions Row */}
                        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                          <button
                            onClick={() => handleDownloadSummary(app)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#000000] transition-colors cursor-pointer"
                          >
                            <Download className="w-4 h-4 text-[#eab308]" />
                            <span>Download Filing Summary PDF</span>
                          </button>

                          <a
                            href={`mailto:support@avontium.com?subject=Support Request for Filing ${app.applicationId}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Contact Agent Support</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-white border border-slate-200 rounded-2xl p-6">
                  <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-sm font-bold text-slate-700 font-headline">No active registrations</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                    You have not registered any business entities yet.
                  </p>
                  <Link
                    href="/register-business"
                    className="mt-4 inline-block px-4 py-2 bg-[#000000] text-white hover:bg-[#1a1a1a] text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    Start Business Registration
                  </Link>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Generated Documents Library */}
          <div className="space-y-8">
            
            {/* Generated Docs */}
            <div>
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 px-1">
                Compiled Documents
              </h2>

              {documents.length > 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm divide-y divide-slate-100 overflow-hidden">
                  {documents.map(doc => (
                    <div key={doc.id} className="p-5 hover:bg-slate-50/50 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-yellow-50 text-[#eab308] mt-0.5">
                          <FileCheck className="w-4 h-4" />
                        </div>
                        <div className="flex-grow min-w-0">
                          <h4 className="text-xs font-bold text-[#000000] truncate" title={doc.documentName}>
                            {doc.documentName.replace('.pdf', '')}
                          </h4>
                          <p className="text-[10px] text-slate-400 mt-1">
                            Compiled on {new Date(doc.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-3">
                        <button
                          onClick={() => handleDownloadDoc(doc)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-[#000000] transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-[#eab308]" />
                          <span>Download PDF</span>
                        </button>

                        <Link
                          href={`/legal-forms/generated/${doc.id}`}
                          className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#eab308] hover:underline"
                        >
                          <span>Open Preview</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white border border-slate-200 rounded-2xl p-6">
                  <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-sm font-bold text-slate-700 font-headline">No generated forms</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                    Compile a legal template to see documents here.
                  </p>
                  <Link
                    href="/legal-forms"
                    className="mt-4 inline-block px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    Go to Forms Library
                  </Link>
                </div>
              )}
            </div>

            {/* Coming Soon roadmap alert */}
            <div className="rounded-2xl border border-[#eab308]/20 bg-yellow-500/5 p-6 space-y-3">
              <ShieldCheck className="w-5 h-5 text-[#eab308]" />
              <h3 className="text-sm font-bold font-headline text-[#000000]">
                Certified Filing Partner
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                In production, our platform connects directly to state business registries and certified lawyer databases to expedite filing turnaround times under 24 hours.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
