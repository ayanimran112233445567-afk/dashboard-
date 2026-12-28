'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Globe,
  Pencil,
  Plus,
  Rocket,
  Share2,
  Users,
  Video,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import {
  computeDailyRoundProgress,
  DAILY_ROUNDS,
  FLEET_VEHICLES,
  FOUR_CHANNELS,
} from '@/lib/mock-data';
import { formatReadableDate } from '@/lib/export-utils';
import { Platform, PostingRound, PostStatus, SocialPost } from '@/types/dashboard';
import { StatusBadge } from '@/components/ui/StatusBadge';

interface QuickInlineState {
  vehicle: string;
  routeOrLocation: string;
  postUrl: string;
  status: PostStatus;
}

const CORE_CHANNELS: {
  platform: Exclude<Platform, 'Facebook Group'>;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  accentBg: string;
  placeholderUrl: string;
}[] = [
  {
    platform: 'X',
    title: 'X (Twitter)',
    subtitle: 'Official Handle: @CWTravels93',
    icon: <Share2 className="h-5 w-5 text-[#0F172A]" />,
    accentBg: 'bg-[#0F172A]/8',
    placeholderUrl: 'https://x.com/CWTravels93/status/...',
  },
  {
    platform: 'TikTok',
    title: 'TikTok',
    subtitle: 'Short video / photo post',
    icon: <Video className="h-5 w-5 text-rose-600" />,
    accentBg: 'bg-rose-50',
    placeholderUrl: 'https://www.tiktok.com/@citywidetravels/video/...',
  },
  {
    platform: 'Meta',
    title: 'Meta (Facebook + Instagram)',
    subtitle: 'Facebook Page & Instagram feed',
    icon: <Globe className="h-5 w-5 text-[#1D4ED8]" />,
    accentBg: 'bg-blue-50',
    placeholderUrl: 'https://facebook.com/citywidetravels/posts/...',
  },
];

