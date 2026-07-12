"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronsLeft,
  Leaf,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { navigationGroups, type NavItem } from "@/constants/navigation";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/store/sidebar-context";

function isRouteActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function hasActiveChild(pathname: string, item: NavItem) {
  return item.children?.some((child) => isRouteActive(pathname, child.href)) ?? false;
}

function SidebarLink({
  item,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const Icon = item.icon;
  const active = isRouteActive(pathname, item.href) || hasActiveChild(pathname, item);
  const showChildren = !collapsed && active && item.children && item.children.length > 0;

  return (
    <div>
      <Link
        href={item.href}
        title={collapsed ? item.title : undefined}
        onClick={onNavigate}
        className={cn(
          "group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-sidebar-foreground/78 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring",
          collapsed && "justify-center px-0",
          active &&
            "bg-sidebar-primary text-sidebar-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-sidebar-primary hover:text-sidebar-primary-foreground"
        )}
      >
        <Icon className="size-4 shrink-0" />
        {!collapsed && (
          <>
            <span className="min-w-0 flex-1 truncate">{item.title}</span>
            {typeof item.badge === "number" && (
              <Badge className="h-5 bg-kisaana-gold text-sidebar-primary-foreground">
                {item.badge}
              </Badge>
            )}
            {item.children && item.children.length > 0 && (
              <ChevronDown
                className={cn(
                  "size-3.5 shrink-0 text-current/60 transition-transform",
                  active && "rotate-180"
                )}
              />
            )}
          </>
        )}
      </Link>

      {showChildren && (
        <div className="ml-5 mt-1 space-y-1 border-l border-sidebar-border pl-3">
          {item.children?.map((child) => {
            const childActive = isRouteActive(pathname, child.href);

            return (
              <Link
                key={child.href}
                href={child.href}
                onClick={onNavigate}
                className={cn(
                  "block rounded-md px-2 py-1.5 text-xs font-medium text-sidebar-foreground/62 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  childActive && "bg-sidebar-accent text-sidebar-accent-foreground"
                )}
              >
                {child.title}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SidebarInner({ mobile = false }: { mobile?: boolean }) {
  const { isCollapsed, toggleCollapse, closeMobile } = useSidebar();
  const collapsed = !mobile && isCollapsed;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4">
        <Link
          href="/dashboard"
          onClick={mobile ? closeMobile : undefined}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-3",
            collapsed && "justify-center"
          )}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <Leaf className="size-5" />
          </span>
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate font-heading text-base font-semibold leading-tight text-sidebar-foreground">
                Kisaana
              </span>
              <span className="block truncate text-xs text-sidebar-foreground/58">
                Punjab Agriculture Intelligence
              </span>
            </span>
          )}
        </Link>

        {mobile ? (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={closeMobile}
            className="text-sidebar-foreground"
          >
            <X className="size-4" />
            <span className="sr-only">Close navigation</span>
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={toggleCollapse}
            className="hidden text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground lg:inline-flex"
          >
            {collapsed ? (
              <PanelLeftOpen className="size-4" />
            ) : (
              <PanelLeftClose className="size-4" />
            )}
            <span className="sr-only">Toggle navigation width</span>
          </Button>
        )}
      </div>

      <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {navigationGroups.map((group) => (
          <section key={group.title} className="space-y-1.5">
            {!collapsed && (
              <h2 className="px-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-sidebar-foreground/42">
                {group.title}
              </h2>
            )}
            <div className="space-y-1">
              {group.items.map((item) => (
                <SidebarLink
                  key={item.href}
                  item={item}
                  collapsed={collapsed}
                  onNavigate={mobile ? closeMobile : undefined}
                />
              ))}
            </div>
          </section>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div
          className={cn(
            "rounded-lg bg-sidebar-accent p-3 text-sidebar-accent-foreground",
            collapsed && "flex justify-center p-2"
          )}
        >
          {collapsed ? (
            <ChevronsLeft className="size-4 text-sidebar-foreground/70" />
          ) : (
            <div className="space-y-1">
              <p className="text-xs font-semibold">Season watch</p>
              <p className="text-xs leading-5 text-sidebar-foreground/64">
                Wheat procurement and storage signals are synced for review.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const { isCollapsed, isMobileOpen, closeMobile } = useSidebar();

  return (
    <>
      <aside
        className={cn(
          "hidden h-[100dvh] shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-300 lg:flex",
          isCollapsed ? "w-[76px]" : "w-72"
        )}
      >
        <SidebarInner />
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            onClick={closeMobile}
          />
          <aside className="relative flex h-[100dvh] w-[min(22rem,calc(100vw-2rem))] border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl">
            <SidebarInner mobile />
          </aside>
        </div>
      )}
    </>
  );
}
