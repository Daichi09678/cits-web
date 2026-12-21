"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import AdminTopbar from "@/components/pages/admin/AdminTopbar";
import AboutContentEditor from "@/components/admin/about/AboutContentEditor";

export default function AboutAdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <AdminTopbar
        title="Manajemen Tentang Kami"
        description="Kelola profil perusahaan, sertifikasi, legalitas, dan anggota tim."
      />
      <AboutContentEditor teamSelected={Boolean(pathname?.startsWith("/admin/about/team"))} teamPanel={children} />
    </div>
  );
}
