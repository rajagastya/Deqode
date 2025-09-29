export function apiBase(): string {
  return process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';
}

export function getAuth(): { token: string | null; userId: string | null; email: string | null } {
  if (typeof window === 'undefined') return { token: null, userId: null, email: null };
  return {
    token: localStorage.getItem('token'),
    userId: localStorage.getItem('userId'),
    email: localStorage.getItem('email'),
  };
}

export function setAuth(token: string, userId: string, email: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('token', token);
  localStorage.setItem('userId', userId);
  localStorage.setItem('email', email);
}

export function clearAuth(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('token');
  localStorage.removeItem('userId');
  localStorage.removeItem('email');
}


