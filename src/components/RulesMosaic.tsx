import { useState } from 'react';

interface RuleCard {
  id: string;
  name: string;
  weight: string;
  severity: 'fail' | 'warn' | 'pass';
  snippet: string;
  verdict: string;
}

const COL_A: RuleCard[] = [
  {
    id: 'W01',
    name: 'NoOracle',
    weight: '[70, 70]',
    severity: 'fail',
    snippet: 'apply_discount(100.0, 0.1)',
    verdict: 'status=FAIL · exit 1',
  },
  {
    id: 'W02',
    name: 'TupleAssert',
    weight: '[65, 65]',
    severity: 'fail',
    snippet: 'assert (res == 90.0, "err")',
    verdict: 'status=FAIL · exit 1',
  },
  {
    id: 'W03',
    name: 'ShallowCheck',
    weight: '[25, 30]',
    severity: 'warn',
    snippet: 'assert result is not None',
    verdict: 'OWI=25.0 · warning',
  },
  {
    id: 'W04',
    name: 'UnusedTarget',
    weight: '[40, 40]',
    severity: 'warn',
    snippet: 'res = discount(100); assert 1==1',
    verdict: 'diff-paired · OWI=40',
  },
];

const COL_B: RuleCard[] = [
  {
    id: 'W05',
    name: 'Tautology',
    weight: '[35, 35]',
    severity: 'warn',
    snippet: 'assert f(100) == f(100)',
    verdict: 'ast.dump(L) == ast.dump(R)',
  },
  {
    id: 'W06',
    name: 'MockAntiPattern',
    weight: '[50, 50]',
    severity: 'fail',
    snippet: 'mock.save.assert_called_once',
    verdict: 'uncalled mock · exit 1',
  },
  {
    id: 'W07',
    name: 'SwallowedOracle',
    weight: '[65, 65]',
    severity: 'fail',
    snippet: 'try: assert x==1 / except: pass',
    verdict: 'status=FAIL · exit 1',
  },
  {
    id: 'W08',
    name: 'SpecCoverage',
    weight: 'Suite',
    severity: 'pass',
    snippet: 'AC-02: negative -> ValueError',
    verdict: 'criteria.yaml · full suite',
  },
];

function RuleMiniCard({ card }: { card: RuleCard }) {
  const badgeStyle =
    card.severity === 'fail'
      ? 'border-[var(--danger)]/45 bg-[var(--danger)]/15 text-[#FCA5A5]'
      : card.severity === 'warn'
        ? 'border-[var(--amber)]/45 bg-[var(--amber)]/15 text-[var(--amber)]'
        : 'border-[var(--accent)]/45 bg-[var(--accent)]/15 text-[var(--accent)]';

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-lg shadow-black/30">
      <div className="flex items-center justify-between gap-2 font-mono text-[0.7rem]">
        <span className={`rounded px-1.5 py-0.5 font-semibold border ${badgeStyle}`}>
          {card.id}
        </span>
        <span className="tabular-nums text-[var(--muted)]">{card.weight}</span>
      </div>
      <div className="mt-2 text-xs font-semibold text-[var(--ink)]">{card.name}</div>
      <div className="mt-2 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-2 font-mono text-[0.68rem] text-[var(--muted)]">
        <span className="block truncate text-[var(--ink)]">{card.snippet}</span>
      </div>
      <div className="mt-2 font-mono text-[0.66rem] text-[var(--muted)]">{card.verdict}</div>
    </div>
  );
}

export default function RulesMosaic() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Oracle weakness rules showcase" className="site-section overflow-hidden">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left copy column (inspired by recording.mp4 Themes section) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="font-mono text-xs text-[var(--amber)]">// rules w01–w08</div>
            <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-[2.35rem]">
              8 oracle rules, checked statically.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Every weak test pattern - from missing assertions and silent Python tuple bugs to
              uncalled mock assertions and swallowed <code className="text-[var(--ink)]">try/except</code>{' '}
              blocks - maps to a deterministic AST rule with explicit OWI weights and zero false CI
              blocks on static ambiguity.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#rules"
                className="pressable hover-surface hover-border inline-flex min-h-[42px] items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] no-underline"
              >
                All 8 rules &amp; OWI weights
              </a>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                className="pressable hover-surface hover-ink inline-flex min-h-[42px] items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 font-mono text-xs text-[var(--muted)]"
              >
                {paused ? 'Resume motion' : 'Pause motion'}
              </button>
            </div>
          </div>

          {/* Right 3D-tilted opposing-column animated card wall */}
          <div className="min-w-0 lg:col-span-7">
            <div
              className="relative h-[380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] sm:h-[430px]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* Soft edge fade masks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#0B0E14] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#0B0E14] to-transparent"
              />

              <div
                className="grid h-full grid-cols-2 gap-4 px-5 sm:px-8"
                style={{
                  transform: 'perspective(1100px) rotateY(-11deg) rotateX(6deg) rotateZ(-3deg) scale(1.06)',
                  transformOrigin: 'center center',
                }}
              >
                {/* Column 1: scrolls upward */}
                <div className="overflow-hidden">
                  <div
                    className={`mosaic-track-up flex flex-col gap-4 ${paused ? 'mosaic-paused' : ''}`}
                  >
                    {[...COL_A, ...COL_A].map((card, i) => (
                      <RuleMiniCard key={`a-${card.id}-${i}`} card={card} />
                    ))}
                  </div>
                </div>

                {/* Column 2: scrolls downward */}
                <div className="overflow-hidden">
                  <div
                    className={`mosaic-track-down flex flex-col gap-4 ${paused ? 'mosaic-paused' : ''}`}
                  >
                    {[...COL_B, ...COL_B].map((card, i) => (
                      <RuleMiniCard key={`b-${card.id}-${i}`} card={card} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
