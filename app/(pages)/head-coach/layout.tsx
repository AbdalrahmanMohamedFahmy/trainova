import React from "react";
import HeadCoachSidebar from "../../components/Head-coach/HeadCoachSidebar";
import RouteGuardWrapper from "@/app/components/RouteGuardWrapper";

export default function HeadCoachLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RouteGuardWrapper>
      <div className="flex min-h-screen w-full">
        <HeadCoachSidebar />
        <main className="flex-1 min-h-screen">
          {children}
        </main>
      </div>
    </RouteGuardWrapper>
  );
}
