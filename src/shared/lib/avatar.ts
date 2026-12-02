export const getDicebearAvatarUrl = (username?: string) =>
  username
    ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(username)}`
    : undefined;
