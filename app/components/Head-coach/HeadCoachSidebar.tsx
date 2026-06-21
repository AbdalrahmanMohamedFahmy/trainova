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
  useSidebar,
} from "@/components/ui/sidebar";

import {
  CheckSquare,
  Users,
  Activity,
  Video,
  Calendar,
  HeartPulse,
  Dumbbell,
  Clock,
  LogOut,
  Shield,
  TrendingUp,
} from "lucide-react";

const BASE_PATH = "/head-coach";

const sidebarItems = [
  { key: "Dashboard", icon: CheckSquare, href: "" },
  { key: "Players Profiles", icon: Users, href: "players-profiles" },
  { key: "Match Analysis", icon: Activity, href: "matches-analysis" },
  { key: "Video Analysis", icon: Video, href: "videos-analysis" },
  { key: "Training Plans", icon: Calendar, href: "training-plans" },
  { key: "Medical Records", icon: HeartPulse, href: "medical-records" },
  { key: "Fitness Records", icon: Dumbbell, href: "fitness-records" },
  { key: "Timeline", icon: Clock, href: "timeline" },
];

const adminCrossLinks = [
  { key: "Assistant Coach", icon: TrendingUp, href: "/assistant-coach" },
  { key: "Fitness", icon: Dumbbell, href: "/fitness" },
  { key: "Medical", icon: HeartPulse, href: "/medical" },
];

export default function HeadCoachSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const { user, isSystemAdmin, logout } = useAuth();
  const collapsed = state === "collapsed";

  return (
    <Sidebar className="border-e bg-secondarybg" collapsible="icon">
      <SidebarHeader className="px-4 py-4 border-b flex items-center justify-between">
        <div className="flex gap-4 items-center">
          {!collapsed && (
            <div className="flex flex-col overflow-hidden">
              <h2 className="text-xl font-bold truncate">
                <Logo />
              </h2>
              <p className="text-xs text-muted-foreground truncate">
                Head Coach
              </p>
            </div>
          )}
          <SidebarTrigger />
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 mt-4 flex flex-col justify-between h-full">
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
                      ? "bg-activebg text-activetx hover:bg-activebg hover:text-activetx"
                      : "hover:bg-primarybg hover:text-primarytx"
                  }
                >
                  <Link href={fullPath} className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    {!collapsed && <span>{item.key}</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}

          {isSystemAdmin && !collapsed && (
            <>
              <div className="px-3 pt-4 pb-1">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground/60 font-semibold">
                  All Modules
                </p>
              </div>
              {adminCrossLinks.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <SidebarMenuItem key={item.key}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.key}
                      className={
                        isActive
                          ? "bg-activebg text-activetx"
                          : "hover:bg-primarybg hover:text-primarytx"
                      }
                    >
                      <Link href={item.href} className="flex items-center gap-3">
                        <item.icon className="h-5 w-5" />
                        <span>{item.key}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </>
          )}
        </SidebarMenu>

        <div className="flex justify-center mt-4">
          <ThemeToggle />
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        {isSystemAdmin && !collapsed && user && (
          <div className="mb-2 px-2 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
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
          {!collapsed && <span>Logout</span>}
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
