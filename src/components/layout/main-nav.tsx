"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Receipt,
  FileText,
  Settings,
  ArrowRightLeft,
  Wand2,
  Shield,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/transactions", label: "Transactions", icon: ArrowRightLeft },
  { href: "/invoicing", label: "Invoicing", icon: Receipt },
  { href: "/ai", label: "AI Assistant", icon: Wand2 },
];

const bottomLinks = [
    { href: "/admin", label: "Admin", icon: Shield },
    { href: "/settings", label: "Settings", icon: Settings },
]

export function MainNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  }

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={isActive(link.href)}
            tooltip={{ children: link.label }}
          >
            <Link href={link.href}>
              <link.icon />
              <span>{link.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export function BottomNav() {
    const pathname = usePathname();
    
    const isActive = (href: string) => {
      return pathname.startsWith(href);
    }

    return (
        <SidebarMenu>
            {bottomLinks.map((link) => (
                <SidebarMenuItem key={link.href}>
                    <SidebarMenuButton
                        asChild
                        isActive={isActive(link.href)}
                        tooltip={{ children: link.label }}
                    >
                        <Link href={link.href}>
                            <link.icon />
                            <span>{link.label}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
    )
}
