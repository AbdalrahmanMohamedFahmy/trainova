"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AuthProvider } from "@/app/contexts/AuthContext";
import { Provider } from "react-redux";
import { store } from "@/lib/store";

export default function Providers({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <Provider store={store}>
      <NextThemesProvider {...props}>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <Toaster position="top-center" reverseOrder={false} />
            <SidebarProvider>{children}</SidebarProvider>
          </AuthProvider>
        </QueryClientProvider>
      </NextThemesProvider>
    </Provider>
  );
}