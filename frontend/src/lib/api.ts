const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const getToken = () => {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem("jeevannetra_token");
};

export const setSession = (token: string) => {
  localStorage.setItem("jeevannetra_token", token);
};

export const clearSession = () => {
  localStorage.removeItem("jeevannetra_token");
};

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    },
    cache: "no-store"
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Request failed");
  }

  if (response.status === 204) {
    return {} as T;
  }

  return (await response.json()) as T;
}
