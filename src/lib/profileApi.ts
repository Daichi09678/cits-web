import type { AdminProfile, AdminProfileInput } from "./profile";

const BASE = "/api/admin/profile";

async function request<T>(init?: RequestInit): Promise<T> {
  const response = await fetch(BASE, {
    ...init,
    credentials: "same-origin",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  const payload = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
  };

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Permintaan profil gagal.");
  }

  return payload as T;
}

export async function fetchAdminProfile(): Promise<AdminProfile> {
  const payload = await request<{ data: AdminProfile }>();
  return payload.data;
}

export async function saveAdminProfile(input: AdminProfileInput): Promise<AdminProfile> {
  const payload = await request<{ data: AdminProfile }>({
    method: "PUT",
    body: JSON.stringify(input),
  });
  return payload.data;
}
