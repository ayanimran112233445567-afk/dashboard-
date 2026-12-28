'use client';

import React from 'react';
import { Globe, Share2, Users, Video } from 'lucide-react';
import { Platform } from '@/types/dashboard';

interface PlatformBadgeProps {
  platform: Platform;
  showHandle?: boolean;
}

export function PlatformBadge({ platform, showHandle = false }: PlatformBadgeProps) {
  const styles: Record<Platform, { bg: string; text: string; border: string; label: string; icon: React.ReactNode }> = {
    X: {
      bg: 'bg-[#0F172A]/5',
      text: 'text-[#0F172A]',
      border: 'border-[#CBD5E1]',
      label: showHandle ? 'X (@CWTravels93)' : 'X (Twitter)',
      icon: <Share2 className="h-3.5 w-3.5 text-[#0F172A]" />,
    },
    TikTok: {
      bg: 'bg-rose-50',
      text: 'text-rose-700',
      border: 'border-rose-200',
      label: 'TikTok',
      icon: <Video className="h-3.5 w-3.5 text-rose-600" />,
    },
    Meta: {
      bg: 'bg-blue-50',
      text: 'text-[#1D4ED8]',
      border: 'border-blue-200',
      label: 'Meta (FB & IG)',
      icon: <Globe className="h-3.5 w-3.5 text-[#1D4ED8]" />,
    },
    'Facebook Group': {
      bg: 'bg-indigo-50',
      text: 'text-indigo-700',
      border: 'border-indigo-200',
      label: 'FB Group',
      icon: <Users className="h-3.5 w-3.5 text-indigo-600" />,
    },
  };

  const config = styles[platform];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${config.bg} ${config.text} ${config.border}`}
    >
      {config.icon}
      {config.label}
    </span>
  );
}
