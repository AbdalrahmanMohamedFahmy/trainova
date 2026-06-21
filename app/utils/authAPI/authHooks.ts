"use client";

import { useAuth } from "@/app/contexts/AuthContext";
import { MODULE_PERMISSIONS } from "@/app/types/authTypes";
import type { AppRole, UserSession } from "@/app/types/authTypes";

/**
 * Returns the current user session.
 * Throws if not authenticated — use only in guarded routes.
 */
export function useCurrentUser(): UserSession {
  const { user } = useAuth();
  if (!user) throw new Error("useCurrentUser requires an authenticated user");
  return user;
}

/**
 * Returns the current user's role.
 */
export function useRole(): AppRole | null {
  const { user } = useAuth();
  return (user?.role as AppRole) ?? null;
}

/**
 * Returns permission helpers based on the current user's role.
 */
export function usePermissions() {
  const { isSystemAdmin, user } = useAuth();
  const role = user?.role as AppRole | undefined;

  return {
    role: role ?? null,
    isSystemAdmin,
    canAccessModule: (path: string): boolean => {
      if (isSystemAdmin) return true;
      const allowed = MODULE_PERMISSIONS[path as keyof typeof MODULE_PERMISSIONS];
      return allowed ? allowed.includes(role!) : false;
    },
    canManageUsers: isSystemAdmin || role === "AssistantCoach",
    canManagePlayers: isSystemAdmin || role === "AssistantCoach" || role === "HeadCoach",
    canViewMedical: isSystemAdmin || role === "Doctor" || role === "HeadCoach",
    canViewFitness: isSystemAdmin || role === "FitnessCoach",
  };
}
