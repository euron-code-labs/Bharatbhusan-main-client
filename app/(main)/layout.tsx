import { ReactNode } from "react";
import AppNav from "@/components/AppNav";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppNav />
      {children}
    </>
  );
}
