import { useEffect, useState } from 'react';

export type DetectedOS = 'linux' | 'macos' | 'windows';

function detectOS(): DetectedOS {
  if (typeof navigator === 'undefined') return 'linux';
  const ua = (
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent ||
    ''
  ).toLowerCase();
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('win')) return 'windows';
  return 'linux';
}

const OS_LABEL: Record<DetectedOS, string> = {
  linux: 'Linux',
  macos: 'macOS',
  windows: 'Windows',
};

function OsIcon({ os }: { os: DetectedOS }) {
  if (os === 'macos') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
      </svg>
    );
  }
  if (os === 'windows') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 5.55L10.35 4.5v7.1H3V5.55zm8.25-1.18L21 3v8.6h-9.75V4.37zM3 12.4h7.35v7.1L3 18.45V12.4zm8.25 0H21V21l-9.75-1.37V12.4z" />
      </svg>
    );
  }
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

export default function HeroCtaOs() {
  const [os, setOs] = useState<DetectedOS>('linux');

  useEffect(() => {
    const detected = detectOS();
    setOs(detected);
    window.dispatchEvent(new CustomEvent('pto:select-os', { detail: detected }));
  }, []);

  const handleInstallClick = () => {
    window.dispatchEvent(new CustomEvent('pto:select-os', { detail: os }));
  };

  return (
    <div className="mt-8 flex flex-col items-center">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href="#install"
          onClick={handleInstallClick}
          className="pressable btn-primary inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--on-accent)] no-underline"
        >
          <OsIcon os={os} />
          <span>Install for {OS_LABEL[os]}</span>
        </a>

        <a
          href="https://github.com/zaaammmmm/PyTestOracle"
          target="_blank"
          rel="noopener noreferrer"
          className="pressable hover-surface hover-border inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 text-sm font-medium text-[var(--ink)] no-underline"
        >
          View source
        </a>
      </div>

      <p className="mt-4 text-center text-xs text-[var(--muted)]">
        Free and open source · MIT License · Zero code execution ·{' '}
        <a
          href="#install"
          className="hover-ink text-[var(--muted)] underline underline-offset-4"
        >
          Linux, macOS &amp; Windows
        </a>
      </p>
    </div>
  );
}
