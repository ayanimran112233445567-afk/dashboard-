'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  ExternalLink,
  Hash,
  Link2,
  Loader2,
  MapPin,
  Save,
  Trash2,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import { FLEET_VEHICLES } from '@/lib/mock-data';
import { Platform, PostingRound, PostStatus, SocialPostInput } from '@/types/dashboard';
import { DAILY_ROUNDS } from '@/lib/mock-data';
import { StatusBadge } from './StatusBadge';

const DRAFT_STORAGE_KEY = 'citywide_new_post_draft_v1';

const PLATFORMS: { value: Platform; label: string }[] = [
  { value: 'X', label: 'X (@CWTravels93)' },
  { value: 'TikTok', label: 'TikTok' },
  { value: 'Meta', label: 'Meta (FB & IG Page)' },
  { value: 'Facebook Group', label: 'Facebook Group' },
];

const STATUSES: PostStatus[] = ['Draft', 'Scheduled', 'Posted'];

export function PostDrawer() {
  const {
    drawerState,
    closeDrawer,
    selectedDate,
    fbGroups,
    addPost,
    updatePost,
    deletePost,
    isReadOnly,
  } = useDashboard();

  const [form, setForm] = useState<SocialPostInput>({
    date: selectedDate,
    round: 1,
    platform: 'X',
    groupName: '',
    vehicle: FLEET_VEHICLES[6].name, // Mercedes Vito default
    routeOrLocation: 'Manchester Airport',
    caption: '',
    hashtags: '#CitywideTravels #ManchesterAirport #UKTransfers',
    postUrl: '',
    status: 'Draft',
  });

  const [autoSaveIndicator, setAutoSaveIndicator] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const isInitialLoadRef = useRef(true);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync form state whenever drawer opens
  useEffect(() => {
    if (!drawerState.isOpen) {
      setConfirmDelete(false);
      setAutoSaveIndicator('idle');
      return;
    }

    isInitialLoadRef.current = true;
    setConfirmDelete(false);

    if (drawerState.mode === 'edit' && drawerState.editingPost) {
      const p = drawerState.editingPost;
      setForm({
        date: p.date,
        round: p.round || 1,
        platform: p.platform,
        groupName: p.groupName || '',
        vehicle: p.vehicle,
        routeOrLocation: p.routeOrLocation,
        caption: p.caption,
        hashtags: p.hashtags,
        postUrl: p.postUrl,
        imageUrl: p.imageUrl,
        status: p.status,
      });
    } else {
      let savedDraft: Partial<SocialPostInput> = {};
      try {
        const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (raw && !drawerState.prefill) {
          savedDraft = JSON.parse(raw);
        }
      } catch {
        // ignore
      }
      const pre = drawerState.prefill || {};
      const matchedVehicle = FLEET_VEHICLES.find((v) => v.name === (pre.vehicle || savedDraft.vehicle));
      setForm({
        date: pre.date || savedDraft.date || selectedDate,
        round: pre.round || savedDraft.round || 1,
        platform: pre.platform || savedDraft.platform || 'X',
        groupName:
          pre.groupName ||
          savedDraft.groupName ||
          (pre.platform === 'Facebook Group' ? fbGroups[0]?.name || '' : ''),
        vehicle: pre.vehicle || savedDraft.vehicle || 'Mercedes Vito',
        routeOrLocation: pre.routeOrLocation || savedDraft.routeOrLocation || 'Manchester Airport',
        caption: pre.caption ?? savedDraft.caption ?? matchedVehicle?.sampleCaption ?? '',
        hashtags:
          pre.hashtags ??
          savedDraft.hashtags ??
          matchedVehicle?.sampleHashtags ??
          '#CitywideTravels #ManchesterAirport #UKTransfers',
        postUrl: pre.postUrl ?? savedDraft.postUrl ?? '',
        status: pre.status || savedDraft.status || 'Draft',
      });
    }

    const t = setTimeout(() => {
      isInitialLoadRef.current = false;
    }, 100);
    return () => clearTimeout(t);
  }, [drawerState, selectedDate, fbGroups]);

  // Debounced auto-save for Edit mode (writes directly to Firestore / Store) & Create mode (persists draft)
  useEffect(() => {
    if (!drawerState.isOpen || isInitialLoadRef.current || isReadOnly) return;

    setAutoSaveIndicator('saving');
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    debounceTimerRef.current = setTimeout(async () => {
      if (drawerState.mode === 'edit' && drawerState.editingPost) {
        await updatePost(
          drawerState.editingPost.id,
          {
            ...form,
            groupName: form.platform === 'Facebook Group' ? form.groupName : '',
          },
          true
        );
        setAutoSaveIndicator('saved');
      } else {
        try {
          localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(form));
        } catch {
          // ignore
        }
        setAutoSaveIndicator('saved');
      }
    }, 650);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [form, drawerState, isReadOnly, updatePost]);

  if (!drawerState.isOpen) return null;

  const handleFieldChange = <K extends keyof SocialPostInput>(
    field: K,
    value: SocialPostInput[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'platform' && value === 'Facebook Group' && !prev.groupName) {
        next.groupName = fbGroups.find((g) => g.isActive)?.name || '';
      }
      return next;
    });
  };

  const applyVehicleTemplate = (vehicleName: string) => {
    const found = FLEET_VEHICLES.find((v) => v.name === vehicleName);
    if (!found) return;
    setForm((prev) => ({
      ...prev,
      vehicle: found.name,
      caption: prev.caption.trim() ? prev.caption : found.sampleCaption,
      hashtags: found.sampleHashtags,
    }));
  };

  const handleSubmitCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly) return;
    setSubmitting(true);
    const created = await addPost({
      ...form,
      groupName: form.platform === 'Facebook Group' ? form.groupName : undefined,
    });
    setSubmitting(false);
    if (created) {
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }
      closeDrawer();
    }
  };

  const handleDelete = async () => {
    if (!drawerState.editingPost || isReadOnly) return;
    await deletePost(drawerState.editingPost.id);
    closeDrawer();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-[1px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Slide-over panel */}
      <div className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#E2E8F0] bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4 bg-[#F8FAFC]">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-bold text-[#0F172A]">
                {drawerState.mode === 'edit' ? 'Edit Social Post Entry' : 'Log New Social Post'}
              </h2>
              <StatusBadge status={form.status} />
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
              {autoSaveIndicator === 'saving' ? (
                <span className="inline-flex items-center gap-1 text-[#1D4ED8] font-medium">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Auto-saving changes...
                </span>
              ) : autoSaveIndicator === 'saved' ? (
                <span className="inline-flex items-center gap-1 text-[#047857] font-medium">
                  <Cloud className="h-3 w-3 text-[#10B981]" />
                  {drawerState.mode === 'edit'
                    ? 'Auto-saved to cloud in real time'
                    : 'Draft auto-saved locally'}
                </span>
              ) : (
                <span>
                  {drawerState.mode === 'edit'
                    ? 'Edits auto-save automatically after typing.'
                    : 'Fill in operational details or use AI Quick-Log for instant entry.'}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-500 hover:bg-slate-50 hover:text-[#0F172A] cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <form
          id="post-drawer-form"
          onSubmit={handleSubmitCreate}
          className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
        >
          {isReadOnly && (
            <div className="rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-4 py-2.5 text-xs font-medium text-[#92400E]">
              Read-Only Viewer mode is active. Fields are locked until switched back to Admin in Settings.
            </div>
          )}

          {/* Row 1: Date & Posting Round */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Posting Date
              </label>
              <input
                type="date"
                required
                disabled={isReadOnly}
                value={form.date}
                onChange={(e) => handleFieldChange('date', e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Daily Round (1–4)
              </label>
              <select
                disabled={isReadOnly}
                value={form.round || 1}
                onChange={(e) =>
                  handleFieldChange('round', Number(e.target.value) as PostingRound)
                }
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              >
                {DAILY_ROUNDS.map((r) => (
                  <option key={r.round} value={r.round}>
                    {r.name} ({r.timeWindow})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 1b: Status */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Post Status
            </label>
            <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] p-1">
              {STATUSES.map((st) => {
                const active = form.status === st;
                const activeStyle =
                  st === 'Posted'
                    ? 'bg-[#10B981] text-white shadow-xs'
                    : st === 'Scheduled'
                    ? 'bg-[#1D4ED8] text-white shadow-xs'
                    : 'bg-[#F59E0B] text-white shadow-xs';
                return (
                  <button
                    key={st}
                    type="button"
                    disabled={isReadOnly}
                    onClick={() => handleFieldChange('status', st)}
                    className={`rounded-md py-1.5 text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 ${
                      active ? activeStyle : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Platform */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Target Platform
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PLATFORMS.map((p) => {
                const selected = form.platform === p.value;
                return (
                  <button
                    key={p.value}
                    type="button"
                    disabled={isReadOnly}
                    onClick={() => handleFieldChange('platform', p.value)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 ${
                      selected
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/5 text-[#1D4ED8] ring-1 ring-[#1D4ED8]/20'
                        : 'border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{p.label}</span>
                    {selected && <CheckCircle2 className="h-4 w-4 text-[#1D4ED8]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conditional: FB Group Selector */}
          {form.platform === 'Facebook Group' && (
            <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3.5 space-y-2.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-900">
                <Users className="h-3.5 w-3.5 text-indigo-600" />
                Facebook Community Group
              </label>
              <select
                disabled={isReadOnly}
                value={form.groupName || ''}
                onChange={(e) => handleFieldChange('groupName', e.target.value)}
                className="w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              >
                <option value="">Select a saved Facebook group...</option>
                {fbGroups.map((g) => (
                  <option key={g.id} value={g.name}>
                    {g.name} ({g.region})
                  </option>
                ))}
              </select>
              <input
                type="text"
                disabled={isReadOnly}
                placeholder="Or type a custom FB group name..."
                value={form.groupName || ''}
                onChange={(e) => handleFieldChange('groupName', e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          )}

          {/* Row 3: Vehicle & Route */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                <Truck className="h-3.5 w-3.5 text-slate-400" />
                Citywide Fleet Vehicle
              </label>
              <select
                disabled={isReadOnly}
                value={form.vehicle}
                onChange={(e) => applyVehicleTemplate(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              >
                <optgroup label="Saloon Fleet">
                  {FLEET_VEHICLES.filter((v) => v.category === 'Saloon').map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Estate Fleet">
                  {FLEET_VEHICLES.filter((v) => v.category === 'Estate').map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="8-Seater Van / MPV">
                  {FLEET_VEHICLES.filter((v) => v.category === 'Van').map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Other">
                  <option value="General Fleet">General Fleet / Brand Post</option>
                </optgroup>
              </select>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                Route / Location
              </label>
              <input
                type="text"
                required
                disabled={isReadOnly}
                placeholder="e.g. Manchester Airport T2 → Cheshire"
                value={form.routeOrLocation}
                onChange={(e) => handleFieldChange('routeOrLocation', e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>
          </div>

          {/* Live Post URL */}
          <div>
            <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Link2 className="h-3.5 w-3.5 text-slate-400" />
                Live Post URL
              </span>
              {form.postUrl && (
                <a
                  href={form.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1D4ED8] hover:underline normal-case"
                >
                  Open Link <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </label>
            <input
              type="url"
              disabled={isReadOnly}
              placeholder="https://x.com/CWTravels93/status/..."
              value={form.postUrl}
              onChange={(e) => handleFieldChange('postUrl', e.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
            />
          </div>

          {/* Caption */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Post Caption / Copy
            </label>
            <textarea
              rows={4}
              required
              disabled={isReadOnly}
              placeholder="Write or paste the published caption..."
              value={form.caption}
              onChange={(e) => handleFieldChange('caption', e.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#0F172A] leading-relaxed focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
            />
          </div>

          {/* Hashtags */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              <Hash className="h-3.5 w-3.5 text-slate-400" />
              Hashtags
            </label>
            <input
              type="text"
              disabled={isReadOnly}
              placeholder="#CitywideTravels #ManchesterAirport #UKTransfers"
              value={form.hashtags}
              onChange={(e) => handleFieldChange('hashtags', e.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#1D4ED8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
            />
          </div>
        </form>

        {/* Drawer Footer */}
        <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          {drawerState.mode === 'edit' && !isReadOnly ? (
            confirmDelete ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                >
                  Confirm Delete
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Post
              </button>
            )
          ) : (
            <span className="text-xs text-slate-500">
              {drawerState.mode === 'create' ? 'Syncs instantly to Firestore' : ''}
            </span>
          )}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={closeDrawer}
              className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {drawerState.mode === 'edit' ? 'Done' : 'Cancel'}
            </button>

            {drawerState.mode === 'create' && !isReadOnly && (
              <button
                type="submit"
                form="post-drawer-form"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#1E293B] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                Save & Publish Entry
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
