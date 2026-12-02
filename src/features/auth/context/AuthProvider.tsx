"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import { useRouter } from "next/navigation";
import { AUTH_ENDPOINTS } from "@/shared/config/api.config";
import api from "@/shared/api/httpClient";
import User from "@/shared/types/user";
import { LoginResponse, MeResponse, UserDto } from "../types";
import { sendClientInfo } from "../lib/sendClientInfo";

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  updateUser: (newUserData: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const toUser = (dto: UserDto): User => ({
  id: dto.id,
  email: dto.email,
  username: dto.username,
  createdAt: dto.createdAt,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const hasCheckedAuth = useRef(false);

  const clearAuthState = useCallback(() => {
    setUser(null);
    localStorage.removeItem("token");
  }, []);

  const updateUser = useCallback((newUserData: Partial<User>) => {
    setUser((prevData) => (prevData ? { ...prevData, ...newUserData } : null));
  }, []);

  const checkAuth = useCallback(async () => {
    if (hasCheckedAuth.current) return;
    hasCheckedAuth.current = true;

    setIsLoading(true);
    try {
      const response = await api.get<MeResponse>(AUTH_ENDPOINTS.ME, {
        withCredentials: true,
      });

      if (response.data?.success && response.data.user) {
        setUser(toUser(response.data.user));

        const token = localStorage.getItem("token");
        if (token) {
          sendClientInfo(token).catch((error) => {
            console.log("Cookie setup completed with warnings:", error);
          });
        }
      } else {
        await clearAuthState();
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      await clearAuthState();
    } finally {
      setIsLoading(false);
    }
  }, [clearAuthState]);

  const login = useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      try {
        const response = await api.post<LoginResponse>(AUTH_ENDPOINTS.LOGIN, {
          email: email,
          password,
        });

        if (!response.data?.token) {
          throw new Error(response.data?.error || "No token received");
        }

        localStorage.setItem("token", response.data.token);
        hasCheckedAuth.current = false;

        if (response.data.user) {
          setUser(toUser(response.data.user));
        }

        sendClientInfo(response.data.token).catch((error) => {
          console.log(
            "Cookie setup after login completed with warnings:",
            error,
          );
        });

        router.push("/");
      } catch (error) {
        await clearAuthState();
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [clearAuthState, router],
  );

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await api.post(AUTH_ENDPOINTS.LOGOUT, {}, { withCredentials: true });
      await clearAuthState();
      hasCheckedAuth.current = false;
      router.push("/auth");
    } catch (error) {
      console.error("Logout failed:", error);
      await clearAuthState();
    } finally {
      setIsLoading(false);
    }
  }, [clearAuthState, router]);

  useEffect(() => {
    if (!hasCheckedAuth.current) {
      checkAuth();
    }
  }, [checkAuth]);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, logout, checkAuth, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
