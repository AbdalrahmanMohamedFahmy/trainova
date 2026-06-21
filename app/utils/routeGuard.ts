"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/contexts/AuthContext";
import { MODULE_PERMISSIONS } from "@/app/types/authTypes";

export function useRouteGuard(pathname: string) {
  const { isAuthenticated, isSystemAdmin, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) return;

    if (isSystemAdmin) return;

    const allowedRoles = Object.entries(MODULE_PERMISSIONS).find(([prefix]) =>
      pathname.startsWith(prefix)
    );

    if (allowedRoles && user) {
      const hasAccess = allowedRoles[1].includes(user.role as never);
      if (!hasAccess) {
        router.push("/");
      }
    }
  }, [isAuthenticated, isSystemAdmin, user, pathname, router]);
}
