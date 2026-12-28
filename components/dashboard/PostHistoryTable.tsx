'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Download,
  ExternalLink,
  Filter,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import { FLEET_VEHICLES } from '@/lib/mock-data';
import { exportPostsToCsv } from '@/lib/export-utils';
import { Platform, PostStatus, SocialPost } from '@/types/dashboard';
import { PlatformBadge } from '@/components/ui/PlatformBadge';
import { SegmentedTabs } from '@/components/ui/SegmentedTabs';

type StatusFilter = 'All' | PostStatus;
type PlatformFilter = 'All' | Platform;
type SortKey = 'date' | 'platform' | 'vehicle' | 'status';

export function PostHistoryTable() {
  const {
    posts,
    globalSearch,
    setGlobalSearch,
    openCreateDrawer,
    openEditDrawer,
    updatePost,
    deletePost,
    addToast,
    isReadOnly,
  } = useDashboard();

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('All');
  const [vehicleFilter, setVehicleFilter] = useState<string>('All');
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();

    return posts
      .filter((p) => {
        if (statusFilter !== 'All' && p.status !== statusFilter) return false;
        if (platformFilter !== 'All' && p.platform !== platformFilter) return false;
        if (vehicleFilter !== 'All' && p.vehicle !== vehicleFilter) return false;
        if (dateFrom && p.date < dateFrom) return false;
        if (dateTo && p.date > dateTo) return false;

        if (q) {
          const hay = [
            p.date,
            p.platform,
            p.groupName || '',
            p.vehicle,
            p.routeOrLocation,
            p.caption,
            p.hashtags,
            p.postUrl,
            p.status,
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortKey === 'date') {
          cmp = a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt);
        } else {
          cmp = a[sortKey].localeCompare(b[sortKey]);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [
    posts,
    globalSearch,
    statusFilter,
    platformFilter,
    vehicleFilter,
    dateFrom,
    dateTo,
    sortKey,
    sortAsc,
  ]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  const resetFilters = () => {
    setGlobalSearch('');
    setStatusFilter('All');
    setPlatformFilter('All');
    setVehicleFilter('All');
    setDateFrom('');
    setDateTo('');
  };

  const handleExport = () => {
    exportPostsToCsv(
      filteredPosts,
      `citywide-travels-posts-${new Date().toISOString().slice(0, 10)}.csv`
    );
    addToast({
      title: 'CSV Export Downloaded',
      description: `Exported ${filteredPosts.length} records in Excel-ready CSV format.`,
      variant: 'success',
    });
  };

  const handleInlineStatus = async (post: SocialPost, status: PostStatus) => {
    if (isReadOnly || post.status === status) return;
    await updatePost(post.id, { status });
  };

  const handleConfirmDelete = async (id: string) => {
    await deletePost(id);
    setDeletingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-md bg-[#1D4ED8]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
            Post History &amp; Data Table
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
            Master Social Operations Log
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Filter, audit, toggle status in real time, and inspect live links across all platforms.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs hover:bg-slate-50 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#10B981]" />
            Export CSV ({filteredPosts.length})
          </button>
          <button
            type="button"
            disabled={isReadOnly}
            onClick={() => openCreateDrawer()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#1E293B] disabled:opacity-50 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            New Post
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <SegmentedTabs<StatusFilter>
            size="sm"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'All', label: 'All Posts', count: posts.length },
              {
                value: 'Posted',
                label: 'Posted',
                count: posts.filter((p) => p.status === 'Posted').length,
              },
              {
                value: 'Scheduled',
                label: 'Scheduled',
                count: posts.filter((p) => p.status === 'Scheduled').length,
              },
              {
                value: 'Draft',
                label: 'Draft',
                count: posts.filter((p) => p.status === 'Draft').length,
              },
            ]}
          />

          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Filter by caption, group, route, URL..."
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 pl-8.5 pr-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Second Row: Platform, Vehicle, Date Range, Reset */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E2E8F0]">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter className="h-3.5 w-3.5" />
            Filters:
          </div>

          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value as PlatformFilter)}
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
          >
            <option value="All">All Platforms</option>
            <option value="X">X (@CWTravels93)</option>
            <option value="TikTok">TikTok</option>
            <option value="Meta">Meta (FB &amp; IG)</option>
            <option value="Facebook Group">Facebook Group</option>
          </select>

          <select
            value={vehicleFilter}
            onChange={(e) => setVehicleFilter(e.target.value)}
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
          >
            <option value="All">All Vehicles</option>
            {FLEET_VEHICLES.map((v) => (
              <option key={v.id} value={v.name}>
                {v.name}
              </option>
            ))}
            <option value="General Fleet">General Fleet</option>
          </select>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span>From</span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-xs font-medium text-[#0F172A]"
            />
            <span>To</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-xs font-medium text-[#0F172A]"
            />
          </div>

          {(globalSearch ||
            statusFilter !== 'All' ||
            platformFilter !== 'All' ||
            vehicleFilter !== 'All' ||
            dateFrom ||
            dateTo) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Enterprise Data Table */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('date')}
                    className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer"
                  >
                    Date <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('platform')}
                    className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer"
                  >
                    Platform / Group <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('vehicle')}
                    className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer"
                  >
                    Vehicle &amp; Route <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">Caption Summary</th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('status')}
                    className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer"
                  >
                    Status Toggle <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">Live URL</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="hover:bg-[#F8FAFC]/80 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-[#0F172A] whitespace-nowrap">
                      {post.date}
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="space-y-1">
                        <PlatformBadge platform={post.platform} />
                        {post.groupName && (
                          <div className="text-[11px] font-medium text-indigo-700 max-w-[200px] truncate">
                            {post.groupName}
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="font-bold text-[#0F172A] whitespace-nowrap">
                        {post.vehicle}
                      </div>
                      <div className="text-[11px] text-slate-500 max-w-[200px] truncate">
                        {post.routeOrLocation}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 max-w-xs">
                      <p className="text-slate-700 line-clamp-2 leading-snug">
                        {post.caption}
                      </p>
                      {post.hashtags && (
                        <p className="mt-0.5 text-[11px] text-[#1D4ED8] truncate">
                          {post.hashtags}
                        </p>
                      )}
                    </td>

                    {/* Inline Status Toggle Controls */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] p-0.5">
                        {(['Draft', 'Scheduled', 'Posted'] as PostStatus[]).map((st) => {
                          const active = post.status === st;
                          const style =
                            st === 'Posted'
                              ? 'bg-[#10B981] text-white shadow-2xs'
                              : st === 'Scheduled'
                              ? 'bg-[#1D4ED8] text-white shadow-2xs'
                              : 'bg-[#F59E0B] text-white shadow-2xs';
                          return (
                            <button
                              key={st}
                              type="button"
                              disabled={isReadOnly}
                              onClick={() => handleInlineStatus(post, st)}
                              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-all cursor-pointer disabled:cursor-not-allowed ${
                                active
                                  ? style
                                  : 'text-slate-600 hover:text-[#0F172A]'
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {post.postUrl ? (
                        <a
                          href={post.postUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[#1D4ED8]/25 bg-[#1D4ED8]/5 px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors"
                        >
                          Open Link <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-[11px] italic text-slate-400">No URL yet</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      {deletingId === post.id ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleConfirmDelete(post.id)}
                            className="rounded bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-700 cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingId(null)}
                            className="rounded border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] font-medium text-slate-600 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditDrawer(post)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" /> Edit
                          </button>
                          {!isReadOnly && (
                            <button
                              type="button"
                              onClick={() => setDeletingId(post.id)}
                              className="inline-flex items-center justify-center rounded-md border border-[#E2E8F0] bg-white p-1.5 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                              title="Delete post"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      No matching posts found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try adjusting your date range, platform filter, or search query.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
