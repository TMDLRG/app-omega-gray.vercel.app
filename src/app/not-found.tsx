import Link from 'next/link';
import { Search } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-16 min-h-[60vh]">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--color-surface-raised)] flex items-center justify-center">
          <Search size={28} aria-hidden="true" className="text-[var(--color-accent)]" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Page not found</h1>
        <p className="text-[var(--color-text-secondary)] mb-6">
          The page you&apos;re looking for doesn&apos;t exist, or may have moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Go home
          </Link>
          <Link
            href="/explore"
            className="px-5 py-2.5 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)] transition-colors"
          >
            Explore concepts
          </Link>
        </div>
      </div>
    </main>
  );
}
