"use client";
import { Home, LayoutDashboard, Package, Plus, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";

// Menu items.
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Inventory",
    url: "/dashboard/inventory",
    icon: Package,
  },
  {
    title: "Add Product",
    url: "/dashboard/add-product",
    icon: Plus,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
];

export function AppSidebar({ currentPath }) {
  const { user } = useUser();
  return (
    <Sidebar className={"relative h-full"}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className={"text-gray-500 font-bold"}>
            Dashboard Mangment System
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = currentPath === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link
                        className={`${
                          isActive
                            ? "bg-gray-200 text-purple-700 font-bold"
                            : "text-gray-700"
                        }`}
                        href={item.url}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="absolute bottom-5 left-5">
          <div className="flex items-center gap-3">
            <UserButton />
            <span>{user?.firstName}</span>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
