"use client";

import { usePathname } from "next/navigation";
import Nav from "@/components/Nav";
import DashboardNav from "@/components/DashboardNav";

export default function AppNav() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");

  return isDashboard ? <DashboardNav /> : <Nav />;
}
