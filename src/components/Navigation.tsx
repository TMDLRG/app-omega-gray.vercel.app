'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Compass, FlaskConical, CalendarDays, Settings, PenLine, Gamepad2 } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/explore', label: 'Explore', icon: BookOpen },
  { href: '/pathways', label: 'Pathways', icon: Compass },
  { href: '/labs', label: 'Labs', icon: FlaskConical },
  { href: '/games', label: 'Games', icon: Gamepad2 },
  { href: '/journal', label: 'Journal', icon: PenLine },
  { href: '/planner', label: 'Planner', icon: CalendarDays },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile bottom bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)]" role="navigation" aria-label="Main navigation">
        <div className="flex justify-around items-center h-16 px-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-0.5 px-1 py-1 rounded-lg transition-colors text-[10px] leading-tight min-w-0
                  ${active ? 'text-[var(--color-accent)] font-medium' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'}`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon size={18} strokeWidth={active ? 2.5 : 1.5} />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop side rail */}
      <nav className="hidden md:flex fixed left-0 top-0 bottom-0 z-50 w-16 flex-col items-center py-4 gap-1 border-r border-[var(--color-border)] bg-[var(--color-surface)]" role="navigation" aria-label="Main navigation">
        <Link href="/" className="mb-4 w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm" aria-label="Home">
          A
        </Link>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              title={label}
              className={`flex flex-col items-center gap-0.5 px-2 py-2 rounded-lg transition-colors text-[10px]
                ${active ? 'text-[var(--color-accent)] bg-[var(--color-accent-light)] font-medium' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]'}`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
