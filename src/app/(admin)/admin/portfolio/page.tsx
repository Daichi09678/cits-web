"use client";

import PortfolioWorkspace from "@/components/admin/portfolio/PortfolioWorkspace";
import usePortfolioEditor from "@/components/admin/portfolio/usePortfolioEditor";

export default function AdminPortfolioPage() {
  const editor = usePortfolioEditor();
  return <PortfolioWorkspace editor={editor} />;
}
