import { AUTH_ENDPOINTS } from "@/shared/config/api.config";

export type RegisterPayload = {
  username: string;
  email: string;
  password: string;
};

export async function registerUser(payload: RegisterPayload) {
  const response = await fetch(AUTH_ENDPOINTS.SIGNUP, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "include",
  });

  const data = await response.json();

  return { ok: response.ok, data };
}
