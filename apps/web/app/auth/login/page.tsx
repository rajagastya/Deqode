"use client";
import { useState } from 'react';
import { apiBase, setAuth } from '../../../lib/api';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    const res = await fetch(`${apiBase()}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    if (!data.token) { setError(data.error || 'Login failed'); return; }
    setAuth(data.token, data.userId, data.email);
    window.location.href = '/threads';
  };

  return (
    <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
      <div style={{ width: 360, display: 'grid', gap: 12 }}>
        <h2>Login</h2>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        {error && <div style={{ color: 'red' }}>{error}</div>}
        <button onClick={submit}>Login</button>
        <div>New here? <Link href="/auth/register">Register</Link></div>
      </div>
    </main>
  );
}


