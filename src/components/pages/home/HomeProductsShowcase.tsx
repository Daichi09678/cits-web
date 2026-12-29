"use client";

import accentStyles from "@/components/pages/public/PublicAccent.module.css";
import Button from "@/components/ui/Button";
import ProductDetailsDialog from "@/components/ui/ProductDetailsDialog";
import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import ProductPhoto from "@/components/ui/ProductPhoto";
import type { ProductItem } from "@/types/schema";

interface HomeProductsShowcaseProps {
  products: ProductItem[];
  title?: ReactNode;
  subtitle?: string;
  anchorId?: string;
  bottomCtaText?: string;
  bottomCtaLink?: string;
  limit?: number;
}

export default function HomeProductsShowcase({
  products,
  title,
  subtitle,
  anchorId = "temukan-produk",
  bottomCtaText = "Lihat Semua Produk",
  bottomCtaLink = "/products",
  limit = 3,
}: HomeProductsShowcaseProps) {
  const id = useId();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const displayed = products.filter((product) => product.isActive !== false).slice(0, limit);
  const selectedProduct = displayed.find((product) => product.id === selectedId);

  if (displayed.length === 0) return null;

  return (
    <section
      id={anchorId}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 border-t border-slate-200/70 bg-slate-50/70 py-16 transition-colors lg:py-20 dark:border-white/10 dark:bg-[#151528]"
      data-testid="home-products-showcase"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
          <h2
            id={`${id}-heading`}
            className="text-[28px] font-bold leading-tight tracking-tight text-slate-900 md:text-[32px] dark:text-white"
          >
            {title ?? "Produk Unggulan CITS"}
          </h2>
          {subtitle && <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">{subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((product) => {
            const features = (product.features ?? [])
              .map((item) => item.trim())
              .filter(Boolean)
              .slice(0, 3);
            const tags = (product.tags ?? [])
              .map((tag) => tag.trim())
              .filter(Boolean)
              .slice(0, 3);

            return (
              <article
                key={product.id}
                data-product-id={product.id}
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:border-orange-300 hover:shadow-md dark:border-white/10 dark:bg-[#1A1A2E] dark:hover:border-orange-500/40"
              >
                <div className="aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
                  <ProductPhoto
                    image={product.image}
                    name={product.name}
                    className="h-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {product.category && (
                    <p className={`text-xs font-semibold tracking-wide uppercase ${accentStyles.text}`}>
                      {product.category}
                    </p>
                  )}
                  <h3 className="mt-2 break-words text-xl font-bold leading-snug text-slate-900 dark:text-white">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {product.description}
                  </p>

                  {features.length > 0 && (
                    <ul
                      className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-white/10"
                      aria-label={`Fitur utama ${product.name}`}
                    >
                      {features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-200"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${accentStyles.accent}`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Tag ${product.name}`}>
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto pt-5">
                    <div className="border-t border-slate-100 pt-4 dark:border-white/10">
                      <Button
                        variant="unstyled"
                        size="none"
                        type="button"
                        onClick={() => setSelectedId(product.id)}
                        aria-haspopup="dialog"
                        className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-sm font-semibold transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${accentStyles.text}`}
                      >
                        Lihat Detail
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {bottomCtaText && bottomCtaLink && (
          <div className="mt-8 text-center">
            <Link
              href={bottomCtaLink}
              className={`group inline-flex min-h-11 items-center justify-center gap-2 text-xs font-semibold text-slate-600 transition sm:text-sm dark:text-slate-300 ${accentStyles.hoverText}`}
            >
              {bottomCtaText}
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductDetailsDialog key={selectedProduct.id} product={selectedProduct} onClose={() => setSelectedId(null)} />
      )}
    </section>
  );
}
