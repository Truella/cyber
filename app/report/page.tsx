import Link from 'next/link';

export default function ReportPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">How to report a suspicious message</h1>
      <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-base">
        <li>Do not reply, tap links, or send money or codes.</li>
        <li>Take a screenshot and note the sender number or address.</li>
        <li>Report inside the app where you got it (WhatsApp, SMS, email).</li>
        <li>Warn the group or person who forwarded it to you.</li>
        <li>Verify through the official site or office before acting.</li>
      </ol>
      <p className="mt-3 text-sm text-zinc-600">
        LASU ICT contact will be added here once confirmed.
      </p>
      <Link href="/inspect" className="mt-3 block text-sm font-semibold underline">
        Check the link with the inspector
      </Link>
    </main>
  );
}
