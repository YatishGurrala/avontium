'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../../context/AuthContext';
import { useToast } from '../../../../context/ToastContext';
import { getApplications, updateApplicationStatus, saveDocument } from '../../../../data/mockData';
import { BusinessApplication } from '../../../../types';
import { 
  ChevronLeft, 
  User, 
  Building2, 
  Users, 
  ShieldAlert, 
  Save, 
  MessageSquare,
  FileUp,
  HelpCircle,
  Clock,
  BadgeInfo,
  CheckCircle2,
  FileText
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function AdminApplicationDetail({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [app, setApp] = useState<BusinessApplication | null>(null);
  
  // Admin Editing States
  const [status, setStatus] = useState<BusinessApplication['status']>('Submitted');
  const [notes, setNotes] = useState('');
  const [mockFileName, setMockFileName] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') return;

    const allApps = getApplications();
    const foundApp = allApps.find(a => a.id === id);
    if (foundApp) {
      setTimeout(() => {
        setApp(foundApp);
        setStatus(foundApp.status);
        setNotes(foundApp.adminNotes || '');
      }, 0);
    }
  }, [id, user]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!app) return;

    const updated = updateApplicationStatus(app.id, status, notes);
    if (updated) {
      setApp(updated);
      showToast(`Filing status successfully updated to: ${status}`, 'success');
    } else {
      showToast('Failed to save status updates', 'error');
    }
  };

  const handleMockUpload = () => {
    if (!app) return;
    
    // Simulate uploading a finalized document like "Articles of Incorporation"
    const docName = `Approved Articles of Incorporation - ${app.businessName}.pdf`;
    
    saveDocument({
      userId: app.userId, // Save for the customer user!
      relatedType: 'business_application',
      relatedId: app.id,
      documentName: docName,
      generatedContent: `State of ${app.state}
Office of the Secretary of State
CERTIFICATE OF FILING & CHARTER DOCUMENT

The Secretary of State hereby certifies that Articles of organization for ${app.businessName} were officially filed and processed on ${new Date().toLocaleDateString()}.
FILING ID: CHARTER-${Math.floor(100000 + Math.random() * 900000)}
STATUS: ACTIVE & COMPLETED.

DISCLAIMER: This document is generated for POC/demo purposes only and is not legal advice.`,
    });

    // Also auto-complete application
    updateApplicationStatus(app.id, 'Completed', 'Articles of Incorporation compiled and delivered to client dashboard.');
    setStatus('Completed');
    
    // Refresh app state
    const allApps = getApplications();
    const foundApp = allApps.find(a => a.id === id);
    if (foundApp) setApp(foundApp);

    setMockFileName(docName);
    showToast('Mock filing document compiled and delivered to client dashboard!', 'success');
  };

  const handleSendMessage = () => {
    showToast('Mock notification: Customer email notification dispatched!', 'info');
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="flex-grow bg-[#F9FAFB] py-20 flex items-center justify-center">
        <div className="text-center max-w-sm p-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <HelpCircle className="w-12 h-12 text-[#eab308] mx-auto mb-4" />
          <h2 className="text-lg font-bold font-headline text-[#000000]">Access Denied</h2>
          <p className="text-slate-500 text-xs mt-2 leading-relaxed">
            Please switch to the **Admin** role in the top navigation switcher to view this page.
          </p>
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="flex-grow flex items-center justify-center p-12">
        <div className="text-center">
          <Building2 className="w-12 h-12 text-slate-350 mx-auto mb-4" />
          <h3 className="font-bold text-[#000000]">Application Not Found</h3>
          <Link href="/admin" className="mt-4 inline-block text-xs font-semibold text-[#eab308]">
            Go back to queue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-[#F9FAFB] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link 
            href="/admin"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-700"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Queue</span>
          </Link>
        </div>

        {/* Title Block */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 border-b border-slate-200 pb-6">
          <div>
            <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest">
              {app.applicationId}
            </span>
            <h1 className="text-2xl font-bold font-headline text-[#000000] mt-0.5">
              Review: {app.businessName}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Filing state: {app.state} LLC • Submitted by Customer ID: {app.userId}
            </p>
          </div>
          <div className="text-[10px] text-slate-400 font-semibold bg-slate-100 border border-slate-200 rounded px-2.5 py-1">
            DEMO INSPECTOR
          </div>
        </div>

        {/* Split screen content layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Columns (Filing Details) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Business Info Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-sm font-bold text-[#000000] font-headline uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                <Building2 className="w-4 h-4 text-[#eab308]" />
                <span>1. Business Entity Details</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div>
                  <span className="text-slate-400 block uppercase tracking-wider font-semibold">Entity Type</span>
                  <span className="text-sm font-bold text-[#000000] block mt-1">{app.entityType}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase tracking-wider font-semibold">Filing State</span>
                  <span className="text-sm font-bold text-[#000000] block mt-1">{app.state}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-slate-400 block uppercase tracking-wider font-semibold">Office Address</span>
                  <span className="text-sm font-medium text-[#000000] block mt-1">{app.businessAddress}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase tracking-wider font-semibold">Business Email</span>
                  <span className="text-sm font-medium text-[#000000] block mt-1">{app.businessEmail}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase tracking-wider font-semibold">Business Phone</span>
                  <span className="text-sm font-medium text-[#000000] block mt-1">{app.businessPhone}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-slate-400 block uppercase tracking-wider font-semibold">Business Purpose</span>
                  <span className="text-xs text-slate-700 block mt-1 leading-relaxed">{app.businessPurpose}</span>
                </div>
              </div>
            </div>

            {/* Owners Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-sm font-bold text-[#000000] font-headline uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                <Users className="w-4 h-4 text-[#eab308]" />
                <span>2. Members & Ownership Schedule</span>
              </h2>

              <div className="space-y-4">
                {app.owners.map((owner, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200/50 pb-2 mb-2">
                      <span className="font-bold text-[#000000] text-sm">{owner.fullName}</span>
                      <span className="px-2 py-0.5 rounded bg-yellow-50 text-yellow-700 font-bold text-[10px]">
                        {owner.role} • {owner.ownershipPercentage}% Shares
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-slate-600 mt-2">
                      <p><span className="text-slate-400">Email:</span> {owner.email}</p>
                      <p><span className="text-slate-400">Phone:</span> {owner.phone}</p>
                      <p className="col-span-2"><span className="text-slate-400">Address:</span> {owner.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Registered Agent Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-sm font-bold text-[#000000] font-headline uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldAlert className="w-4 h-4 text-[#eab308]" />
                <span>3. Registered Agent Details</span>
              </h2>

              <div className="text-xs text-slate-700">
                {app.registeredAgentType === 'support' ? (
                  <div className="p-4 rounded-xl border border-yellow-100 bg-yellow-500/5 flex items-start gap-3">
                    <BadgeInfo className="w-5 h-5 text-[#eab308] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#000000]">Partner Agent Network Selected</p>
                      <p className="text-slate-500 mt-1">
                        Avontium operations will assign a certified corporate address in {app.state} upon final processing.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-slate-400 block font-semibold uppercase tracking-wider">Agent Name</span>
                      <span className="font-bold text-sm text-[#000000] block mt-1">{app.registeredAgentDetails.fullName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-semibold uppercase tracking-wider">ZIP Code</span>
                      <span className="font-bold text-sm text-[#000000] block mt-1">{app.registeredAgentDetails.zip}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-400 block font-semibold uppercase tracking-wider">Physical Address</span>
                      <span className="font-medium text-slate-700 block mt-1">
                        {app.registeredAgentDetails.address}, {app.registeredAgentDetails.city}, {app.registeredAgentDetails.state}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Column (Filing Actions Portal) */}
          <div className="space-y-8">
            
            {/* Admin Management Actions Panel */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold text-[#000000] font-headline uppercase tracking-wider mb-5">
                Process Filing
              </h3>

              <form onSubmit={handleSave} className="space-y-5">
                
                {/* Status selector */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Update Application Status
                  </label>
                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value as BusinessApplication['status'])}
                    className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 focus:border-[#000000] outline-none text-xs transition-all"
                  >
                    <option value="Submitted">Submitted</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Filing In Progress">Filing In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Rejected">Rejected / Needs Info</option>
                  </select>
                </div>

                {/* Operations Notes */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Internal Operations Notes
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Enter notes visible to client..."
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:border-[#000000] outline-none transition-all leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#000000] hover:bg-[#1a1a1a] text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4 text-[#eab308]" />
                  <span>Save Status & Notes</span>
                </button>
              </form>

              {/* Messaging & upload triggers */}
              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
                <button
                  onClick={handleSendMessage}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-slate-400" />
                  <span>Email Notification</span>
                </button>

                <button
                  onClick={handleMockUpload}
                  disabled={app.status === 'Completed'}
                  className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-white font-bold text-xs transition-all ${
                    app.status === 'Completed'
                      ? 'bg-slate-150 border border-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                      : 'bg-yellow-600 hover:bg-yellow-700 shadow-md cursor-pointer'
                  }`}
                >
                  <FileUp className="w-4 h-4" />
                  <span>Deliver Final Articles</span>
                </button>
              </div>

              {mockFileName && (
                <div className="mt-4 p-3 rounded-lg bg-yellow-50 border border-yellow-100 flex items-center gap-2 text-[10px] text-yellow-800 animate-in fade-in duration-300">
                  <CheckCircle2 className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                  <span className="truncate">{mockFileName}</span>
                </div>
              )}
            </div>

            {/* Billing Summary Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Filing Fees Paid
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Platform Fee:</span>
                  <span className="font-semibold text-[#000000]">${app.platformFee}</span>
                </div>
                <div className="flex justify-between text-slate-500 border-b border-slate-100 pb-2">
                  <span>State filing fee:</span>
                  <span className="font-semibold text-[#000000]">${app.stateFilingFee}</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-[#000000] pt-1">
                  <span>Total Paid:</span>
                  <span className="text-[#eab308]">${app.totalEstimate}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
