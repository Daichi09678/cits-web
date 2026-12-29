"use client";

import accentStyles from "@/components/pages/public/PublicAccent.module.css";
import Link from "next/link";
import { useId, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import ServicePhoto from "@/components/ui/ServicePhoto";
import { resolveServiceCatalog } from "@/lib/serviceCatalog";
import type { ServicePillar } from "@/types/schema";

interface HomeServicesShowcaseProps {
  services: ServicePillar[];
  title?: ReactNode;
  subtitle?: string;
  anchorId?: string;
  bottomCtaText?: string;
  bottomCtaLink?: string;
  limit?: number;
}

export default function HomeServicesShowcase({
  services,
  title,
  subtitle,
  anchorId = "temukan-layanan",
  bottomCtaText = "Lihat Semua Layanan",
  bottomCtaLink = "/services",
  limit = 3,
}: HomeServicesShowcaseProps) {
  const id = useId();
  const displayed = resolveServiceCatalog(services).slice(0, limit);

  if (displayed.length === 0) return null;

  return (
    <section
      id={anchorId}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 bg-white py-16 transition-colors lg:py-20 dark:bg-[#1A1A2E]"
      data-testid="home-services-showcase"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
          <h2
            id={`${id}-heading`}
            className="text-[28px] font-bold leading-tight tracking-tight text-slate-900 md:text-[32px] dark:text-white"
          >
            {title ?? "Layanan Unggulan Kami"}
          </h2>
          {subtitle && <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">{subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((service) => {
            const summary = service.description?.trim();
            const details = service.details?.trim();
            const hasDistinctDetails = Boolean(details && details !== summary);

            return (
              <article
                key={service.id}
                data-home-service={service.id}
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:border-orange-300 hover:shadow-md dark:border-white/10 dark:bg-[#16162c] dark:hover:border-orange-500/40"
              >
                <div className="aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
                  <ServicePhoto
                    image={service.image}
                    name={service.title}
                    className="h-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="break-words text-xl font-bold leading-snug text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  {hasDistinctDetails ? (
                    <>
                      {summary && (
                        <p className="mt-2 break-words text-sm font-medium leading-snug text-slate-800 dark:text-slate-100">
                          {summary}
                        </p>
                      )}
                      <p className="mt-2.5 break-words text-sm leading-relaxed whitespace-pre-line text-slate-600 dark:text-slate-300">
                        {details}
                      </p>
                    </>
                  ) : (
                    summary && (
                      <p className="mt-2.5 break-words text-sm leading-relaxed whitespace-pre-line text-slate-600 dark:text-slate-300">
                        {summary}
                      </p>
                    )
                  )}

                  <div className="mt-auto pt-5">
                    <div className="border-t border-slate-100 pt-4 dark:border-white/10">
                      <Link
                        href={`/services#${service.id}`}
                        className={`inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${accentStyles.text}`}
                      >
                        Pelajari Layanan
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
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
    </section>
  );
}
