import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createProfile,
  CreateProfilePayload,
  getProfile,
  uploadAvatar,
} from "../api/profileService";

export const profileKeys = {
  detail: (userId: number) => ["profile", userId] as const,
};

export function useProfile(userId: number | undefined) {
  return useQuery({
    queryKey: profileKeys.detail(userId ?? 0),
    queryFn: () => getProfile(userId!),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
  });
}

type CreateProfileVariables = {
  payload: CreateProfilePayload;
  avatarFile: File | null;
};

export function useCreateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ payload, avatarFile }: CreateProfileVariables) => {
      if (avatarFile) await uploadAvatar(avatarFile);
      return createProfile(payload);
    },
    onSuccess: (profile) => {
      queryClient.setQueryData(profileKeys.detail(profile.userId), profile);
    },
  });
}
