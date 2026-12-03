import axios from "axios";
import { API_URL } from "@/shared/config/api.config";

export type AccountUser = {
  id: number;
  username: string;
  email: string;
  avatarUrl?: string;
};

type UpdateAccountResponse = {
  message: string;
  user?: AccountUser;
  avatarUrl?: string;
};

export type UpdateAccountPayload = {
  username: string;
  email: string;
  avatarUrl?: string;
  password?: string;
  confirmPassword?: string,
};

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export async function uploadAccountAvatar(file: File): Promise<string> {
  const avatarFormData = new FormData();
  avatarFormData.append("avatar", file);

  const response = await axios.post<{ avatarUrl: string }>(
    "/api/upload-avatar",
    avatarFormData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        ...authHeader(),
      },
    },
  );
  return response.data.avatarUrl;
}

export async function updateAccount(payload: UpdateAccountPayload) {
  const response = await axios.put<UpdateAccountResponse>(
    `${API_URL}/api/users/profile`,
    payload,
    {
      headers: {
        ...authHeader(),
        "Content-Type": "application/json",
      },
      withCredentials: true,
    },
  );
  return response.data;
}

export async function deleteAccount(password: string) {
  await axios({
    method: "delete",
    url: `${API_URL}/api/users/account`,
    data: { password },
    headers: {
      ...authHeader(),
      "Content-Type": "application/json",
    },
    withCredentials: true,
  });
}
