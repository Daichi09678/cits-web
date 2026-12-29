"use client";

import accentStyles from "@/components/pages/public/PublicAccent.module.css";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import ParticleNetwork from "@/components/animations/ParticleNetwork";
import FloatingShapes from "@/components/animations/FloatingShapes";
import GradientText from "@/components/ui/GradientText";
import HeroMockup from "@/components/ui/HeroMockup";
import GridPattern from "@/components/ui/GridPattern";
import ClientLogoList from "@/components/pages/home/ClientLogoList";
import { useCitsStore } from "@/stores/citsStore";
import { initialAboutData, initialLandingPageData, defaultSectionVisibility } from "@/data/initialData";
import HomeServicesShowcase from "@/components/pages/home/HomeServicesShowcase";
import HomeProductsShowcase from "@/components/pages/home/HomeProductsShowcase";
import AboutHomeHighlights from "@/components/ui/AboutHomeHighlights";
import ManagedTeamSection from "@/components/ui/ManagedTeamSection";
import { useCompanyContent } from "@/components/pages/public/CompanyBrand";
import { buttonStyles } from "@/components/ui/Button";

function homeCtaHref(href = "/contact") {
  if (href === "/contact" || href === "/contact/") return "/contact?source=home#consultation-form";
  if (href.startsWith("/contact?") && !href.includes("#")) return `${href}#consultation-form`;
  return href;
}

