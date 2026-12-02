import api from "@/shared/api/httpClient";
import {
  TRAINING_ENDPOINTS,
  USERS_ENDPOINTS,
} from "@/shared/config/api.config";
import ProfileData from "../types";

export type CreateProfilePayload = Omit<ProfileData, "id">;

type HttpError = {
  response?: { status?: number; data?: { message?: string } };
};

export const getErrorMessage = (error: unknown) =>
  (error as HttpError)?.response?.data?.message;

export async function getProfile(userId: number): Promise<ProfileData | null> {
  try {
    const { data } = await api.get<ProfileData>(
      `${TRAINING_ENDPOINTS.USER_PROFILES}/${userId}`,
    );
    return data && typeof data === "object" && "id" in data ? data : null;
  } catch (error) {
    if ((error as HttpError)?.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function createProfile(
  payload: CreateProfilePayload,
): Promise<ProfileData> {
  const { data } = await api.post<ProfileData>(
    TRAINING_ENDPOINTS.USER_PROFILES,
    payload,
  );
  return data;
}

export async function uploadAvatar(file: File): Promise<void> {
  const form = new FormData();
  form.append("avatar", file);
  await api.post(USERS_ENDPOINTS.AVATAR, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}
