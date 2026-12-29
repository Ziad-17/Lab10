const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function api(path = "", method = "GET", body) {
  const res = await fetch(`${API}/api/todos${path}`, {
    method,
    headers: body && { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.status === 204 ? null : res.json();
}
