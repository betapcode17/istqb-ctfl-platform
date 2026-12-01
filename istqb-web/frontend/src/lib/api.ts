const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export function getGuestId(): string {
  if (typeof window === "undefined") return "ssr";
  let id = localStorage.getItem("istqb_guest_id");
  if (!id) {
    id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `g-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem("istqb_guest_id", id);
  }
  return id;
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("istqb_auth_token");
}

export interface StoredUser {
  id: string;
  email: string;
  name: string;
  role?: "user" | "admin";
  completedTheory?: string[];
}

export function setAuthSession(token: string, user: StoredUser): void {
  localStorage.setItem("istqb_auth_token", token);
  localStorage.setItem("istqb_user", JSON.stringify(user));
  window.dispatchEvent(new Event("istqb-auth-changed"));
}

export function clearAuthSession(): void {
  localStorage.removeItem("istqb_auth_token");
  localStorage.removeItem("istqb_user");
  window.dispatchEvent(new Event("istqb-auth-changed"));
}

export function getStoredUser(): StoredUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("istqb_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function openAuthModal(mode: "login" | "register" = "login"): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("istqb-open-auth", { detail: mode }));
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  const token = getAuthToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  headers.set("X-Guest-Id", getGuestId());

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    let msg = `API Error ${res.status}`;
    try {
      const data = await res.json();
      if (data?.error) msg = data.error;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }
  return res.json() as Promise<T>;
}
