import Link from 'next/link';

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 py-10">
      <h1 className="text-3xl font-bold">PhishWise</h1>
      <p className="text-base text-zinc-600">
        Short, practical anti-phishing training for LASU students. Start by checking a link.
      </p>
      <Link
        href="/inspect"
        className="flex min-h-[44px] items-center justify-center rounded-md bg-black px-5 py-3 text-base font-semibold text-white"
      >
        Check a link
      </Link>
      <Link
        href="/modules"
        className="flex min-h-[44px] items-center justify-center rounded-md border border-zinc-300 px-5 py-3 text-base font-semibold"
      >
        Browse modules
      </Link>
      <p className="text-sm text-zinc-600">Free. No sign-in needed to inspect a link.</p>
    </main>
  );
}
