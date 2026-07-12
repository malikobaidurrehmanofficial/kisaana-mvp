import type { ReactNode } from "react";
import { AccessProvider } from "@/store/access-context";
import { SidebarProvider } from "@/store/sidebar-context";
import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AccessProvider>
      <SidebarProvider>
        <div className="flex h-[100dvh] overflow-hidden">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex flex-1 flex-col overflow-hidden">
            {/* Top Navigation */}
            <Topbar />

            {/* Page Content */}
            <main className="flex-1 overflow-y-auto bg-background p-4 md:p-6 lg:p-8">
              <div className="mx-auto max-w-7xl animate-fade-in">
                {children}
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    </AccessProvider>
  );
}