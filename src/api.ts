const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("series_token");
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({ error: "Error de conexión" }));
    throw new Error(body.error || "Error en la solicitud");
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
