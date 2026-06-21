"use client";

import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from "react";
import type { UserSession } from "@/app/types/authTypes";

// ============================================================
// TYPES
// ============================================================

type AuthContextType = {
  user: UserSession | null;
  token: string | null;
  isAuthenticated: boolean;
  isSystemAdmin: boolean;
  isAssistantCoach: boolean;
  isLoading: boolean;
  login: (token: string, user: UserSession) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserSession>) => void;
};

// ============================================================
// JWT HELPERS
// ============================================================

function decodeToken(token: string): Record<string, unknown> | null {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

function isTokenExpired(token: string): boolean {
  const payload = decodeToken(token);
  if (!payload) return true;
  const exp = payload.exp as number | undefined;
  if (!exp) return false;
  return Date.now() >= exp * 1000;
}

function extractUserFromToken(token: string): UserSession {
  const payload = decodeToken(token);
  const roleClaim =
    (payload?.role as string) ||
    (payload?.["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] as string) ||
    "AssistantCoach";
  const nameClaim =
    (payload?.name as string) ||
    (payload?.unique_name as string) ||
    (payload?.given_name as string) ||
    (payload?.sub as string) ||
    "";
  const emailClaim =
    (payload?.email as string) ||
    (payload?.upn as string) ||
    (payload?.sub as string) ||
    "";
  const userIdClaim =
    (payload?.sub as string) ||
    (payload?.oid as string) ||
    (payload?.nameidentifier as string) ||
    "";

  return {
    token,
    email: emailClaim,
    fullName: nameClaim,
    showName: nameClaim.split(" ")[0] || nameClaim,
    role: roleClaim,
    userId: userIdClaim,
    teamId: (payload?.tid as string) || null,
  };
}

// ============================================================
// CONSTANTS
// ============================================================

const STORAGE_KEY_TOKEN = "token";
const STORAGE_KEY_USER = "user";

// ============================================================
// INITIAL STATE FROM STORAGE
// ============================================================

function getInitialState(): { token: string | null; user: UserSession | null } {
  if (typeof window === "undefined") return { token: null, user: null };
  try {
    const storedToken = localStorage.getItem(STORAGE_KEY_TOKEN);
    if (!storedToken) return { token: null, user: null };

    if (isTokenExpired(storedToken)) {
      localStorage.removeItem(STORAGE_KEY_TOKEN);
      localStorage.removeItem(STORAGE_KEY_USER);
      return { token: null, user: null };
    }

    const storedUser = localStorage.getItem(STORAGE_KEY_USER);
    if (storedUser) {
      return { token: storedToken, user: JSON.parse(storedUser) as UserSession };
    }

    const parsed = extractUserFromToken(storedToken);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(parsed));
    return { token: storedToken, user: parsed };
  } catch {
    localStorage.removeItem(STORAGE_KEY_TOKEN);
    localStorage.removeItem(STORAGE_KEY_USER);
    return { token: null, user: null };
  }
}

const initialState = getInitialState();

// ============================================================
// CONTEXT
// ============================================================

const AuthContext = createContext<AuthContextType | null>(null);

// ============================================================
// PROVIDER
// ============================================================

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(initialState.token);
  const [user, setUser] = useState<UserSession | null>(initialState.user);

  const loginFn = useCallback((newToken: string, newUser: UserSession) => {
    localStorage.setItem(STORAGE_KEY_TOKEN, newToken);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY_TOKEN);
    localStorage.removeItem(STORAGE_KEY_USER);
    setToken(null);
    setUser(null);
  }, []);

  const updateUser = useCallback((updates: Partial<UserSession>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      token,
      isAuthenticated: !!token && !!user,
      isSystemAdmin: user?.role === "SystemAdmin",
      isAssistantCoach: user?.role === "AssistantCoach",
      isLoading: false,
      login: loginFn,
      logout,
      updateUser,
    }),
    [user, token, loginFn, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ============================================================
// HOOK
// ============================================================

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

// ============================================================
// EXPORT UTILITY
// ============================================================

export { extractUserFromToken, isTokenExpired };
