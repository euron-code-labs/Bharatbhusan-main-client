"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import DashboardSidebar from "./DashboardSidebar";

export default function DashboardLayoutContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isGenerating = pathname?.includes("/upload/generating");
  const isFailed = pathname?.includes("/upload/failed");
  const isSummary = pathname?.includes("/dashboard/summary");
  const isHistory = pathname === "/dashboard/history";
  const isRunDetails = pathname?.includes("/dashboard/history/run/");
  const isSettings = pathname === "/dashboard/settings";

  if (isGenerating || isFailed || isSummary || isHistory || isRunDetails || isSettings) {
    return <div className="flex min-h-[calc(100vh-57px)] flex-col">{children}</div>;
  }

  return (
    <div className="flex min-h-[calc(100vh-57px)] flex-col lg:flex-row">
      <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      <div className="border-t border-gray-200 bg-[#F8FAFC] p-4 lg:border-t-0 lg:border-l lg:px-6 lg:py-8">
        <DashboardSidebar />
      </div>
    </div>
  );
}
