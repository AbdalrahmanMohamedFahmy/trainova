import React from "react";
import { PlayerSidebar } from "@/app/components/Player";
import RouteGuardWrapper from "@/app/components/RouteGuardWrapper";

export default function PlayerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RouteGuardWrapper>
      <div className="flex min-h-screen w-full">
        <PlayerSidebar />
        <main className="flex-1 min-h-screen">
          {children}
        </main>
      </div>
    </RouteGuardWrapper>
  );
}
