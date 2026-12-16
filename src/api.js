// Client de l'API : le seul module qui connaît les URL et fetch
const API_TIMEOUT = 5000;

export class HttpError extends Error {
  constructor(status, message, details = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.details = details;
  }
}

export async function request(path, { method = "GET", body, token, signal } = {}) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  const timeoutSignal = AbortSignal.timeout(API_TIMEOUT);
  const response = await fetch(path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal,
  });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new HttpError(response.status, data.error ?? `Erreur HTTP ${response.status}`, data);
  return data;
}

export function getProducts({ query = "" } = {}, { signal } = {}) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  return request(`/api/products${params.size > 0 ? `?${params}` : ""}`, { signal });
}

export function getReviews(productId) {
  return request(`/api/products/${encodeURIComponent(productId)}/reviews`);
}

export function createProduct(product, token) {
  return request("/api/products", { method: "POST", body: product, token });
}
