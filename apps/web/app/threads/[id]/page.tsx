"use client";
import { useEffect, useRef, useState } from 'react';
import { apiBase, getAuth } from '../../../lib/api';
import Link from 'next/link';

export default function ThreadPage({ params }: { params: { id: string } }) {
  const threadId = params.id;
  const { userId } = getAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [sources, setSources] = useState<any[]>([]);
  const [streamAnswer, setStreamAnswer] = useState("");
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!userId) { window.location.href = '/auth/login'; return; }
    fetch(`${apiBase()}/threads/${threadId}/messages`).then(r => r.json()).then(setMessages);
  }, [threadId, userId]);

  const send = async () => {
    if (!input.trim()) return;
    await fetch(`${apiBase()}/threads/${threadId}/messages`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ role: 'user', content: input }) });
    setMessages((m) => [...m, { role: 'user', content: input }]);
    setInput("");

    controllerRef.current?.abort();
    controllerRef.current = new AbortController();
    const res = await fetch(`${apiBase()}/chat/${threadId}/stream`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: input, userId }), signal: controllerRef.current.signal });
    if (!res.body) return;
    setStreamAnswer("");
    setSources([]);
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      chunk.split('\n\n').forEach((evt) => {
        if (!evt.trim()) return;
        const lines = evt.split('\n');
        const event = lines[0].replace('event: ', '').trim();
        const dataLine = lines.find((l) => l.startsWith('data: ')) || 'data: {}';
        const data = JSON.parse(dataLine.replace('data: ', ''));
        if (event === 'token') setStreamAnswer((a) => a + data.text);
        if (event === 'sources') setSources(data.items || []);
        if (event === 'final') setMessages((m) => [...m, { role: 'assistant', content: data.markdown }]);
      });
    }
  };

  return (
    <main style={{ display: 'grid', gridTemplateColumns: '280px 1fr', minHeight: '100vh' }}>
      <aside style={{ padding: 16, borderRight: '1px solid #ddd' }}>
        <h3>Thread</h3>
        <div><Link href={`/report/${threadId}`}>Report</Link></div>
        <h4>Sources</h4>
        <ul>
          {sources.map((s, i) => (
            <li key={i}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>
          ))}
        </ul>
      </aside>
      <section style={{ padding: 16, display: 'grid', gap: 12 }}>
        <div>
          {messages.map((m, i) => (
            <div key={i} style={{ whiteSpace: 'pre-wrap', background: m.role === 'assistant' ? '#fafafa' : 'transparent', padding: 8, borderRadius: 6 }}>
              <b>{m.role}:</b> {m.content}
            </div>
          ))}
          {streamAnswer && <div style={{ whiteSpace: 'pre-wrap', background: '#fafafa', padding: 8, borderRadius: 6 }}><b>assistant:</b> {streamAnswer}</div>}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input style={{ flex: 1 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask..." />
          <button onClick={send}>Send</button>
        </div>
      </section>
    </main>
  );
}


