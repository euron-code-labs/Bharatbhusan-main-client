import { ReactNode } from "react";
import DashboardLayoutContent from "./components/DashboardLayoutContent";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardLayoutContent>{children}</DashboardLayoutContent>;
}
