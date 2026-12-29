"use client";

import ServiceManagementEditor from "@/components/admin/services/ServiceManagementEditor";
import useServiceManagementEditor from "@/components/admin/services/useServiceManagementEditor";

export default function AdminServicesPage() {
  const editor = useServiceManagementEditor();
  return <ServiceManagementEditor editor={editor} />;
}
