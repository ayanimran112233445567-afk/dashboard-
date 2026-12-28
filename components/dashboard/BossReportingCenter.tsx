'use client';

import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MessageSquare,
  RefreshCw,
  UserCheck,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import {
  formatReadableDate,
  generateEmailReport,
  generateWhatsAppReport,
  MANAGER_NAME,
} from '@/lib/export-utils';
import { SegmentedTabs } from '@/components/ui/SegmentedTabs';
import { PlatformBadge } from '@/components/ui/PlatformBadge';
import { StatusBadge } from '@/components/ui/StatusBadge';

type ReportFormat = 'whatsapp' | 'email';

export function BossReportingCenter() {
  const { posts, selectedDate, setSelectedDate, addToast } = useDashboard();
  const [formatTab, setFormatTab] = useState<ReportFormat>('whatsapp');
  const [generatedAt, setGeneratedAt] = useState<string>('Live sync');
  const [copiedType, setCopiedType] = useState<'whatsapp' | 'email' | null>(null);

  const dayPosts = useMemo(
    () => posts.filter((p) => p.date === selectedDate),
    [posts, selectedDate]
  );

  const postedPosts = useMemo(
    () => dayPosts.filter((p) => p.status === 'Posted'),
    [dayPosts]
  );

  const vehiclesUsed = useMemo(
    () => Array.from(new Set(postedPosts.map((p) => p.vehicle).filter(Boolean))),
    [postedPosts]
  );

  const whatsAppText = useMemo(
    () => generateWhatsAppReport(posts, selectedDate),
    [posts, selectedDate]
  );

  const emailReport = useMemo(
    () => generateEmailReport(posts, selectedDate),
    [posts, selectedDate]
  );

  const handleGenerate = () => {
    const now = new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setGeneratedAt(now);
    addToast({
      title: 'Daily Report Generated',
      description: `Compiled ${postedPosts.length} published posts for ${MANAGER_NAME}.`,
      variant: 'success',
    });
  };

  const handleCopy = async (type: ReportFormat) => {
    const content =
      type === 'whatsapp'
        ? whatsAppText
        : `Subject: ${emailReport.subject}\n\n${emailReport.body}`;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedType(type);
      addToast({
        title:
          type === 'whatsapp'
            ? 'Copied for WhatsApp'
            : 'Copied for Email',
        description: `Formatted report for ${MANAGER_NAME} is ready to paste.`,
        variant: 'success',
      });
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      addToast({
        title: 'Clipboard access blocked',
        description: 'Select and copy the report text from the preview box.',
        variant: 'warning',
      });
    }
  };

  const mailtoHref = `mailto:?subject=${encodeURIComponent(
    emailReport.subject
  )}&body=${encodeURIComponent(emailReport.body)}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#0F172A]/8 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0F172A]">
            Boss Reporting Center
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
            Executive Daily Operations Report
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            One-click formatted summary tailored for Manager{' '}
            <strong className="text-[#0F172A]">{MANAGER_NAME}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2">
            <Calendar className="h-3.5 w-3.5 text-slate-500" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="text-xs font-semibold text-[#0F172A] focus:outline-none cursor-pointer"
            />
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#1E293B] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Generate Daily Report
          </button>

          <button
            type="button"
            onClick={() => handleCopy('whatsapp')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#059669] cursor-pointer"
          >
            {copiedType === 'whatsapp' ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <MessageSquare className="h-3.5 w-3.5" />
            )}
            Copy for WhatsApp
          </button>

          <button
            type="button"
            onClick={() => handleCopy('email')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#1E40AF] cursor-pointer"
          >
            {copiedType === 'email' ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Mail className="h-3.5 w-3.5" />
            )}
            Copy for Email
          </button>
        </div>
      </div>

      {/* Recipient & Metrics Banner */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <UserCheck className="h-4 w-4 text-[#1D4ED8]" />
            Recipient
          </div>
          <div className="mt-1.5 text-sm font-bold text-[#0F172A]">{MANAGER_NAME}</div>
          <div className="text-[11px] text-slate-500">Operations Manager • Citywide Travels</div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="text-xs font-semibold text-slate-500">Report Date</div>
          <div className="mt-1.5 text-sm font-bold text-[#0F172A]">
            {formatReadableDate(selectedDate)}
          </div>
          <div className="text-[11px] text-slate-500">Compiled at {generatedAt}</div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="text-xs font-semibold text-slate-500">Published Links Ready</div>
          <div className="mt-1.5 text-2xl font-bold text-[#10B981]">
            {postedPosts.length}{' '}
            <span className="text-xs font-medium text-slate-400">
              / {dayPosts.length} total logged
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
          <div className="text-xs font-semibold text-slate-500">Fleet Vehicles Featured</div>
          <div className="mt-1.5 text-xs font-bold text-[#0F172A] leading-snug">
            {vehiclesUsed.length > 0 ? vehiclesUsed.join(', ') : 'None posted yet'}
          </div>
        </div>
      </div>

      {/* Main Split: Live Formatted Preview + Structured Audit List */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Formatted Output Preview */}
        <div className="lg:col-span-7 rounded-xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#1D4ED8]" />
              <span className="text-sm font-bold text-[#0F172A]">Formatted Report Output</span>
            </div>

            <SegmentedTabs<ReportFormat>
              size="sm"
              value={formatTab}
              onChange={setFormatTab}
              options={[
                { value: 'whatsapp', label: 'WhatsApp Format' },
                { value: 'email', label: 'Email Format' },
              ]}
            />
          </div>

          <div className="p-5 flex-1">
            {formatTab === 'email' && (
              <div className="mb-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs">
                <span className="font-bold text-slate-500 uppercase tracking-wider mr-2">
                  Subject:
                </span>
                <span className="font-semibold text-[#0F172A]">{emailReport.subject}</span>
              </div>
            )}

            <pre className="whitespace-pre-wrap break-words rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-[#0F172A] max-h-[520px] overflow-y-auto">
              {formatTab === 'whatsapp' ? whatsAppText : emailReport.body}
            </pre>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5">
            <span className="text-xs text-slate-500">
              Automatically updates whenever posts are logged or toggled to Posted.
            </span>
            <div className="flex items-center gap-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Mail className="h-3.5 w-3.5" /> Open Mail App
              </a>
              <button
                type="button"
                onClick={() => handleCopy(formatTab)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy {formatTab === 'whatsapp' ? 'WhatsApp' : 'Email'} Text
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Included Posts Verification */}
        <div className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden">
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
            <h2 className="text-sm font-bold text-[#0F172A]">
              Included Entries ({selectedDate})
            </h2>
            <p className="text-xs text-slate-500">
              Live URLs included in Manager Muhammad Mudassar Tabussam&apos;s report
            </p>
          </div>

          <div className="divide-y divide-[#E2E8F0] max-h-[560px] overflow-y-auto">
            {dayPosts.length > 0 ? (
              dayPosts.map((post) => (
                <div key={post.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <PlatformBadge platform={post.platform} />
                    <StatusBadge status={post.status} />
                  </div>
                  <div className="text-xs font-bold text-[#0F172A]">
                    {post.vehicle}{' '}
                    <span className="font-normal text-slate-400">•</span>{' '}
                    <span className="font-medium text-slate-600">
                      {post.groupName || post.routeOrLocation}
                    </span>
                  </div>
                  {post.postUrl ? (
                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline break-all"
                    >
                      {post.postUrl} <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  ) : (
                    <span className="text-[11px] italic text-amber-600">
                      Live URL not attached yet
                    </span>
                  )}
                </div>
              ))
            ) : (
              <div className="p-10 text-center">
                <p className="text-xs font-semibold text-slate-600">
                  No posts logged for {selectedDate}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Pick another date above or log today&apos;s posts in the Daily Posting Hub.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
