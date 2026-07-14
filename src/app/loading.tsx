'use client';

import React from 'react';
import { Spinner } from '@/components/ui/Spinner';

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
      <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-2xl animate-pulse">
        🍴
      </div>
      <Spinner size="md" />
      <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider animate-pulse font-display">
        YummyShare Loading...
      </span>
    </div>
  );
}
