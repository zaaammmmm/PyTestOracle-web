import { useEffect, useRef, useState } from 'react';

type PrCase = 'w02' | 'w07';
type ScopeTab = 'w04' | 'w08';

export default function FeatureShowcases() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prCase, setPrCase] = useState<PrCase>('w02');
  const [scopeTab, setScopeTab] = useState<ScopeTab>('w04');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
          } else {
            video.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="showcase" className="site-section" aria-label="Product workflow showcases">
      <div className="site-container space-y-16 md:space-y-24">
        {/* Row 1: Real CLI Terminal Video (Media Left, Copy Right) */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 text-xs font-mono">
                <span className="text-[var(--ink)]">terminal · pytest-oracle v0.1.0</span>
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-pressed={!isPlaying}
                  className="pressable hover-surface hover-ink min-h-[30px] rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 text-[0.72rem] text-[var(--muted)]"
                >
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
              </div>
              <div className="bg-[#0B0E14] p-2 sm:p-3">
                <video
                  ref={videoRef}
                  className="block aspect-video w-full rounded-lg"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/media/pytest-oracle-cli-poster.png"
                >
                  <source src="/media/pytest-oracle-cli.webm" type="video/webm" />
                  <source src="/media/pytest-oracle-cli.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="font-mono text-xs text-[var(--amber)]">// zero-argument smart cli</div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-[1.75rem]">
              Type pytest-oracle. No flags, no config boilerplate.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Run <code className="text-[0.92em] text-[var(--ink)]">pytest-oracle</code> from any
              subdirectory. It automatically resolves your repository context before running static
              AST checks in under 200 ms:
            </p>
            <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)]">
              <div className="bg-[var(--surface)] px-3.5 py-2.5 text-xs">
                <span className="font-mono font-semibold text-[var(--accent)]">Git root</span>
                <span className="ml-2 text-[var(--muted)]">
                  Auto-locates the repository root from any nested working directory.
                </span>
              </div>
              <div className="bg-[var(--surface)] px-3.5 py-2.5 text-xs">
                <span className="font-mono font-semibold text-[var(--accent)]">merge-base</span>
                <span className="ml-2 text-[var(--muted)]">
                  Diffs changed &amp; untracked tests against{' '}
                  <code className="text-[var(--ink)]">main</code>,{' '}
                  <code className="text-[var(--ink)]">master</code>, or{' '}
                  <code className="text-[var(--ink)]">develop</code>.
                </span>
              </div>
              <div className="bg-[var(--surface)] px-3.5 py-2.5 text-xs">
                <span className="font-mono font-semibold text-[var(--accent)]">pyproject.toml</span>
                <span className="ml-2 text-[var(--muted)]">
                  Auto-loads <code className="text-[var(--ink)]">[tool.pytest_oracle]</code>{' '}
                  settings and <code className="text-[var(--ink)]">criteria.yaml</code> when
                  present.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: GitHub PR & SARIF v2.1.0 Annotation Mockup (Copy Left, Mockup Right) */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-5">
            <div className="font-mono text-xs text-[var(--amber)]">// sarif v2.1.0</div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-[1.75rem]">
              Inline pull request annotations in GitHub Code Scanning.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Export <code className="text-[0.92em] text-[var(--ink)]">--format sarif</code> and
              upload with{' '}
              <code className="text-[0.92em] text-[var(--ink)]">
                github/codeql-action/upload-sarif@v3
              </code>
              . Reviewers see the exact offending line, rule ID, OWI interval, and remediation hint
              directly inside the pull request diff.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPrCase('w02')}
                aria-pressed={prCase === 'w02'}
                className={`pressable min-h-[38px] rounded-lg border px-3 font-mono text-xs ${
                  prCase === 'w02'
                    ? 'border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--ink)]'
                    : 'hover-surface border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]'
                }`}
              >
                Preview W02 annotation
              </button>
              <button
                type="button"
                onClick={() => setPrCase('w07')}
                aria-pressed={prCase === 'w07'}
                className={`pressable min-h-[38px] rounded-lg border px-3 font-mono text-xs ${
                  prCase === 'w07'
                    ? 'border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--ink)]'
                    : 'hover-surface border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]'
                }`}
              >
                Preview W07 annotation
              </button>
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 font-mono text-xs">
                <span className="text-[var(--ink)]">PR #42 · tests/test_discount.py</span>
                <span className="rounded-full border border-[var(--danger)]/40 bg-[var(--danger)]/15 px-2.5 py-0.5 text-[0.7rem] font-semibold text-[#FCA5A5]">
                  Code Scanning · 1 error
                </span>
              </div>

              <div className="p-4">
                <div className="code-scroll rounded-lg border border-[var(--border)] bg-[var(--bg)] py-2.5 text-[0.78rem] leading-6">
                  {prCase === 'w02' ? (
                    <>
                      <div className="flex px-3 text-[var(--muted)]">
                        <span className="w-8 shrink-0 select-none text-right pr-3 tabular-nums">4</span>
                        <code>+ def test_discount_tuple_bug():</code>
                      </div>
                      <div className="flex bg-[var(--danger)]/15 px-3 text-[var(--ink)]">
                        <span className="w-8 shrink-0 select-none text-right pr-3 font-semibold text-[#FCA5A5] tabular-nums">5</span>
                        <code>+     assert (apply_discount(100.0, 0.1) == 90.0, "wrong total")</code>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex px-3 text-[var(--muted)]">
                        <span className="w-8 shrink-0 select-none text-right pr-3 tabular-nums">5</span>
                        <code>+     try:</code>
                      </div>
                      <div className="flex bg-[var(--danger)]/15 px-3 text-[var(--ink)]">
                        <span className="w-8 shrink-0 select-none text-right pr-3 font-semibold text-[#FCA5A5] tabular-nums">6</span>
                        <code>+         assert apply_discount(100.0, 0.1) == 90.0</code>
                      </div>
                      <div className="flex px-3 text-[var(--muted)]">
                        <span className="w-8 shrink-0 select-none text-right pr-3 tabular-nums">7</span>
                        <code>+     except Exception:</code>
                      </div>
                      <div className="flex px-3 text-[var(--muted)]">
                        <span className="w-8 shrink-0 select-none text-right pr-3 tabular-nums">8</span>
                        <code>+         pass</code>
                      </div>
                    </>
                  )}
                </div>

                {/* Inline GitHub Code Scanning annotation card */}
                <div className="mt-3 rounded-lg border border-[var(--danger)]/45 bg-[var(--bg)] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[var(--danger)]/20 px-1.5 py-0.5 font-semibold text-[#FCA5A5]">
                        {prCase === 'w02' ? 'W02' : 'W07'}
                      </span>
                      <span className="font-semibold text-[var(--ink)]">
                        PyTestOracle · {prCase === 'w02' ? 'ConstantOrTupleAssert' : 'SwallowedOracle'}
                      </span>
                    </div>
                    <span className="tabular-nums text-[var(--amber)]">
                      OWI=[65.0, 65.0] · level=error
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    {prCase === 'w02'
                      ? '[test_discount_tuple_bug] assert on a non-empty tuple is always truthy (silent pass)'
                      : '[test_discount_swallowed] Oracle inside try block is swallowed by except handler without re-raise'}
                  </p>
                  <div className="mt-2.5 border-t border-[var(--border)] pt-2 font-mono text-[0.74rem] text-[var(--accent)]">
                    Fix:{' '}
                    {prCase === 'w02'
                      ? 'Remove outer parentheses around `assert (cond, msg)` and assert a real computed value.'
                      : 'Move `assert` outside broad `try/except` or re-raise `AssertionError`.'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Git-Diff Target Pairing (W04) & Spec-Driven Criteria (W08) (Mockup Left, Copy Right) */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 font-mono text-xs">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Analysis scope mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={scopeTab === 'w04'}
                    onClick={() => setScopeTab('w04')}
                    className={`pressable min-h-[32px] rounded-md border px-2.5 text-[0.72rem] ${
                      scopeTab === 'w04'
                        ? 'border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--ink)]'
                        : 'hover-surface border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]'
                    }`}
                  >
                    W04 · Git-Diff Pairing
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={scopeTab === 'w08'}
                    onClick={() => setScopeTab('w08')}
                    className={`pressable min-h-[32px] rounded-md border px-2.5 text-[0.72rem] ${
                      scopeTab === 'w08'
                        ? 'border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--ink)]'
                        : 'hover-surface border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]'
                    }`}
                  >
                    W08 · Spec-Driven Criteria
                  </button>
                </div>
                <span className="text-[var(--muted)]">
                  {scopeTab === 'w04' ? 'mode=zero-config' : 'mode=spec-driven'}
                </span>
              </div>

              {scopeTab === 'w04' ? (
                <div className="grid grid-cols-1 divide-y divide-[var(--border)] p-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  <div className="min-w-0 pb-4 sm:pb-0 sm:pr-4">
                    <div className="mb-2 font-mono text-[0.72rem] text-[var(--amber)]">
                      // git diff: src/discount.py
                    </div>
                    <pre className="code-scroll m-0 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-[0.76rem] leading-6 text-[var(--ink)]">
                      <code>{`def apply_discount(price, rate):
    return round(price * (1 - rate), 2)`}</code>
                    </pre>
                    <div className="mt-2 font-mono text-[0.72rem] text-[var(--muted)]">
                      Changed symbol: <span className="text-[var(--ink)]">apply_discount</span>
                    </div>
                  </div>
                  <div className="min-w-0 pt-4 sm:pl-4 sm:pt-0">
                    <div className="mb-2 font-mono text-[0.72rem] text-[#FCA5A5]">
                      // W04(certain) · OWI [40.0, 40.0]
                    </div>
                    <pre className="code-scroll m-0 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-[0.76rem] leading-6 text-[var(--ink)]">
                      <code>{`def test_discount_smoke():
    res = apply_discount(100, 0.1)
    assert 1 + 1 == 2  # res unused`}</code>
                    </pre>
                    <div className="mt-2 font-mono text-[0.72rem] text-[#FCA5A5]">
                      Return value `res` never verified
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <div className="mb-3 font-mono text-[0.72rem] text-[var(--amber)]">
                    // criteria.yaml · full test suite scan
                  </div>
                  <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--bg)] font-mono text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-3">
                      <div>
                        <span className="font-semibold text-[var(--ink)]">AC-01</span>
                        <span className="ml-2 text-[var(--muted)]">normal · value</span>
                        <div className="mt-0.5 font-sans text-xs text-[var(--muted)]">
                          10% discount on valid price (linked: test_discount_valid)
                        </div>
                      </div>
                      <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/15 px-2.5 py-0.5 text-[0.7rem] font-semibold text-[var(--accent)]">
                        covered
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--danger)]/10 px-3.5 py-3">
                      <div>
                        <span className="font-semibold text-[var(--ink)]">AC-02</span>
                        <span className="ml-2 text-[#FCA5A5]">negative · exception</span>
                        <div className="mt-0.5 font-sans text-xs text-[var(--muted)]">
                          Negative price raises ValueError (no linked pytest.raises test)
                        </div>
                      </div>
                      <span className="rounded-full border border-[var(--danger)]/40 bg-[var(--danger)]/15 px-2.5 py-0.5 text-[0.7rem] font-semibold text-[#FCA5A5]">
                        uncovered · exit 1
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="font-mono text-xs text-[var(--amber)]">// diff + spec aware</div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-[1.75rem]">
              Pairs changed functions and verifies negative test criteria.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              In Git-diff mode, PyTestOracle pairs every changed production symbol with the tests
              that call it to catch ignored return values (<code className="text-[var(--ink)]">W04</code>)
              and self-mocked targets (<code className="text-[var(--ink)]">W06b</code>). Add an
              optional <code className="text-[var(--ink)]">criteria.yaml</code> to enforce{' '}
              <code className="text-[var(--ink)]">boundary</code> and{' '}
              <code className="text-[var(--ink)]">negative</code> coverage (<code className="text-[var(--ink)]">W08</code>)
              across the entire suite.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
