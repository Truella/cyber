import type { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[1.25rem] border border-slate-200 bg-white shadow-[0_1px_2px_rgb(15_30_51/0.06),0_10px_28px_-16px_rgb(15_30_51/0.22)] ${className}`}
    >
      {children}
    </div>
  );
}

export function PageHeader({
  kicker,
  title,
  lede,
}: {
  kicker?: string;
  title: string;
  lede?: string;
}) {
  return (
    <div>
      {kicker && (
        <p className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">{kicker}</p>
      )}
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">{title}</h1>
      {lede && <p className="mt-1 text-sm leading-6 text-slate-600">{lede}</p>}
    </div>
  );
}