export default function Home() {
  const {
    landingData,
    clients: storeClients,
    contactInfo,
    services: storeServices,
    activeProducts,
    activeCaseStudies,
    aboutData,
  } = useCitsStore();
  const companyContent = useCompanyContent();
  const currentLanding = landingData || initialLandingPageData;
  const visibility = { ...defaultSectionVisibility, ...currentLanding.sectionVisibility };
  const hero = { ...initialLandingPageData.hero, ...currentLanding.hero };
  const heroHighlight = hero.typewriterWords.find((word) => word.trim());
  // Company statistics have one CMS source: Tentang Kami > Statistik Pencapaian.
  const activeHighlights = (aboutData ?? initialAboutData).stats.filter(
    (item) => item.label.trim() && item.value.trim()
  );
  const servicesIntro = { ...initialLandingPageData.servicesIntro, ...currentLanding.servicesIntro };
  const productsIntro = { ...initialLandingPageData.productsIntro, ...currentLanding.productsIntro };
  const clientsIntro = { ...initialLandingPageData.clientsIntro, ...currentLanding.clientsIntro };
  const cta = { ...initialLandingPageData.cta, ...currentLanding.cta };

  const clientLogos = storeClients
    .filter((client) => client.isActive !== false && client.showOnHome !== false)
    .map((client) => ({ name: client.name, logo: client.logo, showLabel: true }));
  const featuredProducts = activeProducts.filter((product) => product.showOnHome !== false);
  const featuredServices = storeServices.filter(
    (service) => service.isActive !== false && service.showOnHome !== false
  );

  return (
    <main id="main-content">
      {/* Top Official Announcement Banner */}
      {contactInfo?.announcement?.isActive && contactInfo.announcement.text && (
        <aside
          aria-label="Pengumuman Resmi"
          className={`py-2.5 px-4 text-xs font-semibold shadow-xs ${accentStyles.fill}`}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-center sm:text-left">
            <div className="flex items-center gap-2 mx-auto sm:mx-0">
              <span className="w-2 h-2 rounded-full bg-white animate-ping shrink-0" />
              <span>{contactInfo.announcement.text}</span>
            </div>
            {contactInfo.announcement.linkText && contactInfo.announcement.linkUrl && (
              <a
                href={contactInfo.announcement.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto inline-flex items-center gap-1 text-[11px] font-bold underline hover:decoration-2 sm:mx-0"
              >
                <span>{contactInfo.announcement.linkText}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </aside>
      )}

      {/* Hero Section */}
      {visibility.hero !== false && (
        <section className="relative overflow-hidden bg-white dark:bg-[#1A1A2E] min-h-[92vh] flex items-center transition-colors">
          <ParticleNetwork />
          <FloatingShapes />
          <GridPattern />
          <div className="relative w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 md:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Headline */}
              <div className={hero.showMockup !== false ? "min-w-0 lg:col-span-7" : "min-w-0 lg:col-span-12 max-w-3xl"}>
                <ScrollReveal delay={0.1}>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark dark:text-white tracking-tight leading-[1.15] [overflow-wrap:anywhere]">
                    {hero.headlinePrefix ?? "Ciptakan Solusi"}
                    {heroHighlight && (
                      <>
                        <br />
                        <GradientText>{heroHighlight}</GradientText>
                      </>
                    )}
                  </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <p className="mt-6 text-base sm:text-lg text-gray-600 dark:text-white/90 leading-relaxed max-w-xl">
                    {hero.subheadline}
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                  <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 sm:items-center">
                    <Link
                      href={homeCtaHref(hero.primaryCtaLink)}
                      className={buttonStyles("public-primary", "lg", "group px-7 shadow-md shadow-action/25")}
                    >
                      {hero.primaryCtaText ?? "Konsultasi Sekarang"}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 group-hover:translate-x-1 motion-safe:transition-transform motion-reduce:group-hover:translate-x-0"
                      />
                    </Link>

                    <Link
                      href={hero.secondaryCtaLink ?? "/products"}
                      className={`px-7 py-3.5 border-2 border-gray-200 dark:border-white/20 hover:border-orange-600 dark:hover:border-orange-400 text-gray-700 dark:text-white font-semibold rounded-xl transition-all bg-white/70 dark:bg-white/10 backdrop-blur-sm text-center text-sm shadow-sm ${accentStyles.hoverText}`}
                    >
                      {hero.secondaryCtaText ?? "Eksplorasi Produk"}
                    </Link>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.4}>
                  <div className="mt-10 pt-6 border-t border-gray-200/60 dark:border-white/10 flex flex-wrap items-center gap-6 text-xs text-gray-600 dark:text-white/80">
                    {hero.trustBadges &&
                      hero.trustBadges.map((badge, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{badge}</span>
                        </div>
                      ))}
                  </div>
                </ScrollReveal>
              </div>

              {/* Right Interactive Mockup */}
              {hero.showMockup !== false && (
                <div className="min-w-0 lg:col-span-5">
                  <ScrollReveal direction="right" delay={0.2}>
                    <HeroMockup
                      title={hero.mockupTitle}
                      status={hero.mockupStatus}
                      description={hero.mockupDescription}
                      projects={activeCaseStudies}
                    />
                  </ScrollReveal>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Stats Counter Section - Foto 1 & 3: #1A1A2E Navy in Dark Mode with White Text */}
      {visibility.highlights !== false && activeHighlights.length > 0 && (
        <section className="relative py-20 bg-slate-50 dark:bg-[#151528] border-y border-gray-100 dark:border-white/10 overflow-hidden transition-colors">
          <ParticleNetwork className="opacity-45" />
          <FloatingShapes />
          <GridPattern className="opacity-60" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {activeHighlights.map((item) => (
                <div key={item.label} className="p-3">
                  <p
                    className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight break-words ${accentStyles.accent}`}
                  >
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm font-semibold text-gray-700 dark:text-white">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured services showcase (up to 3 items with full descriptions) */}
      {visibility.services !== false && featuredServices.length > 0 && (
        <HomeServicesShowcase
          services={featuredServices}
          limit={3}
          bottomCtaText={servicesIntro.bottomCtaText}
          bottomCtaLink={servicesIntro.bottomCtaLink}
          title={servicesIntro.title}
          subtitle={servicesIntro.subtitle}
        />
      )}

      {/* Featured products showcase (up to 3 items with full descriptions) */}
      {visibility.products !== false && featuredProducts.length > 0 && (
        <HomeProductsShowcase
          anchorId="temukan-produk"
          products={featuredProducts}
          limit={3}
          title={(productsIntro.title ?? "Produk Unggulan CITS").split(/(CITS)/g).map((part, index) =>
            part === "CITS" ? (
              <span key={index} className={accentStyles.text}>
                CITS
              </span>
            ) : (
              part
            )
          )}
          subtitle={
            productsIntro.subtitle ??
            "Platform kesistemanan yang telah teruji melayani jutaan transaksi data di berbagai kementerian dan institusi nasional."
          }
          bottomCtaText={productsIntro.bottomCtaText ?? "Lihat Semua Produk"}
          bottomCtaLink={productsIntro.bottomCtaLink ?? "/products"}
        />
      )}
      <AboutHomeHighlights content={companyContent} aboutData={aboutData} />
      <ManagedTeamSection limit={4} />

      {/* Client logos */}
      {visibility.clients !== false && clientLogos.length > 0 && (
        <section
          aria-labelledby="client-logos-heading"
          className="py-16 bg-white dark:bg-[#1A1A2E] border-t border-gray-100 dark:border-white/10 relative overflow-hidden transition-colors"
        >
          <GridPattern className="opacity-40" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <h2
                id="client-logos-heading"
                className="text-center text-xs md:text-sm text-gray-700 dark:text-white/90 uppercase tracking-widest mb-8 font-semibold"
              >
                {clientsIntro?.title ?? "Dipercaya oleh Kementerian, BUMN, dan Lembaga Nasional"}
              </h2>
            </ScrollReveal>
            <ClientLogoList items={clientLogos} />
          </div>
        </section>
      )}

      {/* CTA Section - Foto 5: #151528 Dark Navy with White Text & Orange Buttons */}
      {visibility.cta !== false && (
        <section className="relative py-24 bg-slate-50 dark:bg-[#151528] border-t border-gray-200/70 dark:border-white/10 overflow-hidden transition-colors">
          <ParticleNetwork className="opacity-45" />
          <FloatingShapes />
          <GridPattern className="opacity-60" />
          <div className="relative max-w-4xl mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark dark:text-white tracking-tight leading-tight">
                {cta.title ?? "Siap Mengakselerasi Sistem Informasi Perusahaan Anda?"}
              </h2>
              <p className="mt-5 text-gray-700 dark:text-white/85 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                {cta.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href={homeCtaHref(cta.primaryLink)}
                  className={buttonStyles("public-primary", "lg", "group px-8 shadow-md shadow-action/25")}
                >
                  {cta.primaryText ?? "Mulai Konsultasi Gratis"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href={cta.secondaryLink ?? "/about"}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-white/10 hover:bg-gray-50 dark:hover:bg-white/15 text-gray-800 dark:text-white font-bold rounded-xl transition-all border border-gray-200 dark:border-white/20 text-sm shadow-sm"
                >
                  {cta.secondaryText ?? "Pelajari Profil Perusahaan"}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}
    </main>
  );
}
