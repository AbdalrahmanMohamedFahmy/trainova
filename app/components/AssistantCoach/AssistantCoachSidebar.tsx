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
  LayoutDashboard,
  Users,
  TrendingUp,
  GitCompareArrows,
  ClipboardList,
  Target,
  UserCog,
  LogOut,
  Shield,
} from "lucide-react";

const BASE_PATH = "/assistant-coach";

const sidebarItems = [
  { key: "Dashboard", icon: LayoutDashboard, href: "" },
  { key: "Match Log", icon: ClipboardList, href: "match-log" },
  { key: "Players", icon: Users, href: "players" },
  { key: "Season Trends", icon: TrendingUp, href: "season-trends" },
  { key: "Head-to-Head", icon: GitCompareArrows, href: "head-to-head" },
  { key: "Tactical Review", icon: Target, href: "tactical-review" },
  { key: "Club Users", icon: UserCog, href: "users" },
];


export default function AssistantCoachSidebar() {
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
                Assistant Coach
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
              pathname === fullPath || pathname.startsWith(`${fullPath}/`);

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
                  <Link href={fullPath} className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    {!collapsed && <span>{item.key}</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}

        </SidebarMenu>

        <div className="flex justify-center mt-4">
          <ThemeToggle />
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        {isSystemAdmin && !collapsed && user && (
          <div className="mb-2 px-2 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <div className="flex items-center gap-2">
              <Shield className="h-3.5 w-3.5 text-emerald-500" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium truncate">{user.fullName}</p>
                <p className="text-[10px] text-muted-foreground">{user.role}</p>
              </div>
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
