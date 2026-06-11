/**
 * Design signature: a thin horizontal "waveform" rule between sections, pulsing
 * slowly in amber. Decorative — hidden from assistive tech. The pulse respects
 * prefers-reduced-motion (disabled globally in globals.css).
 */
export default function WaveformDivider({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto w-full max-w-6xl px-6 py-6 sm:py-10 ${className}`}
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="block h-6 w-full sm:h-8"
      >
        <path
          d="M0 20 Q 37.5 6 75 20 T 150 20 T 225 20 T 300 20 T 375 20 T 450 20 T 525 20 T 600 20 T 675 20 T 750 20 T 825 20 T 900 20 T 975 20 T 1050 20 T 1125 20 T 1200 20"
          fill="none"
          stroke="var(--color-amber)"
          strokeWidth={1.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="animate-wave-pulse"
        />
      </svg>
    </div>
  );
}
