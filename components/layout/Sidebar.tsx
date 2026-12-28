'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  CarFront,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  History,
  LayoutDashboard,
  Plane,
  Settings,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import { computeDailyRoundProgress } from '@/lib/mock-data';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_SECTIONS = [
  {
    title: 'Daily Work',
    items: [
      { href: '/', label: 'Home Dashboard', icon: LayoutDashboard },
      { href: '/hub', label: '4×4 Daily Checklist', icon: CheckSquare },
      { href: '/ai-log', label: 'Quick AI Log', icon: Sparkles, badge: 'Fast' },
    ],
  },
  {
    title: 'Fleet & History',
    items: [
      { href: '/fleet', label: 'Vehicles & Captions', icon: CarFront },
      { href: '/history', label: 'All Post History', icon: History },
      { href: '/groups', label: 'FB Groups List', icon: Users },
    ],
  },
  {
    title: 'Boss & System',
    items: [
      { href: '/overall', label: 'Overall & Monthly', icon: BarChart3, badge: 'Meeting' },
      { href: '/reports', label: 'Daily Boss Report', icon: FileSpreadsheet },
      { href: '/settings', label: 'Settings & Sync', icon: Settings },
    ],
  },
];

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const { posts, selectedDate, firebaseConnected } = useDashboard();

  const dayPosts = posts.filter((p) => p.date === selectedDate);
  const progress = computeDailyRoundProgress(dayPosts);

  const renderNavContent = (isCompact: boolean) => (
    <div className="flex h-full flex-col bg-white border-r border-[#E2E8F0]">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-[#E2E8F0] px-4">
        <Link href="/" onClick={onCloseMobile} className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white shadow-xs">
            <Plane className="h-4.5 w-4.5 text-[#38BDF8]" />
          </div>
          {!isCompact && (
            <div className="min-w-0">
              <div className="truncate text-sm font-bold tracking-tight text-[#0F172A]">
                Citywide Travels
              </div>
              <div className="truncate text-[11px] font-medium text-slate-500">
                @CWTravels93 • MAN &amp; UK
              </div>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-md p-1 text-slate-500 hover:bg-slate-100 lg:hidden cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-slate-500 hover:bg-slate-100 hover:text-[#0F172A] cursor-pointer"
          title={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCompact ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Grouped Clear Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            {!isCompact && (
              <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {section.title}
              </div>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onCloseMobile}
                    title={isCompact ? item.label : undefined}
                    className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#1D4ED8]/8 text-[#1D4ED8] font-semibold ring-1 ring-[#1D4ED8]/15'
                        : 'text-slate-600 hover:bg-[#F4F6F9] hover:text-[#0F172A]'
                    } ${isCompact ? 'justify-center px-2' : ''}`}
                  >
                    <Icon
                      className={`h-4.5 w-4.5 shrink-0 transition-colors ${
                        isActive ? 'text-[#1D4ED8]' : 'text-slate-400 group-hover:text-[#0F172A]'
                      }`}
                    />
                    {!isCompact && (
                      <>
                        <span className="truncate flex-1">{item.label}</span>
                        {'badge' in item && item.badge && (
                          <span className="rounded-full bg-[#1D4ED8]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1D4ED8]">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom 4x4 Quota Card */}
      {!isCompact && (
        <div className="border-t border-[#E2E8F0] p-3.5">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0F172A]">Today&apos;s 4×4 Target</span>
              <span className="font-bold text-[#1D4ED8]">
                {progress.completedSlots} / 16
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  progress.completionPct >= 100 ? 'bg-[#10B981]' : 'bg-[#1D4ED8]'
                }`}
                style={{ width: `${progress.completionPct}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    firebaseConnected ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                  }`}
                />
                {firebaseConnected ? 'Firebase Live' : 'Local Sync'}
              </span>
              <span className="font-semibold text-slate-700">
                {progress.completedRounds}/4 Rounds
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside
        className={`hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block transition-all duration-200 ${
          collapsed ? 'lg:w-[74px]' : 'lg:w-64'
        }`}
      >
        {renderNavContent(collapsed)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0F172A]/30 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-68 max-w-[85vw] h-full shadow-xl">
            {renderNavContent(false)}
          </div>
        </div>
      )}
    </>
  );
}
