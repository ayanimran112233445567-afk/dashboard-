'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Cloud,
  CloudOff,
  Loader2,
  Lock,
  Menu,
  Moon,
  Plus,
  Search,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

export function TopHeader({ onOpenMobileMenu }: TopHeaderProps) {
  const router = useRouter();
  const {
    globalSearch,
    setGlobalSearch,
    todayDate,
    selectedDate,
    setSelectedDate,
    syncState,
    lastSavedAt,
    firebaseConnected,
    openCreateDrawer,
    userRole,
    isReadOnly,
    theme,
    toggleTheme,
    posts,
  } = useDashboard();

  const [notifOpen, setNotifOpen] = useState(false);

  const pendingToday = posts.filter(
    (p) => p.date === selectedDate && p.status !== 'Posted'
  );
  const postedToday = posts.filter(
    (p) => p.date === selectedDate && p.status === 'Posted'
  );

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && globalSearch.trim()) {
      router.push('/history');
    }
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white/95 px-4 sm:px-6 backdrop-blur-xs">
      {/* Left: Mobile Menu + Global Search */}
      <div className="flex items-center gap-3 flex-1 min-w-0 max-w-md">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        <div className="relative flex-1 min-w-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search posts, vehicles, routes, URLs..."
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
          />
        </div>
      </div>

      {/* Right: Cloud Badge, Date Picker, Notifications, + New Post, Admin Profile */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Live Cloud Auto-Save Status Badge */}
        <div
          className={`hidden xl:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
            syncState === 'saving'
              ? 'border-[#1D4ED8]/30 bg-[#1D4ED8]/5 text-[#1D4ED8]'
              : syncState === 'error'
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-[#10B981]/30 bg-[#10B981]/8 text-[#047857]'
          }`}
          title={
            firebaseConnected
              ? `Synced to Firebase Cloud Firestore at ${lastSavedAt}`
              : `Auto-saved locally (Cloud-ready) at ${lastSavedAt}`
          }
        >
          {syncState === 'saving' ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1D4ED8]" />
              <span>Saving to cloud...</span>
            </>
          ) : syncState === 'error' ? (
            <>
              <CloudOff className="h-3.5 w-3.5 text-red-600" />
              <span>Sync issue</span>
            </>
          ) : (
            <>
              <Cloud className="h-3.5 w-3.5 text-[#10B981]" />
              <span>All changes saved to cloud</span>
            </>
          )}
        </div>

        {/* Operational Date Picker + Quick Today Reset */}
        <div className="hidden md:flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5">
          <Calendar className="h-3.5 w-3.5 text-slate-500" />
          <input
            type="date"
            aria-label="Operational Date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent text-xs font-semibold text-[#0F172A] focus:outline-none cursor-pointer"
          />
          {selectedDate !== todayDate && (
            <button
              type="button"
              onClick={() => setSelectedDate(todayDate)}
              className="ml-1 rounded bg-[#1D4ED8] px-1.5 py-0.5 text-[10px] font-bold text-white hover:bg-[#1E40AF] cursor-pointer"
              title="Jump back to today"
            >
              Today
            </button>
          )}
        </div>

        {/* Dark / Light Mode Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50 hover:text-[#0F172A] cursor-pointer transition-colors"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-slate-600" />
          )}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50 hover:text-[#0F172A] cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {pendingToday.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F59E0B] px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {pendingToday.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setNotifOpen(false)}
              />
              <div className="absolute right-0 z-20 mt-2 w-80 rounded-xl border border-[#E2E8F0] bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                    Operational Alerts
                  </span>
                  <span className="rounded-full bg-[#F4F6F9] px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                    {selectedDate}
                  </span>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-[#E2E8F0]">
                  {pendingToday.length > 0 ? (
                    pendingToday.map((item) => (
                      <div key={item.id} className="px-4 py-3 hover:bg-[#F8FAFC]">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#0F172A]">
                            {item.platform}
                            {item.groupName ? ` — ${item.groupName}` : ''}
                          </span>
                          <span className="rounded bg-[#F59E0B]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#B45309]">
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 truncate">
                          {item.vehicle} • {item.routeOrLocation}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-5 text-center">
                      <CheckCircle2 className="mx-auto h-6 w-6 text-[#10B981]" />
                      <p className="mt-1.5 text-xs font-semibold text-[#0F172A]">
                        No pending drafts for {selectedDate}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {postedToday.length} posts already live today.
                      </p>
                    </div>
                  )}
                </div>
                <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 flex justify-between items-center rounded-b-xl">
                  <Link
                    href="/hub"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Open Daily Posting Hub →
                  </Link>
                  <span className="text-[11px] text-slate-400">Saved {lastSavedAt}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Quick + New Post CTA */}
        <button
          type="button"
          onClick={() => openCreateDrawer()}
          disabled={isReadOnly}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 sm:px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF] disabled:bg-slate-300 disabled:cursor-not-allowed cursor-pointer"
          title={isReadOnly ? 'Disabled in Read-Only Viewer mode' : 'Log a new social post'}
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Post</span>
        </button>

        {/* Admin Profile Badge */}
        <Link
          href="/settings"
          className="flex items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1 pl-1.5 pr-2.5 hover:bg-slate-100 transition-colors"
          title="Manage role & Firebase settings"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0F172A] text-[11px] font-bold text-white">
            CT
          </div>
          <div className="hidden sm:block text-left leading-tight">
            <div className="text-xs font-semibold text-[#0F172A]">Ops Desk</div>
            <div className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
              {isReadOnly ? (
                <>
                  <Lock className="h-2.5 w-2.5 text-[#F59E0B]" />
                  <span>Read-Only</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-2.5 w-2.5 text-[#10B981]" />
                  <span>{userRole}</span>
                </>
              )}
            </div>
          </div>
        </Link>
      </div>
    </header>
  );
}
