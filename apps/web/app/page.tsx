"use client";
import { useState } from 'react';

export default function Home() {
  const [value, setValue] = useState("");
  return (
    <main style={{ padding: 24 }}>
      <h1>Deep Finance Research Chatbot</h1>
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Type a question..." />
      <p>Coming soon...</p>
    </main>
  );
}


