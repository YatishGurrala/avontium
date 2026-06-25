'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getApplications, getLegalFormOrders, getDocuments } from '../../data/mockData';
import { BusinessApplication, LegalFormOrder } from '../../types';
import { 
  ShieldAlert, 
  Building2, 
  FileCheck, 
  Clock, 
  ExternalLink,
  ChevronRight,
  ClipboardList,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [applications, setApplications] = useState<BusinessApplication[]>([]);
  const [ordersCount, setOrdersCount] = useState(0);
  const [pendingReviews, setPendingReviews] = useState(0);
  
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');

  useEffect(() => {
    if (!user || user.role !== 'admin') return;

    // Load data
    const allApps = getApplications();
    const count = getLegalFormOrders().length;
    const pending = allApps.filter(a => a.status === 'Submitted' || a.status === 'Under Review').length;

    setTimeout(() => {
      setApplications(allApps);
      setOrdersCount(count);
      setPendingReviews(pending);
    }, 0);
  }, [user]);

  const getStatusColor = (status: BusinessApplication['status']) => {
    switch (status) {
      case 'Submitted': return 'text-blue-700 bg-blue-50 border-blue-100';
      case 'Under Review': return 'text-amber-700 bg-amber-50 border-amber-100';
      case 'Filing In Progress': return 'text-indigo-700 bg-indigo-50 border-indigo-100';
      case 'Completed': return 'text-yellow-700 bg-yellow-50 border-yellow-100';
      case 'Rejected': return 'text-red-700 bg-red-50 border-red-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const filteredApplications = applications.filter(app => {
    return selectedStatusFilter === 'All' || app.status === selectedStatusFilter;
  });

  if (!user || user.role !== 'admin') {
    return (
      <div className="flex-grow bg-[#F9FAFB] py-20 flex items-center justify-center">
        <div className="text-center max-w-sm p-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <HelpCircle className="w-12 h-12 text-[#eab308] mx-auto mb-4" />
          <h2 className="text-lg font-bold font-headline text-[#000000]">Access Denied</h2>
          <p className="text-slate-500 text-xs mt-2 leading-relaxed">
            Please switch to the **Admin** role in the top navigation switcher to view this dashboard page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-[#F9FAFB] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold font-headline text-[#000000]">
            Operations Backoffice Portal
          </h1>
          <p className="text-slate-500 text-xs mt-1.5">
            Admin Agent: <span className="font-bold text-slate-700">{user.name}</span> (Role: Manager)
          </p>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          
          {/* Stat 1 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Total Filings</div>
              <div className="text-2xl font-bold text-[#000000] mt-1">{(1248 + applications.length).toLocaleString()}</div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Pending Reviews</div>
              <div className="text-2xl font-bold text-[#000000] mt-1">{(10 + pendingReviews).toLocaleString()}</div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 rounded-xl bg-yellow-50 text-[#eab308]">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Form Contracts</div>
              <div className="text-2xl font-bold text-[#000000] mt-1">{(3120 + ordersCount).toLocaleString()}</div>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-50 text-red-500">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Flagged / Rejections</div>
              <div className="text-2xl font-bold text-[#000000] mt-1">
                {(3 + applications.filter(a => a.status === 'Rejected').length).toLocaleString()}
              </div>
            </div>
          </div>

        </div>

        {/* Filters and Table Card */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          
          {/* Filter Bar */}
          <div className="p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-slate-400" />
              <h2 className="text-sm font-bold text-[#000000] font-headline uppercase tracking-wider">
                Registration Request Queue
              </h2>
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Submitted', 'Under Review', 'Filing In Progress', 'Completed', 'Rejected'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setSelectedStatusFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                    selectedStatusFilter === filter
                      ? 'bg-[#000000] border-[#000000] text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {filter === 'Under Review' ? 'Review' : filter}
                </button>
              ))}
            </div>
          </div>

          {/* Requests Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-150 text-[10px] font-bold text-slate-450 uppercase tracking-widest bg-slate-50/25">
                  <th className="py-4 px-6">App ID</th>
                  <th className="py-4 px-6">Business Name</th>
                  <th className="py-4 px-6">Jurisdiction</th>
                  <th className="py-4 px-6">Type</th>
                  <th className="py-4 px-6">Filing Status</th>
                  <th className="py-4 px-6">Date Submitted</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredApplications.length > 0 ? (
                  filteredApplications.map(app => (
                    <tr key={app.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="py-4.5 px-6 font-bold font-mono text-slate-500">
                        {app.applicationId}
                      </td>
                      <td className="py-4.5 px-6 font-bold text-[#000000]">
                        {app.businessName}
                      </td>
                      <td className="py-4.5 px-6 font-medium text-slate-600">
                        {app.state}
                      </td>
                      <td className="py-4.5 px-6 text-slate-500">
                        {app.entityType}
                      </td>
                      <td className="py-4.5 px-6">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getStatusColor(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="py-4.5 px-6 text-slate-400">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4.5 px-6 text-right">
                        <Link
                          href={`/admin/applications/${app.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 font-bold text-[10px] text-[#000000] transition-colors cursor-pointer"
                        >
                          <span>Review Application</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#eab308]" />
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-16 text-center text-slate-400">
                      <AlertCircle className="w-8 h-8 mx-auto text-slate-300 mb-3" />
                      <p className="font-semibold">No applications found matching filter criteria</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  );
}
