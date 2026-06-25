'use client';

import React, { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../../context/AuthContext';
import { useToast } from '../../../../context/ToastContext';
import { saveLegalFormOrder, saveDocument } from '../../../../data/mockData';
import { ChevronLeft, FileCheck, Sparkles, Scale, Info } from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ formId: string }>;
}

export default function FormBuilder({ params }: PageProps) {
  const { formId } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { showToast } = useToast();

  // General Fields State
  const [effectiveDate, setEffectiveDate] = useState(new Date().toISOString().split('T')[0]);

  // Operating Agreement Fields State
  const [companyName, setCompanyName] = useState('');
  const [state, setState] = useState<'North Carolina' | 'Texas' | 'New York'>('Texas');
  const [membersText, setMembersText] = useState('');
  const [managementType, setManagementType] = useState<'Member-managed' | 'Manager-managed'>('Member-managed');

  // NDA Fields State
  const [disclosingParty, setDisclosingParty] = useState('');
  const [receivingParty, setReceivingParty] = useState('');
  const [governingState, setGoverningState] = useState<'North Carolina' | 'Texas' | 'New York'>('Texas');
  const [ndaTerm, setNdaTerm] = useState<'1 Year' | '2 Years' | '5 Years'>('2 Years');

  // Live Compiled Legal Text Generator
  const generateLegalText = () => {
    if (formId === 'operating_agreement') {
      const formattedCompany = companyName.trim() ? companyName.trim() : '[COMPANY NAME LLC]';
      const formattedState = state;
      const formattedMembers = membersText.trim() ? membersText.trim() : '[MEMBER NAMES & PERCENTAGES]';
      const formattedManager = managementType === 'Manager-managed' 
        ? 'designated Manager(s)' 
        : 'Members directly';

      return `LIMITED LIABILITY COMPANY OPERATING AGREEMENT
FOR
${formattedCompany.toUpperCase()}

This Limited Liability Company Operating Agreement (the "Agreement") is entered into and made effective as of ${effectiveDate}, by and among the members: ${formattedMembers} (collectively, the "Members").

WHEREAS, the Members have formed a Limited Liability Company under the statutes and regulations of the State of ${formattedState}, and desire to set forth the governance, capital structures, and operating rules of the company.

NOW, THEREFORE, the Members agree as follows:

1. FORMATION & NAME. The Members hereby form a Limited Liability Company named "${formattedCompany}" pursuant to the laws of the State of ${formattedState}.

2. PURPOSE. The purpose of the Company is to engage in any lawful business activity for which a limited liability company may be organized under the laws of the State of ${formattedState}.

3. MANAGEMENT. The management and operations of the Company shall be ${managementType}. Accordingly, the company shall be governed and run by the ${formattedManager} in accordance with voting shares.

4. CAPITAL CONTRIBUTIONS & SHARES. Members shall contribute capital and own membership shares as set forth in the schedules of this agreement. Profits and losses shall be allocated accordingly.

5. DISSOLUTION. The Company shall dissolve only upon the unanimous consent of all Members or in accordance with state statute.

6. GOVERNING LAW. This Agreement shall be governed by, and construed in accordance with, the laws of the State of ${formattedState}.

IN WITNESS WHEREOF, the Members have executed this Operating Agreement as of the date first written above.

--------------------------------------------------
DISCLAIMER: This document is generated for POC/demo purposes only and is not legal advice.`;
    } else {
      const formattedDisclosing = disclosingParty.trim() ? disclosingParty.trim() : '[DISCLOSING PARTY]';
      const formattedReceiving = receivingParty.trim() ? receivingParty.trim() : '[RECEIVING PARTY]';

      return `MUTUAL NON-DISCLOSURE AGREEMENT
BETWEEN
${formattedDisclosing.toUpperCase()}
AND
${formattedReceiving.toUpperCase()}

This Mutual Non-Disclosure Agreement (the "Agreement") is entered into and made effective as of ${effectiveDate} (the "Effective Date"), by and between ${formattedDisclosing} and ${formattedReceiving} (collectively, the "Parties").

1. PURPOSE. The Parties wish to explore a potential business relationship of mutual interest and, in connection with this exploration, may disclose certain proprietary and confidential information.

2. CONFIDENTIAL INFORMATION. "Confidential Information" means any proprietary information, technical data, trade secrets, or know-how disclosed by one party to the other, either directly or indirectly, in writing or orally.

3. OBLIGATION OF NON-DISCLOSURE. Each party agrees to hold the other's Confidential Information in strict confidence and to take all reasonable precautions to prevent any unauthorized disclosure or use thereof.

4. TERM. The term of this Agreement and the obligation of non-disclosure shall remain in effect for a period of ${ndaTerm} from the Effective Date.

5. GOVERNING LAW. This Agreement shall be governed by, and construed in accordance with, the laws of the State of ${governingState}.

IN WITNESS WHEREOF, the Parties have executed this Mutual Non-Disclosure Agreement as of the Effective Date.

--------------------------------------------------
DISCLAIMER: This document is generated for POC/demo purposes only and is not legal advice.`;
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      showToast('Please set your user demo role in the navigation bar to proceed.', 'error');
      return;
    }

    if (formId === 'operating_agreement') {
      if (!companyName.trim()) {
        showToast('Please enter a company name', 'error');
        return;
      }
      if (!membersText.trim()) {
        showToast('Please enter member names and percentages', 'error');
        return;
      }

      try {
        const generatedContent = generateLegalText();
        const formTitle = `Operating Agreement (${companyName})`;

        const order = saveLegalFormOrder({
          userId: user.id,
          formType: 'operating_agreement',
          formTitle,
          formData: {
            companyName,
            state,
            members: membersText,
            managementType,
            effectiveDate,
          },
          documentStatus: 'Ready',
        });

        const docName = `Operating Agreement - ${companyName}.pdf`;
        const document = saveDocument({
          userId: user.id,
          relatedType: 'legal_form',
          relatedId: order.id,
          documentName: docName,
          generatedContent,
        });

        showToast('Operating Agreement generated successfully!', 'success');
        router.push(`/legal-forms/generated/${document.id}`);
      } catch (err) {
        showToast('Error compiling form', 'error');
      }
    } else if (formId === 'nda') {
      if (!disclosingParty.trim()) {
        showToast('Please enter a disclosing party name', 'error');
        return;
      }
      if (!receivingParty.trim()) {
        showToast('Please enter a receiving party name', 'error');
        return;
      }

      try {
        const generatedContent = generateLegalText();
        const formTitle = `NDA (${disclosingParty} & ${receivingParty})`;

        const order = saveLegalFormOrder({
          userId: user.id,
          formType: 'nda',
          formTitle,
          formData: {
            disclosingParty,
            receivingParty,
            governingState,
            ndaTerm,
            effectiveDate,
          },
          documentStatus: 'Ready',
        });

        const docName = `NDA - ${disclosingParty.replace(/\s+/g, '_')}_and_${receivingParty.replace(/\s+/g, '_')}.pdf`;
        const document = saveDocument({
          userId: user.id,
          relatedType: 'legal_form',
          relatedId: order.id,
          documentName: docName,
          generatedContent,
        });

        showToast('NDA Agreement generated successfully!', 'success');
        router.push(`/legal-forms/generated/${document.id}`);
      } catch (err) {
        showToast('Error compiling form', 'error');
      }
    }
  };

  // Check formId support
  if (formId !== 'operating_agreement' && formId !== 'nda') {
    return (
      <div className="flex-grow flex items-center justify-center p-12">
        <div className="text-center max-w-sm">
          <Scale className="w-12 h-12 mx-auto text-slate-400 mb-4" />
          <h3 className="font-bold text-slate-700 font-headline">Template Unavailable</h3>
          <p className="text-xs text-slate-400 mt-2">
            Only the Operating Agreement and NDA builders are active in this phase of the POC.
          </p>
          <Link href="/legal-forms" className="mt-4 inline-block text-xs font-semibold text-[#eab308]">
            Go back to Library
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-[#F9FAFB] flex flex-col">
      {/* Sub Header */}
      <div className="border-b border-slate-200 bg-white py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link 
            href="/legal-forms"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-700"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Library</span>
          </Link>
          <h1 className="text-sm font-extrabold text-[#000000] font-headline uppercase tracking-wider">
            {formId === 'operating_agreement' ? 'Operating Agreement Builder' : 'NDA Compiler'}
          </h1>
          <div className="w-12" /> {/* spacer */}
        </div>
      </div>

      {/* Split Pane Editor */}
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left Pane - Inputs Form */}
        <div className="p-8 border-r border-slate-200 bg-white overflow-y-auto max-h-[calc(100vh-130px)]">
          <div className="max-w-md mx-auto space-y-6">
            <div>
              <h2 className="text-lg font-bold font-headline text-[#000000]">
                Contract Questionnaire
              </h2>
              <p className="text-slate-500 text-xs mt-1">
                Fill out the specifications below to compile your document.
              </p>
            </div>

            <form onSubmit={handleGenerate} className="space-y-5">
              
              {/* OPERATING AGREEMENT FIELDS */}
              {formId === 'operating_agreement' && (
                <>
                  <div className="form-group">
                    <label htmlFor="comp-name" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                      Company Name (LLC)
                    </label>
                    <input
                      id="comp-name"
                      type="text"
                      required
                      placeholder="e.g. NovaTech Consulting LLC"
                      value={companyName}
                      onChange={e => setCompanyName(e.target.value)}
                      className="w-full min-h-[44px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="form-group">
                    <label className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                      Filing State
                    </label>
                    <select
                      value={state}
                      onChange={e => setState(e.target.value as 'Texas' | 'North Carolina' | 'New York')}
                      className="w-full min-h-[44px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] outline-none text-sm transition-all"
                    >
                      <option value="Texas">Texas</option>
                      <option value="North Carolina">North Carolina</option>
                      <option value="New York">New York</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="members" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                      Members & Shares
                    </label>
                    <textarea
                      id="members"
                      required
                      rows={2}
                      placeholder="e.g. Jane Doe (70%), Robert Chen (30%)"
                      value={membersText}
                      onChange={e => setMembersText(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#000000] outline-none text-sm transition-all"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">
                      Specify full legal names and ownership percentages.
                    </p>
                  </div>

                  <div className="form-group">
                    <label className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                      Management Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {(['Member-managed', 'Manager-managed'] as const).map(type => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setManagementType(type)}
                          className={`p-3 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer ${
                            managementType === type
                              ? 'border-[#eab308] bg-yellow-500/10 text-[#000000]'
                              : 'border-slate-200 hover:bg-slate-50 text-slate-500'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* NDA FIELDS */}
              {formId === 'nda' && (
                <>
                  <div className="form-group">
                    <label htmlFor="disc-party" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                      Disclosing Party (Party A)
                    </label>
                    <input
                      id="disc-party"
                      type="text"
                      required
                      placeholder="Your Company Name"
                      value={disclosingParty}
                      onChange={e => setDisclosingParty(e.target.value)}
                      className="w-full min-h-[44px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="recv-party" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                      Receiving Party (Party B)
                    </label>
                    <input
                      id="recv-party"
                      type="text"
                      required
                      placeholder="Contractor or Partner Name"
                      value={receivingParty}
                      onChange={e => setReceivingParty(e.target.value)}
                      className="w-full min-h-[44px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="form-group">
                    <label className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                      Governing Law Jurisdiction State
                    </label>
                    <select
                      value={governingState}
                      onChange={e => setGoverningState(e.target.value as 'Texas' | 'North Carolina' | 'New York')}
                      className="w-full min-h-[44px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] outline-none text-sm transition-all"
                    >
                      <option value="Texas">Texas</option>
                      <option value="North Carolina">North Carolina</option>
                      <option value="New York">New York</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                      Obligation Non-Disclosure Term
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['1 Year', '2 Years', '5 Years'] as const).map(term => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setNdaTerm(term)}
                          className={`p-3 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                            ndaTerm === term
                              ? 'border-[#eab308] bg-yellow-500/10 text-[#000000]'
                              : 'border-slate-200 hover:bg-slate-50 text-slate-500'
                          }`}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Common Fields */}
              <div className="form-group">
                <label htmlFor="eff-date" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                  Effective Date
                </label>
                <input
                  id="eff-date"
                  type="date"
                  required
                  value={effectiveDate}
                  onChange={e => setEffectiveDate(e.target.value)}
                  className="w-full min-h-[44px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] outline-none text-sm transition-all"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-yellow-600 hover:bg-yellow-700 text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  <FileCheck className="w-4 h-4 text-white" />
                  <span>Generate Document</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Pane - Live Document Preview */}
        <div className="p-8 bg-slate-100 overflow-y-auto max-h-[calc(100vh-130px)] flex flex-col">
          <div className="max-w-2xl w-full mx-auto flex-grow flex flex-col">
            <div className="flex items-center gap-1.5 text-slate-500 mb-4 px-2">
              <Sparkles className="w-4 h-4 text-[#eab308]" />
              <span className="text-xs font-bold uppercase tracking-widest">Document Real-time Compiler</span>
            </div>

            {/* Document sheet */}
            <div className="flex-grow bg-white border border-slate-200 rounded-2xl shadow-sm p-8 sm:p-12 font-mono text-[11px] text-slate-700 leading-relaxed whitespace-pre-wrap select-none relative">
              
              {/* Draft overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
                <span className="text-slate-100/40 text-7xl font-headline font-bold uppercase tracking-widest transform -rotate-45 select-none">
                  DRAFT PREVIEW
                </span>
              </div>

              {generateLegalText()}
            </div>
            
            {/* POC Note */}
            <div className="mt-4 p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex gap-2.5 items-start text-[11px] text-slate-500">
              <Info className="w-4 h-4 text-[#eab308] flex-shrink-0 mt-0.5" />
              <span>
                Note: Document compiling is client-side in this POC. In production, this compiles secure server-side templates.
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
