'use client';

const COLORS = ['#1d4ed8', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export function Confetti({ pieces = 16 }: { pieces?: number }) {
  return (
    <p aria-hidden="true" className="pointer-events-none">
      {Array.from({ length: pieces }).map((_, i) => (
        <span
          key={i}
          className="confetti-piece mr-1.5"
          style={{
            background: COLORS[i % COLORS.length],
            animationDelay: `${(i % 8) * 55}ms`,
          }}
        />
      ))}
    </p>
  );
}
