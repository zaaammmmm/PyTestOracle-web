import { useEffect, useRef, useState } from 'react';

type HeroMode = 'fail' | 'pass' | 'video';

export default function HeroMockup() {
  const [mode, setMode] = useState<HeroMode>('fail');
  const [isPlaying, setIsPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const frame = frameRef.current;
    if (!frame) return;
    if (mq.matches) {
      frame.style.transform = 'none';
      return;
    }

    let rafId = 0;
    const updateTilt = () => {
      const el = containerRef.current;
      if (!el || !frameRef.current) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(Math.max((rect.top - 120) / 420, 0), 1);
      const deg = (progress * 3.5).toFixed(2);
      frameRef.current.style.transform = Number(deg) > 0 ? `rotateX(${deg}deg)` : 'none';
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTilt);
    };

    updateTilt();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (mode !== 'video') return;
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [mode]);

  const togglePlay = () => {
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
    <div ref={containerRef} className="mt-10" style={{ perspective: '1200px' }}>
      <div
        ref={frameRef}
        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl shadow-black/40"
        style={{
          transformOrigin: 'center top',
          transition: 'transform 140ms cubic-bezier(0.23, 1, 0.32, 1)',
        }}
      >
        {/* Single macOS desktop window titlebar (no nested double frames) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-xs">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="size-3 rounded-full bg-[#FF5F56]" />
              <span className="size-3 rounded-full bg-[#FFBD2E]" />
              <span className="size-3 rounded-full bg-[#27C93F]" />
            </div>
            <div className="flex min-w-0 items-center gap-2 font-mono text-[var(--muted)]">
              <span className="truncate text-[var(--ink)]">~/discount-demo</span>
              <span className="hidden sm:inline" aria-hidden="true">
                -
              </span>
              <span className="hidden sm:inline">pytest-oracle (zero-arg)</span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Hero preview mode"
            className="flex flex-wrap items-center gap-1.5 font-mono"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'fail'}
              onClick={() => setMode('fail')}
              className={`pressable min-h-[32px] rounded-md border px-2.5 text-[0.72rem] font-medium ${
                mode === 'fail'
                  ? 'border-[var(--danger)]/50 bg-[var(--danger)]/15 text-[#FCA5A5]'
                  : 'hover-surface border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]'
              }`}
            >
              W02 · FAIL
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'pass'}
              onClick={() => setMode('pass')}
              className={`pressable min-h-[32px] rounded-md border px-2.5 text-[0.72rem] font-medium ${
                mode === 'pass'
                  ? 'border-[var(--accent)]/50 bg-[var(--accent)]/15 text-[var(--accent)]'
                  : 'hover-surface border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]'
              }`}
            >
              Fixed · PASS
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'video'}
              onClick={() => setMode('video')}
              className={`pressable min-h-[32px] rounded-md border px-2.5 text-[0.72rem] font-medium ${
                mode === 'video'
                  ? 'border-[var(--amber)]/50 bg-[var(--amber)]/15 text-[var(--amber)]'
                  : 'hover-surface border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]'
              }`}
            >
              CLI Video
            </button>
          </div>
        </div>

        {mode === 'video' ? (
          <div className="bg-[var(--bg)] p-3 sm:p-4">
            <div className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[#0B0E14]">
              <video
                ref={videoRef}
                className="block aspect-video w-full"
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
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--muted)]">
              <span>Verbatim CLI run: W02 FAIL (exit 1) to 1-line fix to PASS (exit 0)</span>
              <button
                type="button"
                onClick={togglePlay}
                aria-pressed={!isPlaying}
                className="pressable hover-surface hover-ink min-h-[34px] rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-xs text-[var(--ink)]"
              >
                {isPlaying ? 'Pause video' : 'Play video'}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 divide-y divide-[var(--border)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Left: Python test snippet */}
            <div className="min-w-0 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between text-xs font-mono text-[var(--muted)]">
                <span>tests/test_discount.py</span>
                {mode === 'fail' ? (
                  <span className="text-[#FCA5A5]">line 5: always truthy tuple</span>
                ) : (
                  <span className="text-[var(--accent)]">line 5: exact value assertion</span>
                )}
              </div>

              <div className="code-scroll rounded-lg border border-[var(--border)] bg-[var(--bg)] py-3 text-[0.82rem] leading-6">
                <div className="flex px-3">
                  <span className="w-7 shrink-0 select-none pr-3 text-right tabular-nums text-[var(--muted)]/60">
                    1
                  </span>
                  <code className="text-[var(--muted)]">from src.discount import apply_discount</code>
                </div>
                <div className="flex px-3">
                  <span className="w-7 shrink-0 select-none pr-3 text-right tabular-nums text-[var(--muted)]/60">
                    2
                  </span>
                  <code> </code>
                </div>
                <div className="flex px-3">
                  <span className="w-7 shrink-0 select-none pr-3 text-right tabular-nums text-[var(--muted)]/60">
                    3
                  </span>
                  <code> </code>
                </div>
                <div className="flex px-3">
                  <span className="w-7 shrink-0 select-none pr-3 text-right tabular-nums text-[var(--muted)]/60">
                    4
                  </span>
                  <code className="text-[var(--ink)]">
                    {mode === 'fail' ? 'def test_discount_tuple_bug():' : 'def test_discount_valid():'}
                  </code>
                </div>
                <div
                  className={`flex px-3 ${
                    mode === 'fail' ? 'bg-[var(--danger)]/15' : 'bg-[var(--accent)]/12'
                  }`}
                >
                  <span
                    className={`w-7 shrink-0 select-none pr-3 text-right font-semibold tabular-nums ${
                      mode === 'fail' ? 'text-[#FCA5A5]' : 'text-[var(--accent)]'
                    }`}
                  >
                    5
                  </span>
                  <code className="text-[var(--ink)]">
                    {mode === 'fail'
                      ? '    assert (apply_discount(100.0, 0.1) == 90.0, "wrong total")'
                      : '    assert apply_discount(100.0, 0.1) == 90.0'}
                  </code>
                </div>
              </div>

              <p className="mt-3 text-xs text-[var(--muted)]">
                {mode === 'fail' ? (
                  <>
                    Python parses <code className="text-[var(--ink)]">assert (cond, msg)</code> as a
                    non-empty 2-tuple, which is always truthy.{' '}
                    <code className="text-[var(--ink)]">pytest</code> passes even when{' '}
                    <code className="text-[var(--ink)]">apply_discount</code> is broken.
                  </>
                ) : (
                  <>
                    Removing the outer parentheses restores a real value comparison.{' '}
                    <code className="text-[var(--ink)]">pytest-oracle</code> verifies the AST node
                    without executing your code.
                  </>
                )}
              </p>
            </div>

            {/* Right: Exact CLI verdict */}
            <div className="min-w-0 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between text-xs font-mono text-[var(--muted)]">
                <span>// pytest-oracle output</span>
                <span className="tabular-nums text-[var(--amber)]">threshold=50</span>
              </div>

              {mode === 'fail' ? (
                <pre className="code-scroll m-0 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 text-[0.8rem] leading-6 text-[var(--ink)]">
                  <code>
                    <span className="text-[var(--muted)]">$</span> pytest-oracle{'\n'}
                    pytest-oracle |{' '}
                    <span className="font-semibold text-[#FCA5A5]">status=FAIL</span> |
                    mode=zero-config | base=main | threshold=50{'\n\n'}
                    Location                  Function                  OWI           Findings{'\n'}
                    tests/test_discount.py:4  test_discount_tuple_bug   {' '}
                    <span className="font-semibold text-[#FCA5A5]">[65.0, 65.0]</span>  {' '}
                    <span className="font-semibold text-[#FCA5A5]">W02(certain)@5</span>{'\n\n'}
                    Suggestion:{'\n'}
                    {'  '}Remove outer parentheses around `assert (cond, msg)` and assert{'\n'}
                    {'  '}a real computed value.
                  </code>
                </pre>
              ) : (
                <pre className="code-scroll m-0 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 text-[0.8rem] leading-6 text-[var(--ink)]">
                  <code>
                    <span className="text-[var(--muted)]">$</span> pytest-oracle{'\n'}
                    pytest-oracle |{' '}
                    <span className="font-semibold text-[var(--accent)]">status=PASS</span> |
                    mode=zero-config | base=main | threshold=50{'\n\n'}
                    Location                  Function             OWI         Findings  Suggestion{'\n'}
                    tests/test_discount.py:4  test_discount_valid  {' '}
                    <span className="font-semibold text-[var(--accent)]">[0.0, 0.0]</span>  {' '}
                    <span className="font-semibold text-[var(--accent)]">clean</span>     -{'\n\n'}
                    W08:{'\n'}
                    {'  '}skipped (Zero-config mode: criteria.yaml not found)
                  </code>
                </pre>
              )}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums text-[var(--muted)]">
                <span>
                  OWI interval:{' '}
                  <strong className={mode === 'fail' ? 'text-[#FCA5A5]' : 'text-[var(--accent)]'}>
                    {mode === 'fail' ? '[65.0, 65.0] · exit 1' : '[0.0, 0.0] · exit 0'}
                  </strong>
                </span>
                <a href="#demo" className="hover-ink text-[var(--accent)] underline underline-offset-4">
                  Inspect Rich, JSON &amp; SARIF outputs
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
