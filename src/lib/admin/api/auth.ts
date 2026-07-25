import { AdminApiError } from "./errors";
import { adminHttp } from "./http";

export interface LoginInput {
  email: string;
  password: string;
}

/** Hits the dedicated login route (not the generic proxy) since it also sets the httpOnly cookie. */
export async function login(input: LoginInput): Promise<void> {
  const res = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await res.json().catch(() => ({}) as { message?: string | string[] });

  if (!res.ok) {
    const message = Array.isArray(data.message)
      ? data.message.join(", ")
      : (data.message ?? "Invalid email or password.");
    throw new AdminApiError(message, res.status);
  }
}

export async function logout(): Promise<void> {
  await fetch("/api/admin/logout", { method: "POST" });
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export function changePassword(input: ChangePasswordInput) {
  return adminHttp
    .post<{ success: true }>("admin/auth/change-password", input)
    .then((r) => r.data);
}
