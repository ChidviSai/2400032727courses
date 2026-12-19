const API_BASE = import.meta.env.VITE_API_URL || '/api';
export function api(path, options = {}) {
  const token = localStorage.getItem('kluToken');
  return fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
  }).then(async response => {
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || `API request failed (${response.status})`);
    return body;
  });
}
