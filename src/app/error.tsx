'use client';

import React, { useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ErrorState } from '@/components/ui/ErrorState';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Next.js Route Error Captured:', error);
  }, [error]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow flex items-center justify-center p-6 bg-background">
        <div className="max-w-md w-full bg-white border border-outline-variant/20 rounded-3xl p-6 sm:p-8 shadow-sm">
          <ErrorState
            title="Application Error"
            message={error.message || "An unexpected error occurred while loading this page."}
            onRetry={reset}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
