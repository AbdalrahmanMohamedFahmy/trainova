import React from "react";
import { AssistantCoachSidebar } from "@/app/components/AssistantCoach";
import RouteGuardWrapper from "@/app/components/RouteGuardWrapper";

export default function AssistantCoachLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RouteGuardWrapper>
      <div className="flex min-h-screen w-full">
        <AssistantCoachSidebar />
        <main className="flex-1 m-4 min-h-screen">
          {children}
        </main>
      </div>
    </RouteGuardWrapper>
  );
}
