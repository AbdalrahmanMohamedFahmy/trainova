import React from "react";
import MedicalSidebar from "@/app/components/Medical/MedicalSidebar";
import RouteGuardWrapper from "@/app/components/RouteGuardWrapper";

export default function MedicalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RouteGuardWrapper>
      <div className="flex min-h-screen w-full">
        <MedicalSidebar />
        <main className="flex-1 min-h-screen m-4">
          {children}
        </main>
      </div>
    </RouteGuardWrapper>
  );
}
