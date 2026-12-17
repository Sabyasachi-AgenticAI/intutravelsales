'use client';

import { CalendarCheck, PhoneCall, Wrench } from 'lucide-react';
import Link from 'next/link';
import { Container } from './container';
import { useDemoModal } from './demo-modal';
import { PillButton } from './pill-button';

// Editorial photo strip (ElevenLabs-style): one large tile that carries the
// live-call card, plus narrower tiles for the other things the advisor does.
// Titles reuse the product's own capability names.
const TILES = [
  {
    src: '/hero/advisor.jpg',
    alt: 'A service advisor taking a customer call at the counter of an auto repair shop',
    title: 'Live appointment booking',
    Icon: CalendarCheck,
    pos: 'object-[50%_35%]',
  },
  {
    src: '/hero/driveway.jpg',
    alt: 'A delighted driver laughing with relief beside his car, phone in hand',
    title: 'Natural, human-paced calls',
    Icon: PhoneCall,
    pos: 'object-[50%_25%]',
  },
  {
    src: '/hero/mechanic.jpg',
    alt: 'A friendly mechanic smiling in a service bay',
    title: 'Vehicle & fault-code grounding',
    Icon: Wrench,
    pos: 'object-[45%_40%]',
  },
] as const;

export function Hero() {
  const { open } = useDemoModal();

  return (
    <header className="relative overflow-hidden border-b border-[var(--line)]">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(70% 55% at 12% 0%, rgba(167,139,250,0.22), transparent 60%), radial-gradient(60% 50% at 95% 10%, rgba(251,191,146,0.20), transparent 60%)',
        }}
      />

      <Container className="pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-14">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-stretch lg:gap-16">
          <div>
            <h1 className="text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-[var(--ink)]">
              Every missed call is{' '}
              <span className="bg-gradient-to-r from-[var(--violet-soft)] to-[var(--magenta)] bg-clip-text text-transparent">
                a repair order waiting to happen!
              </span>
            </h1>
          </div>

          <div className="flex flex-col justify-between gap-8">
            <p className="max-w-[600px] text-[17px] leading-[1.6] text-[var(--ink-dim)] sm:text-[18px] lg:text-[19px] xl:text-[21px]">
              intuService answers instantly, triages the problem like a real advisor, books the
              appointment on today&apos;s actual schedule, and texts the confirmation — before the
              team even sees a voicemail.
            </p>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <PillButton href="#demo" className="px-7 py-3.5 text-[15px]">
                Talk to it right now
              </PillButton>
              <PillButton onClick={() => open('demo')} variant="ghost" className="px-7 py-3.5 text-[15px]">
                Get a demo
              </PillButton>
            </div>
          </div>
        </div>

        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-[2.6fr_1fr_1fr] lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0 xl:gap-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {TILES.map((t, i) => (
            <figure
              key={t.src}
              className="group relative h-[470px] w-[min(82vw,340px)] flex-none snap-start overflow-hidden rounded-[22px] bg-[var(--ground-soft)] first:w-[min(90vw,440px)] sm:h-[520px] lg:h-[clamp(540px,66vh,700px)] lg:w-auto lg:rounded-[26px] lg:first:w-auto"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.src}
                alt={t.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover ${t.pos} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/35"
              />
              <figcaption className="absolute top-4 left-4 right-4 text-white lg:top-5 lg:left-5">
                <div className="flex items-center gap-2.5">
                  <t.Icon size={18} strokeWidth={2} className="flex-none" />
                  <span className={`text-[15px] font-semibold leading-tight ${''}`}>
                    {t.title}
                  </span>
                </div>
                {i < 2 && (
                  <Link
                    href="#demo"
                    className="mt-1 ml-[1.8rem] inline-flex items-center gap-1 text-[13px] text-white/80 underline-offset-4 hover:text-white hover:underline"
                  >
                    Talk to it right now ↗
                  </Link>
                )}
              </figcaption>
              {i === 0 && (
                <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full border border-white/25 bg-black/35 py-2 pr-4 pl-3 text-white backdrop-blur-md lg:bottom-5 lg:left-5">
                  <span aria-hidden className="flex h-5 items-end gap-[3px]">
                    {[0.5, 1, 0.7, 0.9, 0.55].map((h, k) => (
                      <span
                        key={k}
                        className="w-[3px] origin-bottom rounded-full bg-white"
                        style={{
                          height: '100%',
                          animation: 'eq-bar 1.1s ease-in-out infinite',
                          animationDelay: `${k * 0.14}s`,
                          transform: `scaleY(${h})`,
                        }}
                      />
                    ))}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[13.5px] font-semibold">Jacqueline</span>
                    <span className="block text-[11.5px] text-white/75">AI Service Advisor · answering now</span>
                  </span>
                </div>
              )}
            </figure>
          ))}
        </div>
      </Container>
    </header>
  );
}
