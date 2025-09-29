"use client";
import { useEffect, useRef, useState } from 'react';

export default function ChatPage() {
  const [query, setQuery] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<any[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const start = async () => {
    setLog([]);
    setAnswer("");
    setSources([]);
    controllerRef.current?.abort();
    controllerRef.current = new AbortController();
    const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';
    const res = await fetch(`${base}/chat/demo-thread/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
      signal: controllerRef.current.signal
    });
    if (!res.body) return;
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
        if (event === 'thinking') setLog((l) => [...l, data.text]);
        if (event === 'token') setAnswer((a) => a + data.text);
        if (event === 'sources') setSources(data.items || []);
        if (event === 'final') setLog((l) => [...l, 'Done']);
      });
    }
  };

  useEffect(() => () => controllerRef.current?.abort(), []);

  return (
    <main style={{ padding: 24, display: 'grid', gap: 16 }}>
      <h2>Chat</h2>
      <div style={{ display: 'flex', gap: 8 }}>
        <input style={{ flex: 1 }} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ask about finance..." />
        <button onClick={start}>Ask</button>
        <a style={{ paddingLeft: 8 }} href={(process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001') + '/report/demo-thread/download'}>Download report</a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <section>
          <h3>Thinking</h3>
          <ul>
            {log.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Answer</h3>
          <div>{answer}</div>
          <h4>Sources</h4>
          <ul>
            {sources.map((s, i) => (
              <li key={i}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> - {s.snippet}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}


