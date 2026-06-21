"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../logo";
import ThemeToggle from "../ThemeToggle";
import { useAuth } from "@/app/contexts/AuthContext";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import {
  LayoutDashboard,
  Dumbbell,
  ClipboardList,
  Users,
  Activity,
  Heart,
  LogOut,
  Shield,
  TrendingUp,
  AlertTriangle,
  FileText,
  BarChart2,
} from "lucide-react";

const BASE_PATH = "/fitness";

// Cleaned up duplicate keys and standardized URL slugs
const sidebarItems = [
  { key: "Dashboard", icon: LayoutDashboard, href: "" },
  { key: "Exercise Library", icon: Dumbbell, href: "exercise-library" },
  { key: "Training Plans", icon: ClipboardList, href: "training-plans" },
  { key: "Squad Fitness", icon: Users, href: "squad-fitness" },
  { key: "Capacity Tests", icon: Activity, href: "capacity-tests" },
  { key: "Load Monitoring", icon: BarChart2, href: "load-monitoring" },
  { key: "Sessions", icon: FileText, href: "sessions" },
  { key: "Workload", icon: TrendingUp, href: "workload" },
  { key: "Rehab Programs", icon: Heart, href: "rehab-programs" },
];



export default function FitnessSidebar() {
  const pathname = usePathname();
  const { user, isSystemAdmin, logout } = useAuth();

  return (
    <Sidebar className="border-e bg-secondarybg" collapsible="icon">
      <SidebarHeader className="px-4 py-4 border-b flex items-center justify-between">
        <div className="flex gap-4 items-center w-full">
          <div className="flex flex-col overflow-hidden flex-1">
            <h2 className="text-xl font-bold truncate">
              <Logo />
            </h2>
            <p className="text-xs text-muted-foreground truncate">
              Fitness & Conditioning
            </p>
          </div>
          <SidebarTrigger />
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 mt-4 flex flex-col justify-between h-[calc(100vh-120px)]">
        <div className="flex flex-col gap-1">
          <SidebarMenu>
            {sidebarItems.map((item) => {
              const fullPath = item.href
                ? `${BASE_PATH}/${item.href}`
                : BASE_PATH;

              const isActive =
                pathname === fullPath ||
                (item.href && pathname.startsWith(`${fullPath}/`));

              return (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.key}
                    className={
                      isActive
                        ? "sidebar-active"
                        : "hover:bg-primarybg hover:text-primarytx"
                    }
                  >
                    <Link href={fullPath} className="flex items-center gap-3 w-full">
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span className="truncate">{item.key}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}

          </SidebarMenu>
        </div>

        <div className="flex justify-center my-4">
          <ThemeToggle />
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t p-4 flex flex-col gap-2">
        {isSystemAdmin && user && (
          <div className="px-2 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium truncate">{user.fullName}</p>
              <p className="text-[10px] text-muted-foreground">{user.role}</p>
            </div>
          </div>
        )}
        <SidebarMenuButton
          className="w-full justify-start gap-2 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
          onClick={() => logout()}
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}