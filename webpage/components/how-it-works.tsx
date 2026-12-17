import { Container } from './container';
import { Reveal } from './reveal';

const STEPS = [
  {
    n: '01',
    title: 'Connect your line',
    body: 'Shop hours, pricing, and services loaded in. No hardware to install, no phone swap.',
  },
  {
    n: '02',
    title: 'Shadow mode',
    body: 'intuService runs alongside your current line so nothing changes for customers yet.',
  },
  {
    n: '03',
    title: 'Go live',
    body: 'Full coverage, with daily call review while your team gets comfortable with it.',
  },
  {
    n: '04',
    title: 'Track & tune',
    body: 'A weekly summary of calls answered, jobs booked, and revenue recovered.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="border-y border-[var(--line)] bg-[var(--ground-soft)]/60 py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal className="max-w-[860px]">
          <div className="eyebrow">Getting Live</div>
          <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08] font-extrabold tracking-tight text-[var(--ink)]">
            From first call to full coverage in two weeks.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 70}>
              <div className="h-full rounded-[var(--radius)] border border-l-2 border-[var(--line)] border-l-[var(--violet)] bg-[var(--surface)] p-6 lg:p-8">
                <span className="font-[family-name:var(--font-data)] text-[11px] tracking-[0.1em] text-[var(--ink-faint)] uppercase">
                  Call log {s.n}
                </span>
                <h3 className="mt-3 text-[17px] font-bold lg:text-[20px] text-[var(--ink)]">{s.title}</h3>
                <p className="mt-2 text-[14px] text-[var(--ink-dim)] lg:text-[15.5px]">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
