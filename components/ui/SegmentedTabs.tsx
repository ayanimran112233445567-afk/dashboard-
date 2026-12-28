'use client';

import React from 'react';

export interface SegmentedTabOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface SegmentedTabsProps<T extends string> {
  options: SegmentedTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
}: SegmentedTabsProps<T>) {
  return (
    <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] p-1">
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`inline-flex items-center gap-1.5 rounded-md font-medium transition-all cursor-pointer ${
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-xs sm:text-sm'
            } ${
              isActive
                ? 'bg-white text-[#0F172A] shadow-xs ring-1 ring-[#E2E8F0]'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <span>{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                  isActive
                    ? 'bg-[#1D4ED8]/10 text-[#1D4ED8]'
                    : 'bg-slate-200/80 text-slate-600'
                }`}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
