"use client";

import { usePathname } from "next/navigation";
import { useRouteGuard } from "@/app/utils/routeGuard";

export default function RouteGuardWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  useRouteGuard(pathname);
  return <>{children}</>;
}
