import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpenCheck, Compass, LifeBuoy, PlayCircle } from 'lucide-react';

export const GUIDE_LINKS = [
  {
    href: '/quick-start',
    title: 'Quick Start',
    description: 'The fastest way to begin if you only have a few minutes.',
    icon: PlayCircle,
  },
  {
    href: '/getting-started',
    title: 'Getting Started',
    description: 'A calm first-session walkthrough for brand new visitors.',
    icon: Compass,
  },
  {
    href: '/guide',
    title: 'Full User Guide',
    description: 'A screen-by-screen guide with examples and screenshots.',
    icon: BookOpenCheck,
  },
] as const;

export function GuideNav({ currentHref }: { currentHref: string }) {
  return (
    <nav aria-label="Guide pages" className="grid gap-3 md:grid-cols-3 mb-8">
      {GUIDE_LINKS.map(({ href, title, description, icon: Icon }) => {
        const active = href === currentHref;

        return (
          <Link
            key={href}
            href={href}
            className={`rounded-2xl border p-4 transition-all ${
              active
                ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]'
            }`}
          >
            <div className="flex items-start gap-3">
              <Icon size={18} className={active ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)]'} />
              <div>
                <p className="font-semibold text-sm mb-1">{title}</p>
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">{description}</p>
              </div>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}

export function GuideLinksInline({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 text-sm ${className}`}>
      {GUIDE_LINKS.map(({ href, title }) => (
        <Link
          key={href}
          href={href}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
        >
          {title}
        </Link>
      ))}
    </div>
  );
}

export function GuideHero({
  eyebrow,
  title,
  description,
  primaryHref = '/',
  primaryLabel = 'Open the app',
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8 mb-8">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-tertiary)] mb-3">{eyebrow}</p>
      <h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1>
      <p className="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-3xl mb-5">{description}</p>

      <div className="flex flex-wrap gap-3">
        <Link
          href={primaryHref}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
        >
          {primaryLabel} <ArrowRight size={15} />
        </Link>
        {secondaryHref && secondaryLabel && (
          <Link
            href={secondaryHref}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}

export function GuideSection({
  id,
  title,
  intro,
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">{title}</h2>
        {intro && <p className="text-[var(--color-text-secondary)] leading-relaxed max-w-3xl">{intro}</p>}
      </div>
      {children}
    </section>
  );
}

export function ScreenshotCard({
  src,
  alt,
  title,
  caption,
  priority,
}: {
  src: string;
  alt: string;
  title: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden">
      <Image
        src={src}
        alt={alt}
        width={568}
        height={411}
        priority={priority}
        sizes="(max-width: 768px) 100vw, 568px"
        className="w-full h-auto border-b border-[var(--color-border)]"
      />
      <div className="p-4">
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{caption}</p>
      </div>
    </div>
  );
}

export function GuideSteps({
  steps,
}: {
  steps: Array<{
    title: string;
    description: string;
  }>;
}) {
  return (
    <div className="grid gap-3">
      {steps.map((step, index) => (
        <div key={step.title} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-light)] text-sm font-semibold text-[var(--color-accent)]">
              {index + 1}
            </div>
            <div>
              <h3 className="font-semibold mb-1">{step.title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{step.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function GuideTip({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="flex items-center gap-2 text-[var(--color-accent)] mb-2">
        <LifeBuoy size={16} />
        <span className="text-sm font-semibold">{title}</span>
      </div>
      <div className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{children}</div>
    </div>
  );
}
