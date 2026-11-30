'use client';

const COLORS = ['#1d4ed8', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

export function Celebration({ pieces = 30 }: { pieces?: number }) {
  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center" aria-hidden="true">
      <span className="fx-ring absolute inset-0 rounded-full bg-emerald-400/50" />
      <span className="fx-ring fx-ring-2 absolute inset-0 rounded-full bg-emerald-400/40" />
      <svg viewBox="0 0 80 80" className="relative h-20 w-20">
        <circle cx="40" cy="40" r="34" fill="#059669" className="fx-draw-circle" strokeWidth="5" stroke="#a7f3d0" />
        <path d="M27 41l9 9 17-19" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="fx-draw-check" />
      </svg>
      <p className="fx-burst pointer-events-none absolute -bottom-6 left-1/2 w-44 -translate-x-1/2 text-center">
        {Array.from({ length: pieces }).map((_, i) => (
          <span
            key={i}
            className="mr-1.5"
            style={{ background: COLORS[i % COLORS.length], animationDelay: `${(i % 12) * 70}ms` }}
          />
        ))}
      </p>
    </div>
  );
}
