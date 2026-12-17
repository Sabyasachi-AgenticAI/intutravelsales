import { Container } from './container';

const STATS = [
  { num: '80%', label: 'of callers who hit voicemail never leave one', c: 'var(--coral)' },
  { num: '85%', label: "of those callers don't try calling back", c: 'var(--magenta)' },
  { num: '1 in 3', label: 'customers now expect to book online, not on hold', c: 'var(--teal)' },
  { num: '24/7', label: 'intuService answers — nights, weekends, holidays', c: 'var(--amber)' },
];

export function StatsBand() {
  return (
    <div className="border-b border-[var(--line)] bg-black/[0.03]">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-sm)] bg-[var(--line)] lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-[var(--ground)] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-14">
            <div className="text-[clamp(2.1rem,3.6vw,3.6rem)] leading-none font-extrabold" style={{ color: s.c }}>
              {s.num}
            </div>
            <div className="mt-2.5 max-w-[260px] text-[13px] sm:text-[14px] lg:text-[15px] text-[var(--ink-dim)]">
              {s.label}
            </div>
          </div>
        ))}
        </div>
      </Container>
    </div>
  );
}
