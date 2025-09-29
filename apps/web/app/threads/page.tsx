"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiBase, getAuth } from '../../lib/api';

export default function ThreadsPage() {
  const { userId } = getAuth();
  const [threads, setThreads] = useState<any[]>([]);

  useEffect(() => {
    if (!userId) { window.location.href = '/auth/login'; return; }
    fetch(`${apiBase()}/threads?userId=${userId}`).then(r => r.json()).then(setThreads);
  }, [userId]);

  const createThread = async () => {
    const res = await fetch(`${apiBase()}/threads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId, title: 'New Thread' }) });
    const t = await res.json();
    window.location.href = `/threads/${t.id}`;
  };

  return (
    <main style={{ padding: 24 }}>
      <h2>Threads</h2>
      <button onClick={createThread}>New Thread</button>
      <ul>
        {threads.map((t) => (
          <li key={t.id}><Link href={`/threads/${t.id}`}>{t.title}</Link></li>
        ))}
      </ul>
    </main>
  );
}


