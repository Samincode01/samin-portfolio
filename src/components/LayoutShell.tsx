"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/footer/Footer";
import CursorFollower from "@/components/ui/CursorFollower";

const ADMIN_PATH = process.env.NEXT_PUBLIC_ADMIN_PATH || "/portal-samin-99";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminRoute = Boolean(pathname?.startsWith(ADMIN_PATH));

  useEffect(() => {
    if (isAdminRoute) {
      document.body.style.overflow = "";
    }
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <CursorFollower />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
