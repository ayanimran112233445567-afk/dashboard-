'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  ExternalLink,
  Link2,
  MapPin,
  Pencil,
  Send,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import { parseQuickLogCommand } from '@/lib/ai-parser';
import { PlatformBadge } from '@/components/ui/PlatformBadge';
import { StatusBadge } from '@/components/ui/StatusBadge';

const SAMPLE_PROMPTS = [
  'Posted Mercedes Vito Manchester Airport photo on X and 3 FB groups, link: https://x.com/CWTravels93/status/18952091',
  'Scheduled Ford Tourneo Custom Terminal 2 arrivals walkaround reel on TikTok #ManchesterAirport #8Seater',
  'Posted Skoda Superb Estate Manchester Airport to London Heathrow on Meta, link: https://facebook.com/citywidetravels/posts/918273',
  'Drafted Toyota Corolla Manchester Piccadilly hybrid saloon offer for X and 2 FB groups',
];

export function AiQuickLog() {
  const {
    posts,
    fbGroups,
    aiLogs,
    selectedDate,
    addPostsBatch,
    openEditDrawer,
    firebaseConnected,
    isReadOnly,
  } = useDashboard();

  const [command, setCommand] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const livePreview = useMemo(() => {
    if (!command.trim()) return null;
    return parseQuickLogCommand(command, selectedDate, fbGroups);
  }, [command, selectedDate, fbGroups]);

  const submitCommand = async () => {
    if (!command.trim() || !livePreview || isReadOnly || submitting) return;

    setSubmitting(true);
    await addPostsBatch(livePreview.posts, {
      rawInput: command.trim(),
      timestamp: new Date().toISOString(),
      summary: `Created ${livePreview.posts.length} record${
        livePreview.posts.length > 1 ? 's' : ''
      } (${livePreview.detectedPlatforms.join(', ')})`,
      parsedPlatforms: livePreview.detectedPlatforms,
      parsedVehicle: livePreview.detectedVehicle,
      parsedRoute: livePreview.detectedRoute,
      parsedStatus: livePreview.detectedStatus,
      parsedUrl: livePreview.detectedUrl,
    });
    setCommand('');
    setSubmitting(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitCommand();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#1D4ED8]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
            <Sparkles className="h-3 w-3" />
            AI Quick-Log &amp; Auto-Save
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
            Plain-English Posting Command Center
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Type natural updates — the parser extracts platform, vehicle, route, link &amp; status and auto-saves straight to Firestore.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-lg border border-[#10B981]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#047857]">
          <Cloud className="h-4 w-4 text-[#10B981]" />
          {firebaseConnected ? 'Instant Firestore Write Enabled' : 'Instant Local Cloud-Sync Enabled'}
        </div>
      </div>

      {/* Main Command Panel + Live Extraction Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          {/* Input Card */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <label
                htmlFor="ai-command-input"
                className="text-xs font-bold uppercase tracking-wider text-[#0F172A]"
              >
                Enter Update for {selectedDate}
              </label>
              <span className="text-[11px] font-medium text-slate-500">
                Press Enter or click Auto-Save
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <textarea
                id="ai-command-input"
                rows={4}
                disabled={isReadOnly}
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void submitCommand();
                  }
                }}
                placeholder='Example: "Posted Mercedes Vito Manchester Airport photo on X and 3 FB groups, link: https://x.com/CWTravels93/status/18952091"'
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-sm text-[#0F172A] leading-relaxed placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 disabled:opacity-60"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                  {livePreview ? (
                    <span className="font-semibold text-[#1D4ED8]">
                      Ready to auto-save {livePreview.posts.length}{' '}
                      {livePreview.posts.length === 1 ? 'post record' : 'post records'}
                    </span>
                  ) : (
                    <span>Supports multi-platform commands like &ldquo;on X and 3 FB groups&rdquo;</span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isReadOnly || !command.trim() || submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#1E40AF] disabled:bg-slate-300 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Parse &amp; Auto-Save to Cloud
                </button>
              </div>
            </form>

            {/* Quick Example Chips */}
            <div className="mt-5 border-t border-[#E2E8F0] pt-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                One-Click Example Commands
              </p>
              <div className="grid grid-cols-1 gap-2">
                {SAMPLE_PROMPTS.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    disabled={isReadOnly}
                    onClick={() => setCommand(sample)}
                    className="flex items-start gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left text-xs text-slate-700 hover:border-[#1D4ED8]/40 hover:bg-blue-50/40 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Zap className="h-3.5 w-3.5 text-[#1D4ED8] shrink-0 mt-0.5" />
                    <span className="leading-snug">{sample}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-Time Parsed Preview */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#0F172A]">
                Live AI Extraction Preview
              </h2>
              {livePreview && (
                <span className="rounded-full bg-[#10B981]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
                  {livePreview.posts.length} Firestore{' '}
                  {livePreview.posts.length === 1 ? 'Doc' : 'Docs'} Queued
                </span>
              )}
            </div>

            {livePreview ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <Truck className="h-3 w-3" /> Vehicle
                    </div>
                    <div className="mt-1 text-xs font-bold text-[#0F172A]">
                      {livePreview.detectedVehicle}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <MapPin className="h-3 w-3" /> Route
                    </div>
                    <div className="mt-1 text-xs font-bold text-[#0F172A] truncate">
                      {livePreview.detectedRoute}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Status
                    </div>
                    <div className="mt-1">
                      <StatusBadge status={livePreview.detectedStatus} />
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <Link2 className="h-3 w-3" /> Link
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#1D4ED8] truncate">
                      {livePreview.detectedUrl || 'None detected'}
                    </div>
                  </div>
                </div>

                {/* Individual Documents Preview */}
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Entries to be Auto-Saved
                  </p>
                  {livePreview.posts.map((item, idx) => (
                    <div
                      key={`${item.platform}-${item.groupName || idx}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <PlatformBadge platform={item.platform} />
                        <span className="font-semibold text-[#0F172A] truncate">
                          {item.groupName ? item.groupName : item.vehicle}
                        </span>
                        <span className="text-slate-400 hidden sm:inline">•</span>
                        <span className="text-slate-500 truncate hidden sm:inline">
                          {item.routeOrLocation}
                        </span>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] py-8 px-4 text-center">
                <Sparkles className="mx-auto h-6 w-6 text-slate-300" />
                <p className="mt-2 text-xs font-semibold text-slate-600">
                  Start typing an update above to preview structured extraction
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Recognizes all 7 Citywide Travels vehicles, X, TikTok, Meta, FB Group counts, routes &amp; URLs.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Auto-Saved Session Log Feed */}
        <div className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-white shadow-2xs flex flex-col overflow-hidden">
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">Auto-Save Activity Feed</h2>
              <p className="text-xs text-slate-500">Recent AI-parsed commands &amp; created records</p>
            </div>
            <span className="rounded-full bg-[#1D4ED8]/10 px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">
              {aiLogs.length} Logged
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E2E8F0] max-h-[620px]">
            {aiLogs.length > 0 ? (
              aiLogs.map((log) => {
                const matchedPosts = posts.filter((p) =>
                  log.createdPostIds.includes(p.id)
                );
                return (
                  <div key={log.id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#047857]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                        {log.summary}
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0">
                        {new Date(log.timestamp).toLocaleTimeString('en-GB', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    <p className="rounded-lg bg-[#F4F6F9] px-3 py-2 text-xs text-slate-700 italic">
                      &ldquo;{log.rawInput}&rdquo;
                    </p>

                    <div className="space-y-1.5">
                      {matchedPosts.map((post) => (
                        <div
                          key={post.id}
                          className="flex items-center justify-between gap-2 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <PlatformBadge platform={post.platform} />
                            <span className="truncate font-medium text-[#0F172A]">
                              {post.groupName || post.vehicle}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            {post.postUrl && (
                              <a
                                href={post.postUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 text-slate-400 hover:text-[#1D4ED8]"
                              >
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => openEditDrawer(post)}
                              className="p-1 text-slate-400 hover:text-[#0F172A] cursor-pointer"
                              title="Edit record"
                            >
                              <Pencil className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-10 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-slate-300" />
                <p className="mt-2.5 text-xs font-semibold text-slate-600">
                  No AI Quick-Log commands submitted in this session yet
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Try clicking one of the sample commands on the left to see instant multi-post parsing and auto-save in action.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
