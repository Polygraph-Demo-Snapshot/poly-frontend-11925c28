const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getAppTitle(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/app-info/title`);
  if (!res.ok) throw new Error('Failed to fetch app title');
  return res.json() as Promise<string>;
}
