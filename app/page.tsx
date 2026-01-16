'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const submit = async () => {
    setError('');
    if (!code) return;

    const res = await fetch('/api/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });

    if (res.ok) {
      router.push(`/letter/${code}`);
    } else {
      setError('That letter isn’t here yet.');
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#f6f3ee] px-6 text-neutral-800">
      <h1 className="text-2xl mb-6 text-center font-light tracking-wide">
        Enter your letter code
      </h1>

      <input
        className="border border-neutral-300 rounded-lg px-4 py-3 w-full max-w-sm text-center tracking-widest bg-white/70 focus:outline-none focus:ring-2 focus:ring-neutral-400"
        placeholder="CALM-SOL"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
      />

      <button
        onClick={submit}
        className="mt-5 px-6 py-2 rounded-lg bg-neutral-800 text-white hover:bg-neutral-700 transition"
      >
        Open
      </button>

      {error && (
        <p className="mt-4 text-sm text-neutral-600">
          {error}
        </p>
      )}
    </main>
  );
}

