import type { Metadata } from "next";
import AdminPortal from "@/components/admin/AdminPortal";

export const metadata: Metadata = {
  title: "Admin Portal | TARIF HASAN SAMIN",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SecretAdminPage() {
  return <AdminPortal />;
}
