'use client';

import React from 'react';
import { CheckCircle2, Clock, FileEdit } from 'lucide-react';
import { PostStatus } from '@/types/dashboard';

interface StatusBadgeProps {
  status: PostStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const styles: Record<PostStatus, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
    Posted: {
      bg: 'bg-[#10B981]/10',
      text: 'text-[#047857]',
      border: 'border-[#10B981]/30',
      icon: <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />,
    },
    Scheduled: {
      bg: 'bg-[#1D4ED8]/10',
      text: 'text-[#1D4ED8]',
      border: 'border-[#1D4ED8]/25',
      icon: <Clock className="h-3.5 w-3.5 text-[#1D4ED8]" />,
    },
    Draft: {
      bg: 'bg-[#F59E0B]/10',
      text: 'text-[#B45309]',
      border: 'border-[#F59E0B]/30',
      icon: <FileEdit className="h-3.5 w-3.5 text-[#F59E0B]" />,
    },
  };

  const config = styles[status];
  const padding = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap ${padding} ${config.bg} ${config.text} ${config.border}`}
    >
      {config.icon}
      {status}
    </span>
  );
}
