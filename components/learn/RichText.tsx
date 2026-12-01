import { Fragment, type ReactNode } from 'react';

export function splitSentences(text: string): string[] {
  const parts = text
    .replace(/\s+/g, ' ')
    .trim()
    .match(/[^.?!]+[.?!]+["'”’)]?\s*/g);
  const out = (parts ?? [text]).map((s) => s.trim()).filter(Boolean);
  return out.length > 0 ? out : [text.trim()];
}

// Deterministic inline highlight: ==text== renders as <mark>.
// Pure string splitting — no HTML parsing, no innerHTML, so author
// input can never inject markup. Unmatched == passes through as text.
export function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split('==');
  return parts.map((part, i) =>
    i % 2 === 1 && i < parts.length - 1 ? (
      <mark key={`${keyPrefix}-${i}`} className="rounded bg-amber-100 px-1 font-semibold text-amber-950">
        {part}
      </mark>
    ) : (
      <Fragment key={`${keyPrefix}-${i}`}>{part}</Fragment>
    ),
  );
}

export function Prose({ text }: { text: string }) {
  const sentences = splitSentences(text);
  if (sentences.length <= 1) {
    return <p className="mt-2 text-[15px] leading-7 text-slate-700">{renderInline(text, 'p')}</p>;
  }
  const [lede, ...rest] = sentences;
  return (
    <div className="mt-2">
      <p className="text-[16px] font-semibold leading-7 text-slate-900">{renderInline(lede, 'lede')}</p>
      {rest.map((s, i) => (
        <p key={i} className="mt-2.5 text-[15px] leading-7 text-slate-700">
          {renderInline(s, `s${i}`)}
        </p>
      ))}
    </div>
  );
}

export function ListBody({ items, style }: { items: string[]; style: 'bullet' | 'number' }) {
  if (style === 'number') {
    return (
      <ol className="mt-2 flex list-none flex-col gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-[15px] leading-7 text-slate-700">
            <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-extrabold text-white">
              {i + 1}
            </span>
            <span>{renderInline(item, `li${i}`)}</span>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="mt-2 flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-[15px] leading-7 text-slate-700">
          <span aria-hidden="true" className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-blue-700" />
          <span>{renderInline(item, `li${i}`)}</span>
        </li>
      ))}
    </ul>
  );
}

export function KeyPoint({ text }: { text: string }) {
  return (
    <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5">
      <p className="text-[15px] leading-7 font-semibold text-amber-950">{renderInline(text, 'key')}</p>
    </div>
  );
}
