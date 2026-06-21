import React from "react";
import ScoutingSidebar from "@/app/components/Scouting/ScoutingSidebar";
import RouteGuardWrapper from "@/app/components/RouteGuardWrapper";

export default function ScoutingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RouteGuardWrapper>
      <div className="flex h-screen w-full overflow-hidden">
  <ScoutingSidebar />
  <main className="flex-1 h-screen overflow-y-auto p-4">
    {children}
  </main>
</div>
    </RouteGuardWrapper>
  );
}
