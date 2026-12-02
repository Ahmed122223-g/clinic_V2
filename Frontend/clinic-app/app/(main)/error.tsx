'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled application error:', error);
  }, [error]);

  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-red-50 border border-red-200 rounded-xl p-8 max-w-md w-full shadow-sm">
        <h2 className="text-2xl font-bold text-red-600 mb-2">Something Went Wrong!</h2>
        <p className="text-gray-600 mb-6 text-sm">
          An unexpected error occurred while loading this page. Please try again or return home.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-medium text-white shadow hover:bg-orange-600 transition-colors"
            onClick={() => reset()}
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
