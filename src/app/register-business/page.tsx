'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { saveApplication } from '../../data/mockData';
import { Owner, RegisteredAgentDetails } from '../../types';
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Trash2, 
  CreditCard, 
  FileText, 
  ShieldCheck, 
  BadgeInfo,
  Scale
} from 'lucide-react';

const STATES = [
  { name: 'North Carolina', fee: 125, code: 'NC' },
  { name: 'Texas', fee: 300, code: 'TX' },
  { name: 'New York', fee: 200, code: 'NY' },
] as const;

export default function RegisterBusiness() {
  const router = useRouter();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);

  // Form State
  const [state, setState] = useState<'North Carolina' | 'Texas' | 'New York'>('Texas');
  const [entityType, setEntityType] = useState<'LLC' | 'Corporation'>('LLC');
  const [businessName, setBusinessName] = useState('');
  const [businessPurpose, setBusinessPurpose] = useState('');
  const [alternateName, setAlternateName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');

  // Owners list state
  const [owners, setOwners] = useState<Owner[]>([
    {
      fullName: user?.name || 'Jane Doe',
      ownershipPercentage: 100,
      email: user?.email || 'customer@demo.com',
      phone: '512-555-0192',
      address: '1209 Cypress St, Austin, TX 78701',
      role: 'Manager',
    }
  ]);

  // Registered Agent choice state
  const [agentType, setAgentType] = useState<'own' | 'support'>('support');
  const [agentDetails, setAgentDetails] = useState<RegisteredAgentDetails>({
    fullName: '',
    address: '',
    city: '',
    state: 'TX',
    zip: '',
  });

  const stateFee = STATES.find(s => s.name === state)?.fee || 0;
  const platformFee = 299;
  const agentFee = agentType === 'support' ? 99 : 0;
  const totalFee = stateFee + platformFee + agentFee;

  const nextStep = () => {
    // Basic validations
    if (step === 1) {
      if (!businessName.trim()) {
        showToast('Please enter a business name', 'error');
        return;
      }
      if (!businessPurpose.trim()) {
        showToast('Please enter the business purpose', 'error');
        return;
      }
    } else if (step === 2) {
      if (!address.trim() || !city.trim() || !zip.trim() || !businessEmail.trim() || !businessPhone.trim()) {
        showToast('Please fill out all business details', 'error');
        return;
      }
    } else if (step === 3) {
      const totalPercentage = owners.reduce((acc, curr) => acc + curr.ownershipPercentage, 0);
      if (totalPercentage !== 100) {
        showToast(`Total ownership must equal 100% (currently ${totalPercentage}%)`, 'error');
        return;
      }
      for (const owner of owners) {
        if (!owner.fullName.trim() || !owner.email.trim() || !owner.phone.trim() || !owner.address.trim()) {
          showToast('Please complete all fields for all owners', 'error');
          return;
        }
      }
    } else if (step === 4) {
      if (agentType === 'own') {
        if (!agentDetails.fullName?.trim() || !agentDetails.address?.trim() || !agentDetails.city?.trim() || !agentDetails.zip?.trim()) {
          showToast('Please complete all registered agent details', 'error');
          return;
        }
      }
    }
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addOwner = () => {
    setOwners([
      ...owners,
      {
        fullName: '',
        ownershipPercentage: 0,
        email: '',
        phone: '',
        address: '',
        role: 'Member',
      }
    ]);
  };

  const removeOwner = (index: number) => {
    if (owners.length === 1) {
      showToast('At least one owner is required', 'error');
      return;
    }
    setOwners(owners.filter((_, i) => i !== index));
  };

  const handleOwnerChange = (index: number, field: keyof Owner, value: string | number) => {
    const updated = [...owners];
    updated[index] = {
      ...updated[index],
      [field]: value
    };
    setOwners(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      showToast('Please sign in or set user demo role in the navigation bar to submit', 'error');
      return;
    }

    try {
      saveApplication({
        userId: user.id,
        state,
        entityType,
        businessName,
        businessPurpose,
        businessAddress: `${address}, ${city}, ${state === 'North Carolina' ? 'NC' : state === 'Texas' ? 'TX' : 'NY'} ${zip}`,
        businessEmail,
        businessPhone,
        owners,
        registeredAgentType: agentType,
        registeredAgentDetails: agentType === 'own' ? agentDetails : {},
        platformFee,
        stateFilingFee: stateFee,
        agentFee,
        totalEstimate: totalFee,
      });

      showToast('Business Registration application submitted successfully!', 'success');
      router.push('/dashboard');
    } catch (err) {
      showToast('Submission failed. Please check inputs.', 'error');
    }
  };

  const stepsList = [
    { num: 1, label: 'Entity' },
    { num: 2, label: 'Details' },
    { num: 3, label: 'Owners' },
    { num: 4, label: 'Agent' },
    { num: 5, label: 'Review' },
  ];

  return (
    <div className="flex-grow bg-[#F9FAFB] py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold font-headline text-[#000000]">
            Register Your Business
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Establish your official LLC or Corporation in Texas, North Carolina, or New York.
          </p>
        </div>

        {/* Stepper Progress Bar */}
        <nav aria-label="Progress" className="mb-12">
          <ol className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 -z-10" />
            {stepsList.map(s => (
              <li key={s.num} className="relative z-10 flex flex-col items-center">
                <div 
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all border ${
                    s.num < step 
                      ? 'bg-yellow-500 border-yellow-500 text-white shadow-sm'
                      : s.num === step
                      ? 'bg-[#000000] border-[#000000] text-white shadow-md scale-110'
                      : 'bg-white border-slate-200 text-slate-400'
                  }`}
                >
                  {s.num < step ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className={`text-[10px] font-bold mt-2 uppercase tracking-wider ${
                  s.num === step ? 'text-[#000000] font-extrabold' : 'text-slate-400'
                }`}>
                  {s.label}
                </span>
              </li>
            ))}
          </ol>
        </nav>

        {/* Form Container */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          
          {/* STEP 1: State & Entity */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold font-headline text-[#000000] border-b border-slate-100 pb-3">
                Step 1: Choose State & Entity Type
              </h2>

              <div>
                <label className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-3">
                  Select Filing Jurisdiction State
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {STATES.map(s => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => setState(s.name)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        state === s.name
                          ? 'border-[#eab308] bg-yellow-500/10 text-[#000000] ring-2 ring-yellow-500/25'
                          : 'border-slate-200 hover:border-slate-350 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-500">{s.code}</div>
                      <div className="text-sm font-bold text-[#000000] mt-1">{s.name}</div>
                      <div className="text-xs font-semibold text-yellow-600 mt-2">${s.fee} filing fee</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-3">
                  Entity Type
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {(['LLC', 'Corporation'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEntityType(type)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        entityType === type
                          ? 'border-[#eab308] bg-yellow-500/10 text-[#000000] ring-2 ring-yellow-500/25'
                          : 'border-slate-200 hover:border-slate-350 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-sm font-bold text-[#000000]">{type}</div>
                      <div className="text-xs text-slate-500 mt-1">
                        {type === 'LLC' 
                          ? 'Flexible management structure, pass-through taxation, most popular for startups.' 
                          : 'Formal corporate setup, ideal for seeking venture capital, issuing shares.'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="biz-name" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                  Proposed Business Name
                </label>
                <input
                  id="biz-name"
                  type="text"
                  required
                  placeholder="e.g. NovaTech Consulting"
                  value={businessName}
                  onChange={e => setBusinessName(e.target.value)}
                  className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
                />
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Include correct entity suffixes if needed (e.g. LLC, L.L.C., Inc., Co.) depending on your state rule.
                </p>
              </div>

              <div className="form-group">
                <label htmlFor="biz-purpose" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                  Business Purpose
                </label>
                <textarea
                  id="biz-purpose"
                  required
                  rows={3}
                  placeholder="Briefly describe what your business will do..."
                  value={businessPurpose}
                  onChange={e => setBusinessPurpose(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Business Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold font-headline text-[#000000] border-b border-slate-100 pb-3">
                Step 2: Business Address & Contact Info
              </h2>

              <div className="form-group">
                <label htmlFor="alt-name" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                  Alternate / DBA Business Name (Optional)
                </label>
                <input
                  id="alt-name"
                  type="text"
                  placeholder="Optional alternate brand names"
                  value={alternateName}
                  onChange={e => setAlternateName(e.target.value)}
                  className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
                />
              </div>

              <div className="form-group">
                <label htmlFor="address" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                  Street Address
                </label>
                <input
                  id="address"
                  type="text"
                  required
                  placeholder="Office or primary business location"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label htmlFor="city" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    required
                    placeholder="Austin"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="zip" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                    ZIP Code
                  </label>
                  <input
                    id="zip"
                    type="text"
                    required
                    placeholder="78701"
                    value={zip}
                    onChange={e => setZip(e.target.value)}
                    className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label htmlFor="biz-email" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                    Official Business Email
                  </label>
                  <input
                    id="biz-email"
                    type="email"
                    required
                    placeholder="info@yourcompany.com"
                    value={businessEmail}
                    onChange={e => setBusinessEmail(e.target.value)}
                    className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="biz-phone" className="block text-xs font-bold text-[#000000] uppercase tracking-wider mb-2">
                    Business Phone
                  </label>
                  <input
                    id="biz-phone"
                    type="tel"
                    required
                    placeholder="512-555-0192"
                    value={businessPhone}
                    onChange={e => setBusinessPhone(e.target.value)}
                    className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#000000] focus:ring-2 focus:ring-slate-900/10 outline-none text-sm transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Owner Details */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-xl font-bold font-headline text-[#000000]">
                  Step 3: Owners & Stakeholders
                </h2>
                <button
                  type="button"
                  onClick={addOwner}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#000000] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-[#eab308]" />
                  <span>Add Owner</span>
                </button>
              </div>

              {owners.map((owner, index) => (
                <div key={index} className="p-6 rounded-xl border border-slate-100 bg-slate-50/50 space-y-4 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Owner #{index + 1}
                    </span>
                    {owners.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeOwner(index)}
                        className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-all cursor-pointer"
                        title="Remove Owner"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2 form-group">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Owner name"
                        value={owner.fullName}
                        onChange={e => handleOwnerChange(index, 'fullName', e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                      />
                    </div>
                    <div className="form-group">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        Share %
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        max="100"
                        placeholder="e.g. 50"
                        value={owner.ownershipPercentage || ''}
                        onChange={e => handleOwnerChange(index, 'ownershipPercentage', parseInt(e.target.value) || 0)}
                        className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="owner@email.com"
                        value={owner.email}
                        onChange={e => handleOwnerChange(index, 'email', e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                      />
                    </div>
                    <div className="form-group">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="512-555-0000"
                        value={owner.phone}
                        onChange={e => handleOwnerChange(index, 'phone', e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2 form-group">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Home or physical address"
                        value={owner.address}
                        onChange={e => handleOwnerChange(index, 'address', e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                      />
                    </div>
                    <div className="form-group">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        Designated Role
                      </label>
                      <select
                        value={owner.role}
                        onChange={e => handleOwnerChange(index, 'role', e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                      >
                        <option value="Member">Member</option>
                        <option value="Manager">Manager</option>
                        <option value="Officer">Officer</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 4: Registered Agent */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold font-headline text-[#000000] border-b border-slate-100 pb-3">
                Step 4: Registered Agent Setup
              </h2>

              <p className="text-slate-500 text-xs leading-relaxed">
                A registered agent is required by government rules to receive legal notices and lawsuits on behalf of the company.
              </p>

              <div className="grid grid-cols-1 gap-4">
                <button
                  type="button"
                  onClick={() => setAgentType('support')}
                  className={`p-5 rounded-xl border text-left transition-all ${
                    agentType === 'support'
                      ? 'border-[#eab308] bg-yellow-500/10 text-[#000000] ring-2 ring-yellow-500/25'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold text-sm">I need registered agent support (Recommended)</div>
                  <div className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Choose this if you want Avontium partners to supply a certified physical address in the state of {state} to handle all government correspondences.
                  </div>
                  <div className="mt-3 text-xs font-semibold text-yellow-600">
                    Partner service details can be connected in production.
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAgentType('own')}
                  className={`p-5 rounded-xl border text-left transition-all ${
                    agentType === 'own'
                      ? 'border-[#eab308] bg-yellow-500/10 text-[#000000] ring-2 ring-yellow-500/25'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold text-sm">Use my own registered agent</div>
                  <div className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Provide the name and physical location details of a resident or third party who will act as agent in {state}.
                  </div>
                </button>
              </div>

              {agentType === 'own' && (
                <div className="p-6 rounded-xl border border-slate-100 bg-slate-50/50 space-y-4 animate-in fade-in duration-300">
                  <div className="form-group">
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Agent Full Name / Corporate Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Legal Filers LLC or John Miller"
                      value={agentDetails.fullName || ''}
                      onChange={e => setAgentDetails({ ...agentDetails, fullName: e.target.value })}
                      className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="form-group">
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Street Address (Must be in {state})
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Physical address (no P.O. Box)"
                      value={agentDetails.address || ''}
                      onChange={e => setAgentDetails({ ...agentDetails, address: e.target.value })}
                      className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2 form-group">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="City name"
                        value={agentDetails.city || ''}
                        onChange={e => setAgentDetails({ ...agentDetails, city: e.target.value })}
                        className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                      />
                    </div>
                    <div className="form-group">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="ZIP"
                        value={agentDetails.zip || ''}
                        onChange={e => setAgentDetails({ ...agentDetails, zip: e.target.value })}
                        className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white focus:border-[#000000] outline-none text-sm transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 5: Review & Submit */}
          {step === 5 && (
            <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h2 className="text-xl font-bold font-headline text-[#000000] border-b border-slate-100 pb-3">
                  Step 5: Review & Finalize Submission
                </h2>

              </div>

              {/* Review Sections */}
              <div className="space-y-6">
                
                {/* 1. Entity */}
                <div className="p-5 rounded-xl border border-slate-100 space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    1. Jurisdiction & Structure
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-500">Selected State:</span>
                      <span className="font-bold text-[#000000] ml-2">{state}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Entity Type:</span>
                      <span className="font-bold text-[#000000] ml-2">{entityType}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-500">Business Name:</span>
                      <span className="font-bold text-[#000000] ml-2">{businessName}</span>
                    </div>
                  </div>
                </div>

                {/* 2. Details */}
                <div className="p-5 rounded-xl border border-slate-100 space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    2. Address & Contact
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="col-span-2">
                      <span className="text-slate-500">Office Location:</span>
                      <span className="font-medium text-[#000000] block mt-0.5">{address}, {city}, {zip}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Official Email:</span>
                      <span className="font-medium text-[#000000] block mt-0.5">{businessEmail}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Office Phone:</span>
                      <span className="font-medium text-[#000000] block mt-0.5">{businessPhone}</span>
                    </div>
                  </div>
                </div>

                {/* 3. Owners */}
                <div className="p-5 rounded-xl border border-slate-100 space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    3. Stakeholders / Members
                  </h3>
                  <div className="space-y-2.5">
                    {owners.map((own, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm border-b border-slate-50 pb-2 last:border-0 last:pb-0">
                        <div>
                          <span className="font-bold text-[#000000]">{own.fullName}</span>
                          <span className="text-xs text-slate-500 ml-2">({own.role})</span>
                        </div>
                        <span className="font-semibold text-yellow-600">{own.ownershipPercentage}% Shares</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Registered Agent */}
                <div className="p-5 rounded-xl border border-slate-100 space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    4. Registered Agent Choice
                  </h3>
                  <div className="text-sm">
                    {agentType === 'support' ? (
                      <div className="text-[#000000] font-semibold">
                        Avontium Partner Agent Support
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div>
                          <span className="text-slate-500 font-normal">Agent Name:</span>
                          <span className="font-bold text-[#000000] ml-2">{agentDetails.fullName}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">Agent Location:</span>
                          <span className="font-medium text-[#000000] block mt-0.5">{agentDetails.address}, {agentDetails.city}, {agentDetails.zip}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 5. Payments Cost breakdown */}
                <div className="p-6 rounded-xl border border-[#eab308]/20 bg-yellow-500/5 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Filing Fee Estimate
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Avontium Platform Service Fee</span>
                      <span className="font-semibold text-[#000000]">${platformFee}</span>
                    </div>
                    {agentType === 'support' && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Registered Agent Support Fee</span>
                        <span className="font-semibold text-[#000000]">$99</span>
                      </div>
                    )}
                    <div className="flex justify-between border-b border-slate-200/50 pb-2">
                      <span className="text-slate-500">{state} State Filing Fee</span>
                      <span className="font-semibold text-[#000000]">${stateFee}</span>
                    </div>
                    <div className="flex justify-between items-center text-base font-bold text-[#000000] pt-2">
                      <span>Total Estimate</span>
                      <span className="text-lg text-yellow-600">${totalFee}</span>
                    </div>
                  </div>

                  {/* Simulated Payment Card */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-slate-400" />
                    <div className="flex-grow">
                      <div className="text-xs font-bold text-slate-500">Stripe Payment Simulation</div>
                      <div className="text-xs text-slate-400 mt-0.5">Demo mode pre-configured card: **** **** **** 4242</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                      SANDBOX
                    </span>
                  </div>
                </div>

              </div>

              <div className="flex gap-4 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-grow inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-medium text-sm transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  className="flex-grow-[2] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-yellow-600 text-white hover:bg-yellow-700 font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  <span>Submit Application</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* Stepper Buttons for steps 1-4 */}
          {step < 5 && (
            <div className="flex gap-4 border-t border-slate-100 pt-6 mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-grow inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-medium text-sm transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              )}

              <button
                type="button"
                onClick={nextStep}
                className="flex-grow-[2] ml-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#000000] text-white hover:bg-[#1a1a1a] font-medium text-sm transition-all shadow-md cursor-pointer"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4 text-[#eab308]" />
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
