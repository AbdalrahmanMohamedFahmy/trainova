import React from "react";
import FitnessSidebar from "@/app/components/Fitness/FitnessSidebar";
import RouteGuardWrapper from "@/app/components/RouteGuardWrapper";

export default function FitnessLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RouteGuardWrapper>
      <div className="flex min-h-screen w-full">
        <FitnessSidebar />
        <main className="flex-1 min-h-screen m-4">
          {children}
        </main>
      </div>
    </RouteGuardWrapper>
  );
}
