'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CarFront,
  Check,
  CheckCircle2,
  Clock,
  History,
  Layers,
  MessageSquare,
  Plus,
  Rocket,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useDashboard } from '@/context/DashboardContext';
import {
  computeDailyRoundProgress,
  DAILY_ROUNDS,
  FLEET_VEHICLES,
  formatDateISO,
  FOUR_CHANNELS,
} from '@/lib/mock-data';
import { formatReadableDate, generateWhatsAppReport, MANAGER_NAME } from '@/lib/export-utils';
import { Platform, PostingRound } from '@/types/dashboard';
import { PlatformBadge } from '@/components/ui/PlatformBadge';

const PLATFORM_COLORS: Record<string, string> = {
  X: '#0F172A',
  TikTok: '#E11D48',
  Meta: '#1D4ED8',
  'Facebook Group': '#10B981',
};

export function ExecutiveOverview() {
  const {
    posts,
    todayDate,
    timeUntilMidnight,
    selectedDate,
    setSelectedDate,
    openCreateDrawer,
    openEditDrawer,
    logFullRound,
    addToast,
    isReadOnly,
  } = useDashboard();

  const yesterdayDate = useMemo(() => {
    const [y, m, d] = todayDate.split('-').map(Number);
    const dt = new Date(y, (m || 1) - 1, (d || 1) - 1);
    return formatDateISO(dt);
  }, [todayDate]);

  const isViewingToday = selectedDate === todayDate;

  const dayPosts = useMemo(
    () => posts.filter((p) => p.date === selectedDate),
    [posts, selectedDate]
  );

  const progress = useMemo(() => computeDailyRoundProgress(dayPosts), [dayPosts]);

  // Quick 1-Click Round Logger state
  const [selectedRound, setSelectedRound] = useState<PostingRound>(progress.nextRound);

  useEffect(() => {
    setSelectedRound(progress.nextRound);
  }, [selectedDate, progress.nextRound]);
  const [quickVehicle, setQuickVehicle] = useState<string>('Mercedes Vito');
  const [quickRoute, setQuickRoute] = useState<string>('Manchester Airport');
  const [quickUrl, setQuickUrl] = useState<string>('');
  const [quickFbCount, setQuickFbCount] = useState<number>(5);
  const [savingRound, setSavingRound] = useState(false);
  const [copiedBoss, setCopiedBoss] = useState(false);

  // Sync default next round when progress changes
  const activeRound: PostingRound = selectedRound;

  const stats = useMemo(() => {
    const allPosted = posts.filter((p) => p.status === 'Posted');
    const fleetNames = new Set(FLEET_VEHICLES.map((v) => v.name));
    const coveredVehicles = new Set(
      allPosted.filter((p) => fleetNames.has(p.vehicle)).map((p) => p.vehicle)
    );

    const platformBreakdown = FOUR_CHANNELS.map((ch) => ({
      name: ch.shortName,
      key: ch.platform,
      value: allPosted.filter((p) => p.platform === ch.platform).length,
      color: PLATFORM_COLORS[ch.platform],
    }));

    const [y, m, d] = selectedDate.split('-').map(Number);
    const anchor = new Date(y, (m || 1) - 1, d || 1);
    const shortWeekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const velocityData = Array.from({ length: 7 }, (_, idx) => {
      const dt = new Date(anchor);
      dt.setDate(anchor.getDate() - (6 - idx));
      const iso = formatDateISO(dt);
      const label = `${shortWeekdays[dt.getDay()]} ${dt.getDate()}`;
      const dayProg = computeDailyRoundProgress(posts.filter((p) => p.date === iso));
      return {
        label,
        'Completed Slots': dayProg.completedSlots,
        Target: 16,
      };
    });

    const featuredPost =
      dayPosts.find((p) => p.imageUrl) ||
      posts.find((p) => p.imageUrl) ||
      dayPosts[0] ||
      posts[0] ||
      null;

    const monthPrefix = selectedDate.slice(0, 7);
    const monthPosted = allPosted.filter((p) => p.date.startsWith(monthPrefix));
    const monthFbGroups = monthPosted.filter((p) => p.platform === 'Facebook Group').length;
    const activeDaysCount = new Set(monthPosted.map((p) => p.date)).size;
    const totalAllFbGroups = allPosted.filter((p) => p.platform === 'Facebook Group').length;
    const totalActiveDays = new Set(allPosted.map((p) => p.date)).size;

    // Yesterday's preserved work summary
    const yesterdayPosts = allPosted.filter((p) => p.date === yesterdayDate);
    const yesterdayProg = computeDailyRoundProgress(yesterdayPosts);

    return {
      coveredCount: coveredVehicles.size,
      totalFleetCount: FLEET_VEHICLES.length,
      platformBreakdown,
      totalAllPosted: allPosted.length,
      totalAllFbGroups,
      totalActiveDays,
      monthTotalPosts: monthPosted.length,
      monthFbGroups,
      activeDaysCount,
      yesterdayTotalPosts: yesterdayPosts.length,
      yesterdayFbGroups: yesterdayProg.totalFbGroupsPosted,
      yesterdaySlots: yesterdayProg.completedSlots,
      velocityData,
      featuredPost,
    };
  }, [posts, dayPosts, selectedDate, yesterdayDate]);

  const handleCopyBossWhatsApp = async () => {
    const text = generateWhatsAppReport(posts, selectedDate);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBoss(true);
      addToast({
        title: 'WhatsApp Report Copied',
        description: `Ready to paste and send to ${MANAGER_NAME}.`,
        variant: 'success',
      });
      setTimeout(() => setCopiedBoss(false), 2000);
    } catch {
      addToast({
        title: 'Open Boss Report page to copy',
        variant: 'info',
      });
    }
  };

  const handleQuickRoundSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly || savingRound) return;
    setSavingRound(true);
    await logFullRound({
      round: activeRound,
      vehicle: quickVehicle,
      routeOrLocation: quickRoute || 'Manchester Airport',
      postUrl: quickUrl,
      fbGroupCount: quickFbCount,
    });
    setQuickUrl('');
    // Auto-advance selector to next round if available
    if (activeRound < 4) {
      setSelectedRound((activeRound + 1) as PostingRound);
    }
    setSavingRound(false);
  };

  const handleCellClick = (round: PostingRound, platform: Platform) => {
    const existing = progress.matrix[round][platform];
    if (existing.length > 0) {
      openEditDrawer(existing[0]);
    } else if (!isReadOnly) {
      openCreateDrawer({
        date: selectedDate,
        round,
        platform,
        status: 'Posted',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. SUPER-CLEAR HERO PROGRESS BANNER */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8]/10 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                <Target className="h-3.5 w-3.5" />
                Daily Target: 4 Rounds × 4 Platforms = 16 Slots
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-slate-600">
                <Clock className="h-3 w-3 text-[#1D4ED8]" />
                Auto-resets at 12:00 AM{timeUntilMidnight ? ` (${timeUntilMidnight})` : ''}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                {progress.completedSlots} of 16 Daily Slots Completed
              </h1>
              <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedDate(todayDate)}
                  className={`rounded-md px-2.5 py-1 font-bold transition-colors cursor-pointer ${
                    isViewingToday
                      ? 'bg-[#1D4ED8] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Today ({todayDate.slice(5)})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDate(yesterdayDate)}
                  className={`rounded-md px-2.5 py-1 font-bold transition-colors cursor-pointer ${
                    selectedDate === yesterdayDate
                      ? 'bg-[#0F172A] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Yesterday ({stats.yesterdaySlots}/16)
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-600">
              {isViewingToday ? 'Today • ' : 'Viewing History • '}
              <strong className="text-[#0F172A]">{formatReadableDate(selectedDate)}</strong> —{' '}
              {progress.completedSlots === 0
                ? 'Fresh day started at 0 / 16! Ready to log Round 1 (Morning). All previous days are safely preserved in History.'
                : progress.completedSlots >= 16
                ? 'All 4 rounds across X, TikTok, Meta & Facebook Groups are complete!'
                : `${progress.completedRounds} of 4 rounds done • ${progress.remainingSlots} slots left (Next up: Round ${progress.nextRound} — ${
                    DAILY_ROUNDS[progress.nextRound - 1].shortLabel
                  }).`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyBossWhatsApp}
              className="inline-flex items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/8 px-4 py-2.5 text-xs font-bold text-[#047857] hover:bg-[#10B981]/15 transition-colors cursor-pointer"
            >
              {copiedBoss ? (
                <Check className="h-4 w-4 text-[#10B981]" />
              ) : (
                <MessageSquare className="h-4 w-4 text-[#10B981]" />
              )}
              {copiedBoss ? 'Copied for Boss!' : 'Copy Boss WhatsApp Report'}
            </button>

            <a
              href="#quick-round-logger"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1E40AF] transition-colors"
            >
              <Rocket className="h-4 w-4" />
              Log Round {progress.nextRound} (All 4 Platforms)
            </a>
          </div>
        </div>

        {/* Live Per-Platform Daily Counters (Resets to 0 after 12:00 AM) */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {FOUR_CHANNELS.map((ch) => {
            const count = progress.channelCounts[ch.platform];
            const isFull = count >= 4;
            return (
              <div
                key={ch.platform}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                  isFull
                    ? 'border-[#10B981]/35 bg-[#10B981]/8'
                    : 'border-[#E2E8F0] bg-[#F8FAFC]'
                }`}
              >
                <span className="font-bold text-[#0F172A]">{ch.shortName}</span>
                <span
                  className={`font-bold ${
                    isFull
                      ? 'text-[#047857]'
                      : count === 0
                      ? 'text-slate-500'
                      : 'text-[#1D4ED8]'
                  }`}
                >
                  {count} / 4
                </span>
              </div>
            );
          })}
        </div>

        {/* Clean Wide Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span className="text-slate-600">
              {isViewingToday ? "Today's" : `${selectedDate}`} Completion (
              {progress.totalIndividualPosts} individual posts live, including{' '}
              {progress.totalFbGroupsPosted} Facebook Groups)
            </span>
            <span className={progress.completionPct >= 100 ? 'text-[#047857]' : 'text-[#1D4ED8]'}>
              {progress.completionPct}%
            </span>
          </div>
          <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#F4F6F9] border border-[#E2E8F0]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                progress.completionPct >= 100 ? 'bg-[#10B981]' : 'bg-[#1D4ED8]'
              }`}
              style={{ width: `${progress.completionPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. FOUR SIMPLE, ZERO-JARGON KPI CARDS */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Daily Target</span>
            <Target className="h-4 w-4 text-[#1D4ED8]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F172A]">
            {progress.completedSlots}
            <span className="text-base font-medium text-slate-400"> / 16</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">4 Rounds × 4 Channels</p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Full Rounds Done</span>
            <CalendarCheck className="h-4 w-4 text-[#10B981]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F172A]">
            {progress.completedRounds}
            <span className="text-base font-medium text-slate-400"> / 4</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Morning, Midday, Night &amp; Late Night
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Posts Live Today</span>
            <Layers className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F172A]">
            {progress.totalIndividualPosts}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Includes {progress.totalFbGroupsPosted} FB Groups posted
          </p>
        </div>

        <Link
          href="/fleet"
          className="rounded-xl border border-[#E2E8F0] bg-white p-4.5 shadow-2xs hover:border-[#1D4ED8]/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Fleet Covered</span>
            <CarFront className="h-4 w-4 text-[#0F172A]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F172A]">
            {stats.coveredCount}
            <span className="text-base font-medium text-slate-400">
              {' '}
              / {stats.totalFleetCount}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#1D4ED8] font-medium">View fleet &amp; captions →</p>
        </Link>
      </div>

      {/* 2b. PREVIOUS WORK & OVERALL MONTHLY SUMMARY BAR (HISTORY ALWAYS PRESERVED) */}
      <div className="rounded-2xl border border-[#1D4ED8]/25 bg-white p-5 shadow-2xs flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8]">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-[#0F172A]">
                All Previous Work &amp; Overall Total (Saved Permanently)
              </h2>
              <span className="rounded-full bg-[#10B981]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
                {stats.totalActiveDays} Active Days Total
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Yesterday ({yesterdayDate}):{' '}
              <strong className="text-[#047857]">
                {stats.yesterdaySlots}/16 Slots ({stats.yesterdayTotalPosts} Posts,{' '}
                {stats.yesterdayFbGroups} FB Groups)
              </strong>{' '}
              • All-Time Total:{' '}
              <strong className="text-[#0F172A]">{stats.totalAllPosted} Posts Live</strong> •{' '}
              <strong className="text-[#0F172A]">{stats.totalAllFbGroups} FB Groups Shared</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/history"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-bold text-[#0F172A] hover:bg-slate-100 transition-colors"
          >
            <History className="h-3.5 w-3.5 text-[#1D4ED8]" />
            All History ({stats.totalAllPosted})
          </Link>
          <Link
            href="/overall"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1E293B] transition-colors"
          >
            Overall &amp; Monthly Report <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 3. VISUAL 4x4 DAILY POSTING BOARD (UNDERSTAND IN 3 SECONDS!) */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-[#0F172A]">
                Today&apos;s 4×4 Posting Board (16 Daily Slots)
              </h2>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                16:00 – 20:00 Academy Break (Off-Schedule)
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Green = Done. Click any empty box to log that single slot, or use the quick button on the right to complete a whole round.
            </p>
          </div>
          <Link
            href="/hub"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] hover:underline"
          >
            Open Detailed Posting Hub <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-white text-xs font-bold text-slate-500">
                <th className="px-5 py-3.5 w-52">Daily Shift / Round</th>
                {FOUR_CHANNELS.map((ch) => (
                  <th key={ch.platform} className="px-3 py-3.5">
                    <div className="text-[#0F172A]">{ch.shortName}</div>
                    <div className="text-[11px] font-normal text-slate-400">
                      {progress.channelCounts[ch.platform]} / 4 done
                    </div>
                  </th>
                ))}
                <th className="px-5 py-3.5 text-right w-40">Round Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {DAILY_ROUNDS.map((rInfo) => {
                const row = progress.matrix[rInfo.round];
                const doneInRow = FOUR_CHANNELS.filter(
                  (c) => row[c.platform].length > 0
                ).length;
                const isRowComplete = doneInRow === 4;

                return (
                  <tr
                    key={rInfo.round}
                    className={isRowComplete ? 'bg-[#10B981]/[0.02]' : 'bg-white'}
                  >
                    <td className="px-5 py-4">
                      <div className="text-sm font-bold text-[#0F172A]">{rInfo.name}</div>
                      <div className="text-xs text-slate-400">{rInfo.timeWindow}</div>
                    </td>

                    {FOUR_CHANNELS.map((ch) => {
                      const items = row[ch.platform];
                      const done = items.length > 0;
                      const first = items[0];

                      return (
                        <td key={ch.platform} className="px-3 py-3">
                          <button
                            type="button"
                            onClick={() => handleCellClick(rInfo.round, ch.platform)}
                            className={`w-full rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                              done
                                ? 'border-[#10B981]/40 bg-[#10B981]/10 hover:bg-[#10B981]/15'
                                : 'border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#1D4ED8] hover:bg-blue-50/40'
                            }`}
                          >
                            {done ? (
                              <div>
                                <div className="flex items-center gap-1.5 text-xs font-bold text-[#047857]">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                                  {ch.platform === 'Facebook Group'
                                    ? `${items.length} Groups Done`
                                    : 'Posted'}
                                </div>
                                <div className="mt-0.5 text-[11px] font-medium text-slate-600 truncate">
                                  {first.vehicle}
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                                <Plus className="h-3.5 w-3.5 text-slate-400" />
                                <span>Mark Done</span>
                              </div>
                            )}
                          </button>
                        </td>
                      );
                    })}

                    <td className="px-5 py-3 text-right">
                      {isRowComplete ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#047857]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                          4 / 4 Done
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={isReadOnly}
                          onClick={() => {
                            setSelectedRound(rInfo.round);
                            document
                              .getElementById('quick-round-logger')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#1D4ED8]/30 bg-[#1D4ED8]/5 px-3 py-1.5 text-xs font-bold text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                        >
                          Log {rInfo.shortLabel}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. REAL POST PREVIEW + 1-CLICK LOG NEXT ROUND */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Today's Real Uploaded Post Showcase */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden flex flex-col">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5">
            <span className="text-sm font-bold text-[#0F172A]">
              Latest Live Post Preview
            </span>
            <span className="rounded-full bg-[#10B981]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
              Round {stats.featuredPost?.round || 1} Live
            </span>
          </div>

          {stats.featuredPost ? (
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                {stats.featuredPost.imageUrl && (
                  <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={stats.featuredPost.imageUrl}
                      alt={stats.featuredPost.routeOrLocation}
                      className="h-56 w-full object-cover object-center"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <PlatformBadge platform={stats.featuredPost.platform} showHandle />
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-[#0F172A]">
                    {stats.featuredPost.vehicle}
                  </span>
                  <span className="text-xs text-slate-500">
                    {stats.featuredPost.routeOrLocation}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-slate-700">
                  {stats.featuredPost.caption}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs">
                <span className="font-semibold text-[#047857]">
                  Posted on X, TikTok, Meta &amp; {progress.totalFbGroupsPosted} FB Groups
                </span>
                <Link
                  href="/history"
                  className="font-bold text-[#1D4ED8] hover:underline"
                >
                  All Posts →
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-500">
              No posts logged yet. Use the 1-Click Round Logger on the right to start!
            </div>
          )}
        </div>

        {/* Right: 1-Click Log Next Round (All 4 Platforms at Once) */}
        <div
          id="quick-round-logger"
          className="lg:col-span-7 rounded-2xl border border-[#1D4ED8]/25 bg-white p-6 shadow-2xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8]/10 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                <Rocket className="h-3.5 w-3.5" />
                1-Click Round Logger (Saves All 4 Channels at Once)
              </span>
              <Link
                href="/ai-log"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1D4ED8]"
              >
                <Sparkles className="h-3.5 w-3.5" /> Prefer AI Text Log?
              </Link>
            </div>

            <h2 className="mt-3 text-lg font-bold text-[#0F172A]">
              Finished Posting a Round? Log All 4 Platforms in 1 Click
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Instead of filling 4 separate forms, pick your round and car — this saves X, TikTok, Meta (FB &amp; IG), and your FB Groups straight to Firebase in one click.
            </p>

            <form onSubmit={handleQuickRoundSubmit} className="mt-5 space-y-4">
              {/* Step 1: Select Round */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  1. Select Posting Round
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {DAILY_ROUNDS.map((r) => {
                    const isSelected = activeRound === r.round;
                    const doneInRow = FOUR_CHANNELS.filter(
                      (c) => progress.matrix[r.round][c.platform].length > 0
                    ).length;
                    return (
                      <button
                        key={r.round}
                        type="button"
                        onClick={() => setSelectedRound(r.round)}
                        className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-[#1D4ED8]/8 ring-1 ring-[#1D4ED8]/25'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
                          <span>R{r.round} {r.shortLabel}</span>
                          {doneInRow === 4 && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500">{doneInRow}/4 done</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Vehicle & Route */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    2. Vehicle Featured
                  </label>
                  <select
                    disabled={isReadOnly}
                    value={quickVehicle}
                    onChange={(e) => setQuickVehicle(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                  >
                    {FLEET_VEHICLES.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name} ({v.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    3. Route / Location
                  </label>
                  <input
                    type="text"
                    required
                    disabled={isReadOnly}
                    value={quickRoute}
                    onChange={(e) => setQuickRoute(e.target.value)}
                    placeholder="e.g. Dakota Hotel → Manchester Airport"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Step 3: FB Groups Count + Optional Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    4. Facebook Groups Shared In
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[3, 4, 5, 6].map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setQuickFbCount(cnt)}
                        className={`rounded-lg border py-2 text-xs font-bold cursor-pointer ${
                          quickFbCount === cnt
                            ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:bg-white'
                        }`}
                      >
                        {cnt} Groups
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Live Post Link (Optional)
                  </label>
                  <input
                    type="url"
                    disabled={isReadOnly}
                    value={quickUrl}
                    onChange={(e) => setQuickUrl(e.target.value)}
                    placeholder="https://x.com/CWTravels93/status/..."
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isReadOnly || savingRound}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1E293B] transition-colors disabled:opacity-50 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                {savingRound
                  ? 'Saving to Firebase...'
                  : `Mark Round ${activeRound} (${DAILY_ROUNDS[activeRound - 1].shortLabel}) Complete — X + TikTok + Meta + ${quickFbCount} FB Groups`}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* 5. SIMPLE 7-DAY TREND & PLATFORM BREAKDOWN */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                7-Day Daily Target Progress (Out of 16 Slots)
              </h2>
              <p className="text-xs text-slate-500">
                Tracks how many of your 16 daily slots were completed each day
              </p>
            </div>
            <span className="rounded-md bg-[#F4F6F9] px-2.5 py-1 text-xs font-semibold text-slate-600">
              Goal: 16 / day
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stats.velocityData}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 16]}
                  allowDecimals={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#F4F6F9' }}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E2E8F0',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="Completed Slots"
                  fill="#1D4ED8"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={42}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs flex flex-col">
          <div className="mb-2">
            <h2 className="text-sm font-bold text-[#0F172A]">Posts by Platform</h2>
            <p className="text-xs text-slate-500">All-time published breakdown</p>
          </div>

          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.platformBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={44}
                  outerRadius={66}
                  paddingAngle={3}
                >
                  {stats.platformBreakdown.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E2E8F0',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 space-y-2 border-t border-[#E2E8F0] pt-3">
            {stats.platformBreakdown.map((item) => {
              const pct =
                stats.totalAllPosted > 0
                  ? Math.round((item.value / stats.totalAllPosted) * 100)
                  : 0;
              return (
                <div key={item.key} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </span>
                  <span className="font-bold text-[#0F172A]">
                    {item.value}{' '}
                    <span className="font-normal text-slate-400">({pct}%)</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
