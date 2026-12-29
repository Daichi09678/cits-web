"use client";

import ClientManagementEditor from "@/components/admin/clients/ClientManagementEditor";
import useClientManagementEditor from "@/components/admin/clients/useClientManagementEditor";

export default function AdminClientsPage() {
  const editor = useClientManagementEditor();
  return <ClientManagementEditor editor={editor} />;
}