export function DailyPostingHub() {
  const {
    posts,
    fbGroups,
    selectedDate,
    openCreateDrawer,
    openEditDrawer,
    addPost,
    logFullRound,
    updatePost,
    isReadOnly,
  } = useDashboard();

  const dayPosts = useMemo(
    () => posts.filter((p) => p.date === selectedDate),
    [posts, selectedDate]
  );

  const progress = useMemo(() => computeDailyRoundProgress(dayPosts), [dayPosts]);
  const [activeRound, setActiveRound] = useState<PostingRound>(progress.nextRound);
  const [inlineForms, setInlineForms] = useState<Record<string, QuickInlineState>>({});
  const [loggingAll, setLoggingAll] = useState(false);

  const getInlineForm = (key: string): QuickInlineState =>
    inlineForms[key] || {
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport',
      postUrl: '',
      status: 'Posted',
    };

  const setInlineField = (key: string, patch: Partial<QuickInlineState>) => {
    setInlineForms((prev) => ({
      ...prev,
      [key]: { ...getInlineForm(key), ...patch },
    }));
  };

  const activeGroups = useMemo(() => {
    const active = fbGroups.filter((g) => g.isActive);
    return active.length >= 3 ? active : fbGroups;
  }, [fbGroups]);

  const roundPosts = useMemo(
    () => dayPosts.filter((p) => (p.round || 1) === activeRound),
    [dayPosts, activeRound]
  );

  const fbGroupRoundPosts = useMemo(
    () => roundPosts.filter((p) => p.platform === 'Facebook Group'),
    [roundPosts]
  );

  const fbGroupPostedInRound = fbGroupRoundPosts.filter((p) => p.status === 'Posted').length;

  const handleQuickLogChannel = async (
    platform: Platform,
    key: string,
    groupName?: string
  ) => {
    if (isReadOnly) return;
    const f = getInlineForm(key);
    const vehicleObj = FLEET_VEHICLES.find((v) => v.name === f.vehicle);
    await addPost({
      date: selectedDate,
      round: activeRound,
      platform,
      groupName,
      vehicle: f.vehicle,
      routeOrLocation: f.routeOrLocation || 'Manchester Airport',
      caption:
        vehicleObj?.sampleCaption ||
        `${f.vehicle} transfer showcase for ${f.routeOrLocation} — Citywide Travels.`,
      hashtags:
        vehicleObj?.sampleHashtags ||
        '#CitywideTravels #ManchesterAirport #CWTravels93 #UKTransfers',
      postUrl: f.postUrl.trim(),
      status: f.status,
    });
    setInlineField(key, { postUrl: '' });
  };

  const handleOneClickCompleteRound = async () => {
    if (isReadOnly || loggingAll) return;
    setLoggingAll(true);
    await logFullRound({
      round: activeRound,
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport',
      fbGroupCount: 5,
    });
    setLoggingAll(false);
  };

  const cycleStatus = async (post: SocialPost, nextStatus: PostStatus) => {
    if (isReadOnly) return;
    await updatePost(post.id, { status: nextStatus });
  };

  const currentRoundMeta = DAILY_ROUNDS[activeRound - 1];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#10B981]/12 px-3 py-0.5 text-xs font-bold text-[#047857]">
            4×4 Daily Checklist ({progress.completedSlots} / 16 Done)
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
            Daily Posting Hub — {formatReadableDate(selectedDate)}
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Pick a shift below (Morning, Midday, Night, Late Night — 16:00–20:00 Academy hours skipped) and tick off X, TikTok, Meta &amp; FB Groups.
          </p>
        </div>

        <button
          type="button"
          disabled={isReadOnly || loggingAll}
          onClick={handleOneClickCompleteRound}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1E40AF] disabled:opacity-50 cursor-pointer shrink-0"
        >
          <Rocket className="h-4 w-4" />
          {loggingAll
            ? 'Saving Round...'
            : `1-Click Complete Round ${activeRound} (All 4 Platforms)`}
        </button>
      </div>

      {/* 4 Round Switcher Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {DAILY_ROUNDS.map((r) => {
          const isSelected = activeRound === r.round;
          const doneCount = FOUR_CHANNELS.filter(
            (c) => progress.matrix[r.round][c.platform].length > 0
          ).length;
          const isComplete = doneCount === 4;

          return (
            <button
              key={r.round}
              type="button"
              onClick={() => setActiveRound(r.round)}
              className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#1D4ED8] bg-white ring-2 ring-[#1D4ED8]/20 shadow-xs'
                  : isComplete
                  ? 'border-[#10B981]/40 bg-[#10B981]/[0.04] hover:bg-white'
                  : 'border-[#E2E8F0] bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A]">{r.name}</span>
                {isComplete ? (
                  <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                ) : (
                  <span className="text-xs font-bold text-[#1D4ED8]">{doneCount}/4</span>
                )}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">{r.timeWindow}</div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${
                    isComplete ? 'bg-[#10B981]' : 'bg-[#1D4ED8]'
                  }`}
                  style={{ width: `${(doneCount / 4) * 100}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Core Platform Cards (X, TikTok, Meta) for Selected Round */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {CORE_CHANNELS.map((channel) => {
          const channelPosts = roundPosts.filter((p) => p.platform === channel.platform);
          const isCompleted = channelPosts.some((p) => p.status === 'Posted');
          const inlineKey = `r${activeRound}-${channel.platform}`;
          const formVal = getInlineForm(inlineKey);

          return (
            <div
              key={channel.platform}
              className={`flex flex-col rounded-xl border bg-white shadow-2xs transition-all ${
                isCompleted ? 'border-[#10B981]/50' : 'border-[#E2E8F0]'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between border-b border-[#E2E8F0] p-4.5">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${channel.accentBg}`}
                  >
                    {channel.icon}
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">{channel.title}</h2>
                    <p className="text-xs text-slate-500">
                      {currentRoundMeta.shortLabel} • {channel.subtitle}
                    </p>
                  </div>
                </div>
                {isCompleted ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/12 px-2.5 py-1 text-[11px] font-bold text-[#047857]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                    Done
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F59E0B]/12 px-2.5 py-1 text-[11px] font-bold text-[#B45309]">
                    <Circle className="h-3 w-3 text-[#F59E0B]" />
                    To Do
                  </span>
                )}
              </div>

              {/* Logged Entries for Selected Round */}
              <div className="flex-1 p-4 space-y-3">
                {channelPosts.length > 0 ? (
                  channelPosts.map((post) => (
                    <div
                      key={post.id}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0F172A] truncate">
                          {post.vehicle}
                        </span>
                        <StatusBadge status={post.status} />
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2">{post.caption}</p>
                      <div className="flex items-center justify-between pt-1 border-t border-[#E2E8F0]/80">
                        <div className="flex items-center gap-1">
                          {(['Draft', 'Scheduled', 'Posted'] as PostStatus[]).map((st) => (
                            <button
                              key={st}
                              type="button"
                              disabled={isReadOnly}
                              onClick={() => cycleStatus(post, st)}
                              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold cursor-pointer disabled:opacity-50 ${
                                post.status === st
                                  ? st === 'Posted'
                                    ? 'bg-[#10B981] text-white'
                                    : st === 'Scheduled'
                                    ? 'bg-[#1D4ED8] text-white'
                                    : 'bg-[#F59E0B] text-white'
                                  : 'bg-white border border-[#E2E8F0] text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5">
                          {post.postUrl && (
                            <a
                              href={post.postUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded p-1 text-slate-500 hover:bg-white hover:text-[#1D4ED8]"
                              title="Open live URL"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => openEditDrawer(post)}
                            className="rounded p-1 text-slate-500 hover:bg-white hover:text-[#0F172A] cursor-pointer"
                            title="Edit full post details"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC]/60 px-4 py-4 text-center">
                    <p className="text-xs font-medium text-slate-600">
                      Not posted yet for {currentRoundMeta.name}
                    </p>
                  </div>
                )}

                {/* Inline Quick-Log Form */}
                <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Quick Save — Round {activeRound}
                    </span>
                    <button
                      type="button"
                      disabled={isReadOnly}
                      onClick={() =>
                        openCreateDrawer({
                          platform: channel.platform,
                          date: selectedDate,
                          round: activeRound,
                        })
                      }
                      className="text-[11px] font-semibold text-[#1D4ED8] hover:underline cursor-pointer disabled:opacity-50"
                    >
                      Full Form →
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <select
                      disabled={isReadOnly}
                      value={formVal.vehicle}
                      onChange={(e) => setInlineField(inlineKey, { vehicle: e.target.value })}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1.5 text-xs text-[#0F172A]"
                    >
                      {FLEET_VEHICLES.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      disabled={isReadOnly}
                      value={formVal.routeOrLocation}
                      onChange={(e) =>
                        setInlineField(inlineKey, { routeOrLocation: e.target.value })
                      }
                      placeholder="Route / Location"
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1.5 text-xs text-[#0F172A]"
                    />
                  </div>

                  <input
                    type="url"
                    disabled={isReadOnly}
                    value={formVal.postUrl}
                    onChange={(e) => setInlineField(inlineKey, { postUrl: e.target.value })}
                    placeholder={channel.placeholderUrl}
                    className="w-full rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#0F172A]"
                  />

                  <button
                    type="button"
                    disabled={isReadOnly}
                    onClick={() => handleQuickLogChannel(channel.platform, inlineKey)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-50 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Mark {channel.platform} Done (R{activeRound})
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dedicated Facebook Groups Tracker for Selected Round */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-[#0F172A]">
                  Facebook Groups — {currentRoundMeta.name}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    fbGroupPostedInRound >= 3
                      ? 'bg-[#10B981]/15 text-[#047857]'
                      : 'bg-[#F59E0B]/15 text-[#B45309]'
                  }`}
                >
                  {fbGroupPostedInRound} Groups Posted in R{activeRound}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Tick off 3–6 Facebook community groups for this round.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/groups"
              className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Manage Groups
            </Link>
            <button
              type="button"
              disabled={isReadOnly}
              onClick={() =>
                openCreateDrawer({
                  platform: 'Facebook Group',
                  date: selectedDate,
                  round: activeRound,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-50 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Log Custom Group
            </button>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {activeGroups.map((group, idx) => {
            const groupPost = fbGroupRoundPosts.find(
              (p) => (p.groupName || '').toLowerCase() === group.name.toLowerCase()
            );
            const isPosted = groupPost?.status === 'Posted';
            const gKey = `r${activeRound}-fbgrp-${group.id}`;
            const formVal = getInlineForm(gKey);

            return (
              <div
                key={group.id}
                className={`flex flex-col justify-between rounded-xl border p-4 transition-all ${
                  isPosted
                    ? 'border-[#10B981]/45 bg-[#10B981]/[0.04]'
                    : 'border-[#E2E8F0] bg-white'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0F172A] text-[11px] font-bold text-white">
                      #{idx + 1}
                    </span>
                    {groupPost ? (
                      <StatusBadge status={groupPost.status} />
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-400">Not Posted</span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-sm font-bold text-[#0F172A] leading-snug">
                    {group.name}
                  </h3>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      {group.region} • {group.membersLabel}
                    </span>
                    {group.url && (
                      <a
                        href={group.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 font-semibold text-[#1D4ED8] hover:underline"
                      >
                        Open <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
                  {groupPost ? (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#047857]">
                        ✓ Posted ({groupPost.vehicle})
                      </span>
                      <button
                        type="button"
                        onClick={() => openEditDrawer(groupPost)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Pencil className="h-3 w-3" /> Edit
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <select
                        disabled={isReadOnly}
                        value={formVal.vehicle}
                        onChange={(e) => setInlineField(gKey, { vehicle: e.target.value })}
                        className="w-full rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1.5 text-xs text-[#0F172A]"
                      >
                        {FLEET_VEHICLES.map((v) => (
                          <option key={v.id} value={v.name}>
                            {v.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        disabled={isReadOnly}
                        onClick={() =>
                          handleQuickLogChannel('Facebook Group', gKey, group.name)
                        }
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1D4ED8] bg-[#1D4ED8]/5 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Mark Group Posted (R{activeRound})
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
