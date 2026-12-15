const RAW_URL = import.meta.env.VITE_API_URL || '';

export const API_URL = RAW_URL.replace(/\/+$/, '');
export const API_ENABLED = Boolean(API_URL);

export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function apiRequest(
  path,
  { method = 'GET', body, token, timeout = 15000, keepalive = false } = {}
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;

  try {
    const response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body && !isForm ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
      signal: controller.signal,
      keepalive,
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data?.code || 'SERVER_ERROR',
        data?.message || 'Request failed',
        data?.details
      );
    }
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(0, error.name === 'AbortError' ? 'TIMEOUT' : 'NETWORK', 'Network error');
  } finally {
    clearTimeout(timer);
  }
}
