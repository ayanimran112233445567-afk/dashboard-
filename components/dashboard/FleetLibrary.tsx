'use client';

import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CarFront,
  Check,
  Copy,
  Luggage,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import { FLEET_VEHICLES } from '@/lib/mock-data';
import { FleetCategory } from '@/types/dashboard';
import { SegmentedTabs } from '@/components/ui/SegmentedTabs';

type CategoryFilter = 'All' | FleetCategory;

export function FleetLibrary() {
  const { posts, openCreateDrawer, addToast, isReadOnly } = useDashboard();
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredVehicles = useMemo(() => {
    if (category === 'All') return FLEET_VEHICLES;
    return FLEET_VEHICLES.filter((v) => v.category === category);
  }, [category]);

  const vehicleStats = useMemo(() => {
    const map = new Map<string, { count: number; lastDate: string | null }>();
    for (const v of FLEET_VEHICLES) {
      const matching = posts.filter((p) => p.vehicle === v.name && p.status === 'Posted');
      const sortedDates = matching.map((m) => m.date).sort().reverse();
      map.set(v.name, {
        count: matching.length,
        lastDate: sortedDates[0] || null,
      });
    }
    return map;
  }, [posts]);

  const copyTemplate = async (vehicleId: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(`${vehicleId}-${label}`);
      addToast({
        title: `${label} copied`,
        description: 'Ready to paste directly into X, TikTok, Meta, or FB Groups.',
        variant: 'success',
      });
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      addToast({
        title: 'Clipboard blocked',
        description: 'Please copy manually from the card.',
        variant: 'warning',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-md bg-[#0F172A]/8 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0F172A]">
            Fleet &amp; Content Library
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
            Citywide Travels Official Fleet Catalog
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Pre-configured Saloon, Estate &amp; 8-Seater Van tags with ready-to-publish Manchester Airport captions &amp; hashtags.
          </p>
        </div>

        <SegmentedTabs<CategoryFilter>
          value={category}
          onChange={setCategory}
          options={[
            { value: 'All', label: 'All Fleet', count: FLEET_VEHICLES.length },
            {
              value: 'Saloon',
              label: 'Saloon',
              count: FLEET_VEHICLES.filter((v) => v.category === 'Saloon').length,
            },
            {
              value: 'Estate',
              label: 'Estate',
              count: FLEET_VEHICLES.filter((v) => v.category === 'Estate').length,
            },
            {
              value: 'Van',
              label: 'Van / MPV',
              count: FLEET_VEHICLES.filter((v) => v.category === 'Van').length,
            },
          ]}
        />
      </div>

      {/* Vehicle Tag Quick Strip */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-2xs">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
          Fleet Tags:
        </span>
        {FLEET_VEHICLES.map((v) => {
          const stats = vehicleStats.get(v.name);
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setCategory(v.category)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              <span>{v.name}</span>
              <span className="rounded-full bg-[#1D4ED8]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                {stats?.count || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Vehicle Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredVehicles.map((vehicle) => {
          const stats = vehicleStats.get(vehicle.name) || { count: 0, lastDate: null };
          const categoryStyle =
            vehicle.category === 'Van'
              ? 'bg-[#1D4ED8]/10 text-[#1D4ED8] border-[#1D4ED8]/25'
              : vehicle.category === 'Estate'
              ? 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/25'
              : 'bg-slate-100 text-slate-700 border-slate-200';

          return (
            <div
              key={vehicle.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden"
            >
              <div>
                {/* Top Header */}
                <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                        <CarFront className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-[#0F172A]">{vehicle.name}</h2>
                        <p className="text-xs text-slate-500">{vehicle.tagline}</p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${categoryStyle}`}
                    >
                      {vehicle.category}
                    </span>
                  </div>

                  {/* Specs Strip */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      Up to {vehicle.passengers} pax
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Luggage className="h-3.5 w-3.5 text-slate-400" />
                      {vehicle.suitcases} suitcases
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                      {vehicle.handLuggage} cabin bags
                    </span>
                  </div>
                </div>

                {/* Body: Content Template & Coverage */}
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F4F6F9]/70 px-3.5 py-2 text-xs">
                    <span className="font-medium text-slate-600">
                      Published Posts:{' '}
                      <strong className="text-[#0F172A]">{stats.count}</strong>
                    </span>
                    <span className="text-slate-500">
                      Last featured:{' '}
                      <strong className="text-[#0F172A]">
                        {stats.lastDate || 'Not yet'}
                      </strong>
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <Sparkles className="h-3 w-3 text-[#1D4ED8]" /> Ready Corporate Caption
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyTemplate(
                            vehicle.id,
                            `${vehicle.sampleCaption}\n\n${vehicle.sampleHashtags}`,
                            'Caption & Hashtags'
                          )
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                      >
                        {copiedId === `${vehicle.id}-Caption & Hashtags` ? (
                          <>
                            <Check className="h-3 w-3 text-[#10B981]" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copy Full Post
                          </>
                        )}
                      </button>
                    </div>
                    <p className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs text-slate-700 leading-relaxed">
                      {vehicle.sampleCaption}
                    </p>
                  </div>

                  <p className="text-xs font-medium text-[#1D4ED8] leading-snug">
                    {vehicle.sampleHashtags}
                  </p>
                </div>
              </div>

              {/* Footer Action */}
              <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 truncate max-w-[180px]">
                  {vehicle.idealFor}
                </span>
                <button
                  type="button"
                  disabled={isReadOnly}
                  onClick={() =>
                    openCreateDrawer({
                      vehicle: vehicle.name,
                      caption: vehicle.sampleCaption,
                      hashtags: vehicle.sampleHashtags,
                      routeOrLocation: 'Manchester Airport',
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-50 cursor-pointer shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Log Post
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
