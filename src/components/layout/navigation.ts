import { BarChart3, Home, Layers, PlayCircle, Settings, Target, Waypoints, type LucideIcon } from "lucide-react";
import type { Permission } from "@/types/domain";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  future?: boolean;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Overview", href: "/overview", icon: Home },
  { label: "My Journey", href: "/my-journey", icon: Waypoints },
  { label: "Learning", href: "/learning", icon: PlayCircle },
  { label: "Performance", href: "/performance", icon: BarChart3 },
  { label: "KPIs", href: "/kpis", icon: Target },
  { label: "Generate", href: "/generate", icon: Layers, future: true },
];

export const SECONDARY_NAV: NavItem[] = [{ label: "Settings", href: "/settings", icon: Settings }];

/** Keep the Settings navigation in step with the page-level access check. */
export function canAccessSettings(can: (permission: Permission) => boolean) {
  return can("settings.manage") || can("people.manage") || can("compliance.manage");
}

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
