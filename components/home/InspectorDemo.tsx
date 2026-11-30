'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight01Icon, ScanIcon } from '@hugeicons/core-free-icons';
import { inspect } from '@/lib/inspector';
import { Icon } from '@/components/ui/Icon';
import { VerdictBadge } from '@/components/ui/Verdict';

const EXAMPLE = 'https://lasu.edu.ng.account-check.com/login';

export function InspectorDemo() {
  const [input, setInput] = useState(EXAMPLE);
  const [show, setShow] = useState(false);
  const result = inspect(input.trim() || EXAMPLE, ['lasu.edu.ng']);

  return (
    <div className="overflow-hidden rounded-2xl bg-white text-slate-900">
      <div className="flex flex-col gap-2 p-4 sm:flex-row">
        <label htmlFor="demo-link" className="sr-only">Try a link</label>
        <input
          id="demo-link"
          value={input}
          onChange={(e) => { setInput(e.target.value); setShow(true); }}
          className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 font-mono text-sm outline-none placeholder:text-slate-400 focus:border-blue-600"
          placeholder="https://…"
          inputMode="url"
          spellCheck={false}
        />
        <Link
          href={`/inspect`}
          className="press flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-base font-bold text-white"
        >
          <Icon icon={ScanIcon} size={18} strokeWidth={2.2} /> Inspect a link
        </Link>
      </div>
      <div className="border-t border-slate-100 px-4 py-3">
        {show && input.trim() ? (
          <div className="animate-rise">
            <VerdictBadge verdict={result.verdict} />
            <p className="mt-2 text-sm text-slate-700">
              Real domain:{' '}
              <span className="font-mono font-bold">{result.registeredDomain ?? 'could not be determined'}</span>
              {result.registeredDomain === 'account-check.com' && (
                <span> — look beyond the familiar name.</span>
              )}
            </p>
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            Try it: edit the link above — the verdict updates as you type.{' '}
            <span className="font-semibold">Structure only; never visits the page.</span>
          </p>
        )}
      </div>
    </div>
  );
}

export function InspectorCta() {
  return (
    <Link
      href="/inspect"
      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-white underline underline-offset-4"
    >
      Open the full inspector <Icon icon={ArrowRight01Icon} size={16} strokeWidth={2.4} />
    </Link>
  );
}
