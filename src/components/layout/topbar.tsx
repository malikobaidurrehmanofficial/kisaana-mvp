"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Bell,
  Menu,
  Moon,
  PanelLeftClose,
  Search,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { cn, getInitials } from "@/lib/utils";
import { useSidebar } from "@/store/sidebar-context";
import { roleDefinitions, useAccess } from "@/store/access-context";

function getPageLabel(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  const current = segments.at(-1) ?? "dashboard";

  return current
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function Topbar() {
  const pathname = usePathname();
  const { toggleMobile, toggleCollapse } = useSidebar();
  const { resolvedTheme, setTheme } = useTheme();
  const pageLabel = useMemo(() => getPageLabel(pathname), [pathname]);
  const officerName = "Ayesha Mahmood";
  const { role, setRole, roleDefinition } = useAccess();

  return (
    <header className="shrink-0 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/78">
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        <Button variant="ghost" size="icon-sm" className="lg:hidden" onClick={toggleMobile}>
          <Menu className="size-4" />
          <span className="sr-only">Open navigation</span>
        </Button>

        <Button
          variant="ghost"
          size="icon-sm"
          className="hidden lg:inline-flex"
          onClick={toggleCollapse}
        >
          <PanelLeftClose className="size-4" />
          <span className="sr-only">Collapse navigation</span>
        </Button>

        <div className="min-w-0 flex-1">
          <div className="hidden md:block">
            <Breadcrumbs />
          </div>
          <h1 className="truncate font-heading text-base font-semibold md:hidden">
            {pageLabel}
          </h1>
        </div>

        <div className="hidden min-w-[16rem] max-w-sm flex-1 items-center rounded-lg border bg-card px-2 lg:flex">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <Input
            className="h-9 border-0 px-2 shadow-none focus-visible:ring-0"
            placeholder="Search districts, farmers, centers"
          />
        </div>

        <div className="flex items-center gap-1">
          <label className="hidden items-center gap-2 rounded-lg border bg-card px-2 py-1.5 text-xs text-muted-foreground xl:flex">
            <span>Role</span>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value as typeof role)}
              className="h-7 bg-transparent text-xs font-medium text-foreground outline-none"
            >
              {roleDefinitions.map((definition) => (
                <option key={definition.id} value={definition.id}>
                  {definition.label}
                </option>
              ))}
            </select>
          </label>

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Sun className={cn("size-4", resolvedTheme === "dark" && "hidden")} />
            <Moon className={cn("size-4", resolvedTheme !== "dark" && "hidden")} />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Button variant="ghost" size="icon-sm" className="relative">
            <Bell className="size-4" />
            <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-kisaana-gold" />
            <span className="sr-only">View alerts</span>
          </Button>

          <div className="ml-2 hidden items-center gap-2 rounded-lg border bg-card px-2 py-1.5 md:flex">
            <Avatar size="sm" className="bg-primary text-primary-foreground">
              <AvatarFallback>{getInitials(officerName)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold leading-4">{officerName}</p>
              <p className="flex items-center gap-1 text-[0.68rem] text-muted-foreground">
                <ShieldCheck className="size-3" />
                {roleDefinition.label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
