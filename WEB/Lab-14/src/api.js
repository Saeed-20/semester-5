// Talks to the Lab 12 API. Override with VITE_API_URL if it runs elsewhere.
export const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...options
  });
  const json = await res.json().catch(() => ({ success: false, error: 'Invalid server response' }));
  if (!res.ok || json.success === false) throw new Error(json.error || `HTTP ${res.status}`);
  return json.data;
}
