'use client';

import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Calendar,
  CarFront,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  Layers,
  MessageSquare,
  Printer,
  Share2,
  Target,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useDashboard } from '@/context/DashboardContext';
import {
  computeDailyRoundProgress,
  FLEET_VEHICLES,
  formatDateISO,
} from '@/lib/mock-data';
import {
  COMPANY_NAME,
  exportPostsToCsv,
  formatReadableDate,
  MANAGER_NAME,
  X_HANDLE,
} from '@/lib/export-utils';
import { SegmentedTabs } from '@/components/ui/SegmentedTabs';
import { PlatformBadge } from '@/components/ui/PlatformBadge';

type PeriodRange = '7d' | 'month' | 'all' | 'custom';

export function OverallPerformance() {
  const { posts, fbGroups, selectedDate, openEditDrawer, addToast } = useDashboard();
  const [period, setPeriod] = useState<PeriodRange>('month');
  const [customFrom, setCustomFrom] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 6);
    return formatDateISO(d);
  });
  const [customTo, setCustomTo] = useState<string>(selectedDate);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const periodLabel = useMemo(() => {
    if (period === '7d') return 'Last 7 Days (Weekly Meeting)';
    if (period === 'month') {
      const [y, m] = selectedDate.split('-').map(Number);
      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
      ];
      return `${months[(m || 1) - 1]} ${y} (Full Month)`;
    }
    if (period === 'custom') return `${customFrom} to ${customTo}`;
    return 'All-Time Performance';
  }, [period, selectedDate, customFrom, customTo]);

  const filteredPosts = useMemo(() => {
    const published = posts.filter((p) => p.status === 'Posted');

    if (period === 'all') return published;

    if (period === 'month') {
      const monthPrefix = selectedDate.slice(0, 7); // YYYY-MM
      return published.filter((p) => p.date.startsWith(monthPrefix));
    }

    if (period === '7d') {
      const [y, m, d] = selectedDate.split('-').map(Number);
      const end = new Date(y, (m || 1) - 1, d || 1);
      const start = new Date(end);
      start.setDate(end.getDate() - 6);
      const startIso = formatDateISO(start);
      return published.filter((p) => p.date >= startIso && p.date <= selectedDate);
    }

    return published.filter((p) => {
      if (customFrom && p.date < customFrom) return false;
      if (customTo && p.date > customTo) return false;
      return true;
    });
  }, [posts, period, selectedDate, customFrom, customTo]);

  const analytics = useMemo(() => {
    const totalPosts = filteredPosts.length;
    const xCount = filteredPosts.filter((p) => p.platform === 'X').length;
    const tiktokCount = filteredPosts.filter((p) => p.platform === 'TikTok').length;
    const metaCount = filteredPosts.filter((p) => p.platform === 'Meta').length;
    const fbGroupPosts = filteredPosts.filter((p) => p.platform === 'Facebook Group');
    const fbGroupCount = fbGroupPosts.length;
    const corePostsCount = xCount + tiktokCount + metaCount;

    // Group posts by Date (sorted descending for table, ascending for chart)
    const byDateMap = new Map<string, typeof filteredPosts>();
    for (const p of filteredPosts) {
      const list = byDateMap.get(p.date) || [];
      list.push(p);
      byDateMap.set(p.date, list);
    }

    const activeDatesDesc = Array.from(byDateMap.keys()).sort((a, b) => b.localeCompare(a));
    const activeDatesAsc = [...activeDatesDesc].reverse();

    let totalSlotsCompleted = 0;
    let totalFullRounds = 0;

    const dailyRows = activeDatesDesc.map((date) => {
      const items = byDateMap.get(date) || [];
      const prog = computeDailyRoundProgress(items);
      totalSlotsCompleted += prog.completedSlots;
      totalFullRounds += prog.completedRounds;

      const x = items.filter((i) => i.platform === 'X').length;
      const tiktok = items.filter((i) => i.platform === 'TikTok').length;
      const meta = items.filter((i) => i.platform === 'Meta').length;
      const groups = items.filter((i) => i.platform === 'Facebook Group');
      const uniqueGroups = Array.from(
        new Set(groups.map((g) => g.groupName).filter(Boolean) as string[])
      );
      const vehicles = Array.from(new Set(items.map((i) => i.vehicle).filter(Boolean)));

      return {
        date,
        x,
        tiktok,
        meta,
        fbGroupsCount: groups.length,
        uniqueGroups,
        vehicles,
        totalPosts: items.length,
        slotsDone: prog.completedSlots,
        roundsDone: prog.completedRounds,
      };
    });

    const chartData = activeDatesAsc.map((date) => {
      const items = byDateMap.get(date) || [];
      return {
        date: date.slice(5), // MM-DD
        X: items.filter((i) => i.platform === 'X').length,
        TikTok: items.filter((i) => i.platform === 'TikTok').length,
        Meta: items.filter((i) => i.platform === 'Meta').length,
        'FB Groups': items.filter((i) => i.platform === 'Facebook Group').length,
      };
    });

    // Facebook Group Reach Breakdown
    const fbGroupStatsMap = new Map<
      string,
      { name: string; count: number; lastDate: string; url: string; region: string; members: string }
    >();
    for (const p of fbGroupPosts) {
      const name = p.groupName || 'Community Group';
      const metaInfo = fbGroups.find(
        (g) => g.name.toLowerCase() === name.toLowerCase()
      );
      const prev = fbGroupStatsMap.get(name);
      if (!prev) {
        fbGroupStatsMap.set(name, {
          name,
          count: 1,
          lastDate: p.date,
          url: p.postUrl || metaInfo?.url || '',
          region: metaInfo?.region || 'Greater Manchester',
          members: metaInfo?.membersLabel || 'Community Group',
        });
      } else {
        prev.count += 1;
        if (p.date > prev.lastDate) prev.lastDate = p.date;
      }
    }
    const fbGroupBreakdown = Array.from(fbGroupStatsMap.values()).sort(
      (a, b) => b.count - a.count
    );

    // Fleet Vehicles Breakdown
    const fleetBreakdown = FLEET_VEHICLES.map((v) => ({
      name: v.name,
      category: v.category,
      count: filteredPosts.filter((p) => p.vehicle === v.name).length,
    })).sort((a, b) => b.count - a.count);

    const uniqueVehiclesCount = fleetBreakdown.filter((f) => f.count > 0).length;
    const avgPostsPerDay =
      activeDatesDesc.length > 0
        ? (totalPosts / activeDatesDesc.length).toFixed(1)
        : '0';

    return {
      totalPosts,
      xCount,
      tiktokCount,
      metaCount,
      fbGroupCount,
      corePostsCount,
      activeDays: activeDatesDesc.length,
      avgPostsPerDay,
      totalSlotsCompleted,
      totalFullRounds,
      dailyRows,
      chartData,
      fbGroupBreakdown,
      uniqueFbGroupsReached: fbGroupBreakdown.length,
      fleetBreakdown,
      uniqueVehiclesCount,
    };
  }, [filteredPosts, fbGroups]);

  const handleCopyMeetingSummary = async () => {
    const lines = [
      `*${COMPANY_NAME.toUpperCase()} — OVERALL PERFORMANCE REPORT*`,
      `📅 *Period:* ${periodLabel}`,
      `👤 *Prepared For:* ${MANAGER_NAME}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📊 *TOTAL OUTPUT SUMMARY:*`,
      `• Total Live Posts Published: *${analytics.totalPosts} Posts*`,
      `• Active Posting Days: *${analytics.activeDays} Days* (Avg ${analytics.avgPostsPerDay}/day)`,
      `• 4×4 Target Slots Completed: *${analytics.totalSlotsCompleted} Slots* (${analytics.totalFullRounds} Full Rounds)`,
      ``,
      `📱 *PLATFORM BREAKDOWN:*`,
      `• X (${X_HANDLE}): *${analytics.xCount} posts*`,
      `• TikTok: *${analytics.tiktokCount} posts*`,
      `• Meta (FB Page + Instagram): *${analytics.metaCount} posts*`,
      `• Facebook Community Groups: *${analytics.fbGroupCount} shares across ${analytics.uniqueFbGroupsReached} groups*`,
      ``,
      `🚘 *FLEET PROMOTED (${analytics.uniqueVehiclesCount}/${FLEET_VEHICLES.length} models):*`,
      ...analytics.fleetBreakdown
        .filter((f) => f.count > 0)
        .map((f) => `• ${f.name}: *${f.count} posts*`),
      ``,
      `📅 *DAY-BY-DAY SUMMARY:*`,
      ...analytics.dailyRows.map(
        (r) =>
          `• ${r.date}: *${r.totalPosts} posts* (X:${r.x}, TT:${r.tiktok}, Meta:${r.meta}, FB Groups:${r.fbGroupsCount}) — ${r.slotsDone}/16 slots`
      ),
      ``,
      `_Prepared via Citywide Travels Social Operations Dashboard_`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSummary(true);
      addToast({
        title: 'Meeting Summary Copied for WhatsApp',
        description: `${periodLabel} report ready for ${MANAGER_NAME}.`,
        variant: 'success',
      });
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      addToast({ title: 'Could not copy automatically', variant: 'warning' });
    }
  };

  const handleExportCsv = () => {
    exportPostsToCsv(
      filteredPosts,
      `citywide-travels-overall-${period}-${selectedDate}.csv`
    );
    addToast({
      title: 'Excel CSV Exported',
      description: `Downloaded ${filteredPosts.length} published records for your meeting.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8]/10 px-3 py-0.5 text-xs font-bold text-[#1D4ED8]">
            <BarChart3 className="h-3.5 w-3.5" />
            Overall &amp; Monthly Meeting Dashboard
          </span>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Executive Performance Summary — {periodLabel}
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Complete multi-day &amp; monthly proof of work ready to present to Manager{' '}
            <strong className="text-[#0F172A]">{MANAGER_NAME}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 no-print">
          <button
            type="button"
            onClick={handleCopyMeetingSummary}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#10B981] px-3.5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#059669] cursor-pointer"
          >
            {copiedSummary ? (
              <Check className="h-4 w-4" />
            ) : (
              <MessageSquare className="h-4 w-4" />
            )}
            {copiedSummary ? 'Copied!' : 'Copy Meeting Report (WhatsApp)'}
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs font-bold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
          >
            <Download className="h-4 w-4 text-[#1D4ED8]" />
            Export Excel CSV
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#1E293B] cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Period Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs no-print">
        <SegmentedTabs<PeriodRange>
          value={period}
          onChange={setPeriod}
          options={[
            { value: '7d', label: 'Last 7 Days' },
            { value: 'month', label: 'This Month' },
            { value: 'all', label: 'All Time' },
            { value: 'custom', label: 'Custom Range' },
          ]}
        />

        {period === 'custom' ? (
          <div className="flex items-center gap-2 text-xs">
            <Calendar className="h-4 w-4 text-slate-400" />
            <input
              type="date"
              value={customFrom}
              onChange={(e) => setCustomFrom(e.target.value)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 font-semibold text-[#0F172A]"
            />
            <span className="text-slate-400">to</span>
            <input
              type="date"
              value={customTo}
              onChange={(e) => setCustomTo(e.target.value)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 font-semibold text-[#0F172A]"
            />
          </div>
        ) : (
          <div className="text-xs font-medium text-slate-500">
            Showing <strong className="text-[#0F172A]">{analytics.totalPosts}</strong> published
            posts across <strong className="text-[#0F172A]">{analytics.activeDays}</strong> active
            days
          </div>
        )}
      </div>

      {/* 6 Executive Meeting KPI Cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Total Posts</span>
            <Layers className="h-4 w-4 text-[#1D4ED8]" />
          </div>
          <div className="mt-2 text-3xl font-bold text-[#0F172A]">{analytics.totalPosts}</div>
          <p className="mt-1 text-[11px] text-slate-500">
            Avg {analytics.avgPostsPerDay} posts/day
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>FB Groups Shared</span>
            <Users className="h-4 w-4 text-[#10B981]" />
          </div>
          <div className="mt-2 text-3xl font-bold text-[#0F172A]">{analytics.fbGroupCount}</div>
          <p className="mt-1 text-[11px] text-slate-500">
            Across {analytics.uniqueFbGroupsReached} communities
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Main Channels</span>
            <Share2 className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-3xl font-bold text-[#0F172A]">
            {analytics.corePostsCount}
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            X: {analytics.xCount} • TT: {analytics.tiktokCount} • Meta: {analytics.metaCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>4×4 Slots Done</span>
            <Target className="h-4 w-4 text-[#1D4ED8]" />
          </div>
          <div className="mt-2 text-3xl font-bold text-[#0F172A]">
            {analytics.totalSlotsCompleted}
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            {analytics.totalFullRounds} full 4/4 rounds
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Active Days</span>
            <Calendar className="h-4 w-4 text-[#F59E0B]" />
          </div>
          <div className="mt-2 text-3xl font-bold text-[#0F172A]">{analytics.activeDays}</div>
          <p className="mt-1 text-[11px] text-slate-500">Days with live posts</p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Fleet Covered</span>
            <CarFront className="h-4 w-4 text-[#0F172A]" />
          </div>
          <div className="mt-2 text-3xl font-bold text-[#0F172A]">
            {analytics.uniqueVehiclesCount}
            <span className="text-base font-medium text-slate-400">
              /{FLEET_VEHICLES.length}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">Citywide fleet models</p>
        </div>
      </div>

      {/* Charts Row: Day-by-Day Stacked Bar + Fleet Vehicle Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Stacked Daily Bar Chart */}
        <div className="lg:col-span-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
          <div className="mb-4">
            <h2 className="text-base font-bold text-[#0F172A]">
              Day-by-Day Total Posting Volume
            </h2>
            <p className="text-xs text-slate-500">
              Exact daily count of X, TikTok, Meta &amp; Facebook Group posts published
            </p>
          </div>

          {analytics.chartData.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={analytics.chartData}
                  margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={{ stroke: '#E2E8F0' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E2E8F0',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="X" stackId="a" fill="#0F172A" maxBarSize={42} />
                  <Bar dataKey="TikTok" stackId="a" fill="#E11D48" maxBarSize={42} />
                  <Bar dataKey="Meta" stackId="a" fill="#1D4ED8" maxBarSize={42} />
                  <Bar
                    dataKey="FB Groups"
                    stackId="a"
                    fill="#10B981"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={42}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-slate-500">
              No published posts in this date range yet.
            </div>
          )}
        </div>

        {/* Fleet Coverage Breakdown */}
        <div className="lg:col-span-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
          <div className="mb-4">
            <h2 className="text-base font-bold text-[#0F172A]">Fleet Promotion Breakdown</h2>
            <p className="text-xs text-slate-500">Posts published per Citywide Travels car</p>
          </div>

          <div className="space-y-3">
            {analytics.fleetBreakdown.map((car) => {
              const max = Math.max(1, analytics.fleetBreakdown[0]?.count || 1);
              const pct = Math.round((car.count / max) * 100);
              return (
                <div key={car.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0F172A]">
                      {car.name}{' '}
                      <span className="font-normal text-slate-400">({car.category})</span>
                    </span>
                    <span className="font-bold text-[#1D4ED8]">{car.count}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F4F6F9]">
                    <div
                      className={`h-full rounded-full ${
                        car.count > 0 ? 'bg-[#1D4ED8]' : 'bg-slate-200'
                      }`}
                      style={{ width: `${car.count > 0 ? Math.max(8, pct) : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Day-by-Day Detailed Meeting Proof Table */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden">
        <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <h2 className="text-base font-bold text-[#0F172A]">
            Day-by-Day Detailed Meeting Breakdown
          </h2>
          <p className="text-xs text-slate-500">
            Exact daily output across X (@CWTravels93), TikTok, Meta, and Facebook Community Groups
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-white text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3.5">Date</th>
                <th className="px-3 py-3.5 text-center">X</th>
                <th className="px-3 py-3.5 text-center">TikTok</th>
                <th className="px-3 py-3.5 text-center">Meta</th>
                <th className="px-3 py-3.5 text-center">FB Groups</th>
                <th className="px-4 py-3.5">Vehicles Featured</th>
                <th className="px-4 py-3.5 text-center">4×4 Score</th>
                <th className="px-5 py-3.5 text-right">Day Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {analytics.dailyRows.length > 0 ? (
                analytics.dailyRows.map((row) => (
                  <tr key={row.date} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-[#0F172A]">{row.date}</div>
                      <div className="text-[11px] text-slate-400">
                        {formatReadableDate(row.date)}
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-center font-bold text-[#0F172A]">{row.x}</td>
                    <td className="px-3 py-3.5 text-center font-bold text-rose-600">
                      {row.tiktok}
                    </td>
                    <td className="px-3 py-3.5 text-center font-bold text-[#1D4ED8]">
                      {row.meta}
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <span className="inline-flex items-center rounded-full bg-[#10B981]/12 px-2.5 py-0.5 font-bold text-[#047857]">
                        {row.fbGroupsCount} groups
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {row.vehicles.map((v) => (
                          <span
                            key={v}
                            className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <span className="font-bold text-[#1D4ED8]">{row.slotsDone} / 16</span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-bold text-[#0F172A]">
                      {row.totalPosts} Posts
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-10 text-center text-slate-500">
                    No published data in this period yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Split: Facebook Groups Reached + Complete Published Post Proof List */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* FB Groups Reached */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden">
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                Facebook Groups Reached ({analytics.uniqueFbGroupsReached})
              </h2>
              <p className="text-xs text-slate-500">Total group shares in {periodLabel}</p>
            </div>
            <span className="rounded-full bg-[#10B981]/15 px-2.5 py-0.5 text-xs font-bold text-[#047857]">
              {analytics.fbGroupCount} Shares
            </span>
          </div>

          <div className="divide-y divide-[#E2E8F0] max-h-[420px] overflow-y-auto">
            {analytics.fbGroupBreakdown.length > 0 ? (
              analytics.fbGroupBreakdown.map((g) => (
                <div
                  key={g.name}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-[#F8FAFC]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F172A] truncate">{g.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {g.region} • {g.members} • Last: {g.lastDate}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-md bg-[#1D4ED8]/10 px-2 py-0.5 text-xs font-bold text-[#1D4ED8]">
                      {g.count}×
                    </span>
                    {g.url && (
                      <a
                        href={g.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 text-slate-400 hover:text-[#1D4ED8]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">
                No Facebook Group posts recorded in this period.
              </div>
            )}
          </div>
        </div>

        {/* All Published Posts Proof List */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden">
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                All Live Posts Proof Log ({filteredPosts.length})
              </h2>
              <p className="text-xs text-slate-500">
                Click any item to inspect caption, vehicle, or live URL during your meeting
              </p>
            </div>
            <CheckCircle2 className="h-4.5 w-4.5 text-[#10B981]" />
          </div>

          <div className="divide-y divide-[#E2E8F0] max-h-[420px] overflow-y-auto">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => openEditDrawer(post)}
                className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[#F8FAFC] cursor-pointer"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-500">{post.date}</span>
                    <PlatformBadge platform={post.platform} />
                    <span className="text-xs font-bold text-[#0F172A]">{post.vehicle}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {post.groupName ? `${post.groupName} — ` : ''}
                    {post.routeOrLocation}
                  </p>
                </div>

                {post.postUrl && (
                  <a
                    href={post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] hover:border-[#1D4ED8] shrink-0"
                  >
                    Link <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
