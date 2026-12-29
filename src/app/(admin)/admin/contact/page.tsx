"use client";

import ContactEditor from "@/components/admin/contact/ContactEditor";
import useContactEditor from "@/components/admin/contact/useContactEditor";

export default function AdminContactPage() {
  const editor = useContactEditor();
  return <ContactEditor editor={editor} />;
}
