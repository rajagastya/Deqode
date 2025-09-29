"use client";
import { useState } from 'react';
import { apiBase } from '../../../lib/api';
import Link from 'next/link';

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    const res = await fetch(`${apiBase()}/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    if (!data.id) { setError('Registration failed'); return; }
    setOk(true);
  };

  return (
    <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
      <div style={{ width: 360, display: 'grid', gap: 12 }}>
        <h2>Register</h2>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        {error && <div style={{ color: 'red' }}>{error}</div>}
        {ok ? <div>Registered! <Link href="/auth/login">Login</Link></div> : <button onClick={submit}>Register</button>}
        <div>Have an account? <Link href="/auth/login">Login</Link></div>
      </div>
    </main>
  );
}


