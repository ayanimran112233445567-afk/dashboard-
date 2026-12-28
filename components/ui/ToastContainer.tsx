'use client';

import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import { ToastMessage } from '@/types/dashboard';

export function ToastContainer() {
  const { toasts, dismissToast } = useDashboard();

  if (toasts.length === 0) return null;

  const variantConfig: Record<
    ToastMessage['variant'],
    { border: string; icon: React.ReactNode; bar: string }
  > = {
    success: {
      border: 'border-[#10B981]/40',
      bar: 'bg-[#10B981]',
      icon: <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />,
    },
    info: {
      border: 'border-[#1D4ED8]/30',
      bar: 'bg-[#1D4ED8]',
      icon: <Info className="h-4 w-4 text-[#1D4ED8] shrink-0 mt-0.5" />,
    },
    warning: {
      border: 'border-[#F59E0B]/40',
      bar: 'bg-[#F59E0B]',
      icon: <AlertTriangle className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />,
    },
    error: {
      border: 'border-red-300',
      bar: 'bg-red-500',
      icon: <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />,
    },
  };

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 w-full max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => {
        const cfg = variantConfig[toast.variant];
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto relative overflow-hidden rounded-lg border bg-white shadow-lg shadow-slate-900/5 transition-all ${cfg.border}`}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${cfg.bar}`} />
            <div className="flex items-start gap-3 px-4 py-3 pl-4.5">
              {cfg.icon}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0F172A] leading-tight">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="mt-0.5 text-xs text-slate-600 leading-snug">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
