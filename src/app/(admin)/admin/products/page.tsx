"use client";

import ProductManagementEditor from "@/components/admin/products/ProductManagementEditor";
import useProductManagementEditor from "@/components/admin/products/useProductManagementEditor";

export default function AdminProductsPage() {
  const editor = useProductManagementEditor();
  return <ProductManagementEditor editor={editor} />;
}
