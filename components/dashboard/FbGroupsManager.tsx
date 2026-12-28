'use client';

import React, { useState } from 'react';
import {
  ExternalLink,
  MapPin,
  Pencil,
  Plus,
  Save,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import { FbGroup } from '@/types/dashboard';
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';

const EMPTY_GROUP: Omit<FbGroup, 'id'> = {
  name: '',
  url: '',
  region: 'Greater Manchester',
  membersLabel: '',
  isActive: true,
  priority: 'Core Daily',
  notes: '',
};

export function FbGroupsManager() {
  const {
    fbGroups,
    posts,
    addFbGroup,
    updateFbGroup,
    deleteFbGroup,
    openCreateDrawer,
    isReadOnly,
  } = useDashboard();

  const [form, setForm] = useState<Omit<FbGroup, 'id'>>(EMPTY_GROUP);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const startAdd = () => {
    setEditingId(null);
    setForm(EMPTY_GROUP);
    setShowForm(true);
  };

  const startEdit = (group: FbGroup) => {
    setEditingId(group.id);
    setForm({
      name: group.name,
      url: group.url,
      region: group.region,
      membersLabel: group.membersLabel,
      isActive: group.isActive,
      priority: group.priority,
      notes: group.notes || '',
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || isReadOnly) return;

    if (editingId) {
      await updateFbGroup(editingId, form);
    } else {
      await addFbGroup(form);
    }
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_GROUP);
  };

  const activeCount = fbGroups.filter((g) => g.isActive).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
            FB Groups Manager
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
            Reusable Facebook Community Groups
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Save group names &amp; URLs to power the Daily Posting Hub checklist and AI Quick-Log parser ({activeCount} active).
          </p>
        </div>

        <button
          type="button"
          disabled={isReadOnly}
          onClick={startAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#1E40AF] disabled:opacity-50 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Facebook Group
        </button>
      </div>

      {/* Add / Edit Inline Form Panel */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[#1D4ED8]/35 bg-white p-5 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <h2 className="text-sm font-bold text-[#0F172A]">
              {editingId ? 'Edit Saved Facebook Group' : 'Register New Facebook Group'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Group Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Manchester Airport Transfers & Travel Tips"
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Facebook Group URL *
              </label>
              <input
                type="url"
                required
                value={form.url}
                onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
                placeholder="https://facebook.com/groups/..."
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Target Region / Catchment
              </label>
              <input
                type="text"
                value={form.region}
                onChange={(e) => setForm((f) => ({ ...f, region: e.target.value }))}
                placeholder="e.g. Cheshire & South Manchester"
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Audience Size Label
              </label>
              <input
                type="text"
                value={form.membersLabel}
                onChange={(e) => setForm((f) => ({ ...f, membersLabel: e.target.value }))}
                placeholder="e.g. 32.4K members"
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Rotation Priority
              </label>
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    priority: e.target.value as 'Core Daily' | 'Secondary',
                  }))
                }
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              >
                <option value="Core Daily">Core Daily (Top 3)</option>
                <option value="Secondary">Secondary Rotation</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Posting Notes
              </label>
              <input
                type="text"
                value={form.notes || ''}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                placeholder="e.g. Promo posts allowed Tue/Thu/Sun"
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              {editingId ? 'Save Group Changes' : 'Save Facebook Group'}
            </button>
          </div>
        </form>
      )}

      {/* Groups Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {fbGroups.map((group) => {
          const totalGroupPosts = posts.filter(
            (p) =>
              p.platform === 'Facebook Group' &&
              (p.groupName || '').toLowerCase() === group.name.toLowerCase() &&
              p.status === 'Posted'
          ).length;

          return (
            <div
              key={group.id}
              className={`flex flex-col justify-between rounded-xl border bg-white p-5 shadow-2xs transition-all ${
                group.isActive ? 'border-[#E2E8F0]' : 'border-slate-200 opacity-70'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        group.priority === 'Core Daily'
                          ? 'bg-[#1D4ED8]/10 text-[#1D4ED8]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {group.priority}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {totalGroupPosts} posts logged
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-slate-500">
                      {group.isActive ? 'Active' : 'Paused'}
                    </span>
                    <ToggleSwitch
                      checked={group.isActive}
                      disabled={isReadOnly}
                      label={`Toggle ${group.name}`}
                      onChange={(checked) => updateFbGroup(group.id, { isActive: checked })}
                    />
                  </div>
                </div>

                <h3 className="mt-3 text-sm font-bold text-[#0F172A] leading-snug">
                  {group.name}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {group.region}
                  </span>
                  {group.membersLabel && (
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      {group.membersLabel}
                    </span>
                  )}
                </div>

                {group.notes && (
                  <p className="mt-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2 text-xs text-slate-600">
                    {group.notes}
                  </p>
                )}

                {group.url && (
                  <a
                    href={group.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline break-all"
                  >
                    {group.url} <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5">
                <button
                  type="button"
                  disabled={isReadOnly}
                  onClick={() =>
                    openCreateDrawer({
                      platform: 'Facebook Group',
                      groupName: group.name,
                      postUrl: group.url,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> Log Post Here
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isReadOnly}
                    onClick={() => startEdit(group)}
                    className="rounded-md border border-[#E2E8F0] bg-white p-1.5 text-slate-500 hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-50 cursor-pointer"
                    title="Edit group"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={isReadOnly}
                    onClick={() => deleteFbGroup(group.id)}
                    className="rounded-md border border-[#E2E8F0] bg-white p-1.5 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 cursor-pointer"
                    title="Delete group"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
