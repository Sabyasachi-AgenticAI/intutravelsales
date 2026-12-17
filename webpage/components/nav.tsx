'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Container } from './container';
import { useDemoModal } from './demo-modal';
import { PillButton } from './pill-button';
import { Wordmark } from './wordmark';

const LINKS = [
  { href: '#product', label: 'Product' },
  { href: '#demo', label: 'Try it live' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export function Nav() {
  const { open } = useDemoModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 pt-3 sm:pt-4">
      <Container>
      <nav
        aria-label="Primary"
        className="w-full rounded-2xl border border-black/[0.08] bg-white/75 shadow-[0_8px_30px_-12px_rgba(30,20,70,0.25)] backdrop-blur-xl"
      >
        <div className="flex h-[62px] items-center justify-between gap-6 pr-2.5 pl-5 sm:h-[68px] sm:pl-7">
          <Link href="#" className="flex items-center gap-6" aria-label="intuService home">
            <Wordmark className="text-[22px] sm:text-[25px]" />
            <span className="hidden h-6 w-px bg-black/15 xl:block" />
            <span className="hidden text-[13px] font-medium text-[var(--ink-faint)] xl:block">
              AI Service Advisor for Auto Repair Shops
            </span>
          </Link>

          <div className="flex items-center gap-1 lg:gap-2">
            <div className="hidden items-center gap-1 md:flex lg:mr-3">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-4 py-2 text-[14.5px] font-medium text-[var(--ink-dim)] transition-colors hover:bg-black/[0.05] hover:text-[var(--ink)]"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="hidden md:block">
              <PillButton onClick={() => open('demo')} className="px-5 py-2.5 text-[14px]">
                Get a demo
              </PillButton>
            </div>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-black/[0.06] md:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-black/[0.08] px-4 pt-2 pb-5 md:hidden">
            <div className="flex flex-col">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-black/[0.08] py-3.5 text-[16px] font-medium text-[var(--ink-dim)]"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <PillButton
              onClick={() => {
                setMobileOpen(false);
                open('demo');
              }}
              className="mt-5 w-full py-3.5 text-[14.5px]"
            >
              Get a demo
            </PillButton>
          </div>
        )}
      </nav>
      </Container>
    </header>
  );
}
