'use client';

import { useState } from 'react';
import { MessageAdd01Icon, StarIcon } from '@hugeicons/core-free-icons';
import { getModules } from '@/lib/content';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card, PageHeader } from '@/components/ui/Card';
import { Alert, Field, Select, TextArea } from '@/components/ui/Field';

export default function FeedbackPage() {
  const modules = getModules().filter((m) => m.id !== 'M0' && m.id !== 'M8');
  const [moduleId, setModuleId] = useState('M2');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ module_id: moduleId, rating, comment }),
      });
      if (!res.ok) setError((await res.json()).error ?? 'Failed.');
      else setDone(true);
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="py-6">
      <PageHeader kicker="Feedback" title="How was this module?" lede="One rating helps us improve the training for everyone." />
      {done ? (
        <Card className="animate-pop mt-4 border-emerald-200 bg-emerald-50/60 p-6 text-center">
          <Icon icon={StarIcon} size={30} strokeWidth={1.8} className="mx-auto text-emerald-700" />
          <p className="mt-2 text-base font-extrabold text-emerald-900">Thanks — saved.</p>
          <p className="mt-1 text-sm text-emerald-800">Your rating makes the next version better.</p>
        </Card>
      ) : (
        <Card className="mt-4 p-4 sm:p-5">
          <form onSubmit={submit} className="flex flex-col gap-3">
            <Field label="Module">
              <Select value={moduleId} onChange={(e) => setModuleId(e.target.value)}>
                {modules.map((m) => <option key={m.id} value={m.id}>{m.id} · {m.title}</option>)}
              </Select>
            </Field>
            <div>
              <p className="text-sm font-bold text-slate-800" id="rating-label">Rating</p>
              <div className="mt-1.5 grid grid-cols-5 gap-2" role="radiogroup" aria-labelledby="rating-label">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    onClick={() => setRating(n)}
                    className={`press flex min-h-[52px] flex-col items-center justify-center rounded-xl border-2 ${rating === n ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-slate-200 bg-white text-slate-400'}`}
                  >
                    <Icon icon={StarIcon} size={20} strokeWidth={rating === n ? 2.2 : 1.6} />
                    <span className="text-xs font-extrabold">{n}</span>
                  </button>
                ))}
              </div>
            </div>
            <Field label="Comment (optional)">
              <TextArea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} maxLength={1000} placeholder="What worked? What was confusing?" />
            </Field>
            {error && <Alert>{error}</Alert>}
            <Button type="submit" loading={loading}>
              <Icon icon={MessageAdd01Icon} size={18} strokeWidth={2} /> Save feedback
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
}
