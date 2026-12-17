import { cn } from '@/lib/cn';

// Logotype: a small gradient sound-bar mark + "intuService" set in the site's
// logo face (Sora), two-tone — "intu" solid, "Service" in the
// brand violet-to-magenta gradient. `className` sets the size (font-size);
// the mark scales with it.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn('h-[1.25em] w-[1.25em] flex-none', className)}>
      <defs>
        <linearGradient id="intu-mark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7c3aed" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#intu-mark)" />
      <rect x="7.5" y="12.5" width="3.4" height="7" rx="1.7" fill="#fff" />
      <rect x="14.3" y="8" width="3.4" height="16" rx="1.7" fill="#fff" />
      <rect x="21.1" y="11" width="3.4" height="10" rx="1.7" fill="#fff" fillOpacity=".85" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-3 whitespace-nowrap', className)}>
      <LogoMark />
      <span className="font-[family-name:var(--font-tagline)] font-semibold tracking-[-0.045em] leading-none">
        <span className="text-[var(--ink)]">intu</span>
        <span className="bg-gradient-to-r from-[var(--violet-soft)] to-[var(--magenta)] bg-clip-text text-transparent">
          Service
        </span>
      </span>
    </span>
  );
}
