'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Scale, Menu, X, ShieldAlert, ArrowLeftRight, LogOut, ChevronDown } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, switchRole, logout } = useAuth();
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const handleRoleSwitch = (role: 'customer' | 'admin') => {
    switchRole(role);
    setShowRoleDropdown(false);
    showToast(`Switched to ${role === 'admin' ? 'Admin Manager' : 'Customer'} demo view`, 'info');
    if (role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/dashboard');
    }
  };

  const isAdminRoute = pathname.startsWith('/admin');

  const customerLinks = [
    { name: 'Register Business', href: '/register-business' },
    { name: 'Legal Forms', href: '/legal-forms' },
    { name: 'Will & Trust', href: '/will-trust' },
    { name: 'Attorneys', href: '/attorneys' },
  ];

  const adminLinks = [
    { name: 'Filing Queue', href: '/admin' },
  ];

  const navLinks = isAdminRoute ? adminLinks : customerLinks;

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 text-[#000000] font-headline font-bold text-xl tracking-tight">
              <div className="p-1.5 rounded-lg bg-[#000000] text-[#eab308]">
                <Scale className="w-5 h-5" />
              </div>
              <span>Avontium</span>
            </Link>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 uppercase tracking-widest border border-slate-200">
              POC Demo
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[#000000] ${
                  isActive(link.href) ? 'text-[#eab308] font-semibold' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {user && (
              <Link
                href={user.role === 'admin' ? '/admin' : '/dashboard'}
                className={`text-sm font-medium transition-colors hover:text-[#000000] ${
                  pathname.startsWith('/dashboard') || pathname.startsWith('/admin')
                    ? 'text-[#eab308] font-semibold'
                    : 'text-slate-600'
                }`}
              >
                {user.role === 'admin' ? 'Admin Portal' : 'My Dashboard'}
              </Link>
            )}
          </nav>

          {/* User Controls / Demo Switcher */}
          <div className="hidden md:flex items-center gap-3">
            {/* Demo Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#000000] text-white hover:bg-[#1a1a1a] transition-all shadow-sm cursor-pointer"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#eab308]" />
                <span>Role: {user?.role === 'admin' ? 'Admin' : 'Customer'}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {showRoleDropdown && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white p-1.5 shadow-xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2">
                  <div className="px-2.5 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Demo Mode Switcher
                  </div>
                  <button
                    onClick={() => handleRoleSwitch('customer')}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                      user?.role === 'customer'
                        ? 'bg-slate-50 text-[#eab308]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Customer Portal
                  </button>
                  <button
                    onClick={() => handleRoleSwitch('admin')}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                      user?.role === 'admin'
                        ? 'bg-slate-50 text-[#eab308]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Admin Backoffice
                  </button>
                </div>
              )}
            </div>

            {user && (
              <button
                onClick={() => {
                  logout();
                  showToast('Logged out of demo session', 'info');
                  router.push('/');
                }}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 transition-colors"
                title="Log Out"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-3">
            {/* Demo Switcher Quick Tap for Mobile */}
            <button
              onClick={() => handleRoleSwitch(user?.role === 'admin' ? 'customer' : 'admin')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#000000] text-white"
              title="Toggle demo view"
            >
              <ArrowLeftRight className="w-3 h-3 text-[#eab308]" />
              <span>{user?.role === 'admin' ? 'Admin' : 'Client'}</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 py-3 space-y-2 animate-in slide-in-from-top-5">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                isActive(link.href) ? 'bg-yellow-50 text-[#eab308]' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          {user && (
            <Link
              href={user.role === 'admin' ? '/admin' : '/dashboard'}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                pathname.startsWith('/dashboard') || pathname.startsWith('/admin')
                  ? 'bg-yellow-50 text-[#eab308]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {user.role === 'admin' ? 'Admin Portal' : 'My Dashboard'}
            </Link>
          )}
        </div>
      )}
    </header>
  );
};
