"use client";

import LandingEditor from "@/components/admin/landing/LandingEditor";
import useLandingEditor from "@/components/admin/landing/useLandingEditor";

export default function AdminLandingPage() {
  const editor = useLandingEditor();
  return <LandingEditor editor={editor} />;
}
