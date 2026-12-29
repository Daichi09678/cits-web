"use client";
import accentStyles from "@/components/pages/public/PublicAccent.module.css";
import Button from "@/components/ui/Button";
import FieldLabel from "@/components/ui/FieldLabel";
import FormFeedback from "@/components/ui/FormFeedback";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import ConsultationSelection from "@/components/ui/ConsultationSelection";
import ConsultationRequirementsFields, {
  type RequirementsFormValue,
} from "@/components/ui/ConsultationRequirementsFields";
import { consultationPurpose, consultationSource, CONSULTATION_SOURCES } from "@/lib/consultation";
import { resolveServiceCatalog } from "@/lib/serviceCatalog";
import type { ConsultationPurpose, ConsultationSource } from "@/types/schema";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Building2,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  User,
  Copy,
  CheckCheck,
} from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import GradientText from "@/components/ui/GradientText";
import GridPattern from "@/components/ui/GridPattern";
import FloatingShapes from "@/components/animations/FloatingShapes";
import SpotlightCard from "@/components/ui/SpotlightCard";
import CustomSelect from "@/components/pages/public/PublicSelect";
import formStyles from "@/components/pages/contact/ContactForm.module.css";
import Input, { Textarea } from "@/components/ui/Input";
import { useCitsStore } from "@/stores/citsStore";
import { contactPresentation } from "@/lib/contactPresentation";
import FaqChat from "@/components/pages/contact/FaqChat";

const serviceOptions = [
  "Pengembangan Perangkat Lunak (Software House)",
  "Konsultan Teknologi Informasi & SPBE",
  "Pengadaan Perangkat TI & Infrastruktur (IT Supplier)",
  "Solusi Produk Siap Pakai (Tracking, Aset, SIG, dsb.)",
  "Dukungan Pemeliharaan & Supervisi Sistem",
  "Kemitraan Strategis / Kebutuhan Lainnya",
];

const faqs = [
  {
    question: "Bagaimana tahapan awal konsultasi proyek dengan CITS?",
    answer:
      "Setelah Anda mengirimkan formulir kebutuhan atau menghubungi kami, tim analis CITS akan menjadwalkan sesi diskusi awal (daring atau luring) dalam 1x24 jam kerja untuk memetakan ruang lingkup, estimasi waktu, dan arsitektur solusi.",
  },
  {
    question: "Apakah CITS terdaftar resmi dalam pengadaan pemerintah?",
    answer:
      "Ya. CITS Indonesia adalah badan usaha legal yang telah berpengalaman sejak 2006, terdaftar di sistem LPSE, SIKaP LKPP, memiliki Nomor Induk Berusaha (NIB) resmi, serta NPWP dan SIUP aktif.",
  },
  {
    question: "Apakah sistem yang dibangun selaras dengan regulasi SPBE?",
    answer:
      "Tentu. Seluruh arsitektur perangkat lunak dan integrasi data yang kami kembangkan mematuhi kerangka kerja Sistem Pemerintahan Berbasis Elektronik (SPBE), Satu Data Indonesia, dan standar keamanan data nasional.",
  },
  {
    question: "Apakah data dan dokumen kebutuhan instansi dijamin kerahasiaannya?",
    answer:
      "Kami menerapkan standar kerahasiaan ketat. CITS siap menandatangani Non-Disclosure Agreement (NDA) resmi sebelum dokumen teknis, Kerangka Acuan Kerja (KAK), atau data institusi Anda dibagikan.",
  },
];

const emptyRequirements = (purpose: ConsultationPurpose = "discussion"): RequirementsFormValue => ({
  purpose,
  expectedOutcome: "",
  currentSystem: "",
  timeline: "",
  usageEstimate: "",
});

const contactContentResources = ["contactInfo", "services", "products", "portfolio"] as const;

function ContactPageContent({
  initialService,
  initialProduct,
  initialPurpose,
  initialFeatures,
  initialSource,
  initialReference,
}: {
  initialService: string;
  initialProduct: string;
  initialPurpose: ConsultationPurpose;
  initialFeatures: string[];
  initialSource: ConsultationSource;
  initialReference: string;
}) {
  const { contactInfo, actions, services, activeProducts, activeCaseStudies } = useCitsStore(contactContentResources);
  const { mapUrl, mapEmbedUrl, whatsappUrl, phoneUrl } = contactPresentation(contactInfo);
  const [referenceId, setReferenceId] = useState(initialReference);
  const selectedPortfolio = activeCaseStudies.find((item) => item.id === referenceId);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedProductId, setSelectedProductId] = useState(initialProduct);
  const selectedProduct = activeProducts.find((product) => product.id === selectedProductId);
  const selectedServiceDetails = resolveServiceCatalog(services).find((service) => service.title === selectedService);
  const [requirements, setRequirements] = useState(() => emptyRequirements(initialPurpose));
  const [requestedFeatures, setRequestedFeatures] = useState(initialFeatures);
  const availableFeatures = new Set([
    ...(selectedProduct?.features || []),
    ...(selectedServiceDetails?.features || []),
  ]);
  const selectedFeatures = requestedFeatures.filter((feature) => availableFeatures.has(feature));
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const effectiveServiceOptions = [
    ...new Set([
      ...services.filter((service) => service.isActive !== false).map((service) => service.title),
      ...(contactInfo.customServices ?? serviceOptions),
      ...(selectedService ? [selectedService] : []),
    ]),
  ];

  const effectiveFaqs = contactInfo.faqs?.filter((f) => f.isActive !== false) ?? faqs;

  const announcement = contactInfo.announcement;

  // Form input states
  const [formName, setFormName] = useState("");
  const [formCompany, setFormCompany] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [hasConsented, setHasConsented] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const formHeading = useRef<HTMLHeadingElement>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // The form is inside Suspense, so the initial hash may resolve before the heading exists.
    if (window.location.hash === "#consultation-form") {
      formHeading.current?.scrollIntoView({ behavior: "instant" });
      formHeading.current?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    if (submitted) successHeading.current?.focus();
  }, [submitted]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <main id="main-content" className="min-h-screen">
      {/* Dynamic Announcement Banner if enabled */}
      {announcement?.isActive && announcement.text && (
        <aside
          aria-label="Pengumuman Resmi"
          className={`py-2.5 px-4 text-xs font-semibold shadow-xs ${accentStyles.fill}`}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-center sm:text-left">
            <div className="flex items-center gap-2 mx-auto sm:mx-0">
              <span className="w-2 h-2 rounded-full bg-white animate-ping shrink-0" />
              <span>{announcement.text}</span>
            </div>
            {announcement.linkText && announcement.linkUrl && (
              <a
                href={announcement.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto inline-flex items-center gap-1 text-[11px] font-bold underline hover:decoration-2 sm:mx-0"
              >
                <span>{announcement.linkText}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </aside>
      )}

      {/* 1. HERO SECTION (Clean, WCAG compliant, No breadcrumbs, No black border line) */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-dark dark:to-slate-950 py-14 md:py-22 overflow-hidden transition-colors"
      >
        <FloatingShapes />
        <GridPattern className="opacity-100" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1
              id="contact-hero-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark dark:text-white tracking-tight leading-[1.2]"
            >
              Konsultasikan Kebutuhan TI dengan <GradientText>Tim Ahli CITS</GradientText>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-5 text-gray-700 dark:text-white/85 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Kami siap mendampingi kementerian, lembaga tinggi negara, BUMN, dan korporasi dalam merumuskan arsitektur
              sistem digital yang andal, aman, dan berdaya guna jangka panjang.
            </p>
          </ScrollReveal>

          {/* Quick Credential Highlights */}
          <ScrollReveal delay={0.2}>
            <div className="mt-8 flex flex-wrap justify-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-gray-800 dark:text-white font-semibold border border-gray-200 dark:border-white/15">
                <Clock className={`w-4 h-4 ${accentStyles.accent}`} />
                Respon Cepat 1x24 Jam Kerja
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-gray-800 dark:text-white font-semibold border border-gray-200 dark:border-white/15">
                <Building2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                Terdaftar Resmi LPSE & SIKaP LKPP
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-gray-800 dark:text-white font-semibold border border-gray-200 dark:border-white/15">
                <ShieldCheck className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                Jaminan Kerahasiaan Data (NDA)
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. CONTACT DETAILS & FORM BENTO (Perfect Symmetry & Visual Polish) */}
      <section
        aria-labelledby="contact-form-heading"
        className="scroll-mt-20 py-16 md:py-24 bg-white dark:bg-[#1A1A2E] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="contact-form-heading" className="sr-only">
            Formulir Kontak dan Lokasi Kantor CITS Indonesia
          </h2>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Office Info & Direct Channels (Span 5) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <ScrollReveal>
                <SpotlightCard disableSpotlight>
                  <div className="p-5 sm:p-7 md:p-8">
                    <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-gray-200 dark:border-white/10">
                      <div>
                        <h3 className="text-xl md:text-2xl font-extrabold text-dark dark:text-white">
                          Hubungi Kantor CITS
                        </h3>
                        <p className="mt-1 text-xs md:text-sm text-gray-700 dark:text-white/85">
                          Kunjungi kantor operasional kami atau hubungi saluran resmi berikut untuk penjadwalan audiensi
                          dan konsultasi teknis.
                        </p>
                      </div>
                      <div
                        className={`hidden sm:flex w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-950/60 border border-orange-200/80 dark:border-orange-800/60 items-center justify-center shrink-0 ${accentStyles.accent}`}
                      >
                        <Building2 className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      {/* Address Card */}
                      <div className="p-4 rounded-xl bg-slate-50/90 dark:bg-[#121226] border border-gray-200/90 dark:border-white/10 flex items-start gap-3.5 hover:border-orange-500/40 transition-all">
                        <div
                          className={`w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-950/60 border border-orange-200/80 dark:border-orange-800/60 flex items-center justify-center shrink-0 mt-0.5 ${accentStyles.accent}`}
                        >
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-dark dark:text-white text-sm">Alamat Kantor Operasional</h4>
                          <p className="mt-1 text-xs md:text-sm text-gray-700 dark:text-white/85 leading-relaxed whitespace-pre-line">
                            {contactInfo?.address ||
                              "Gedung Wisma Mampang, Lantai 5\nJl. Mampang Prapatan No. 1\nJakarta Selatan 12790, DKI Jakarta"}
                          </p>
                        </div>
                      </div>

                      {/* Phone Card with Click-to-Call & Copy button */}
                      <div className="p-4 rounded-xl bg-slate-50/90 dark:bg-[#121226] border border-gray-200/90 dark:border-white/10 flex items-start gap-3.5 hover:border-orange-500/40 transition-all">
                        <div
                          className={`w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-950/60 border border-orange-200/80 dark:border-orange-800/60 flex items-center justify-center shrink-0 mt-0.5 ${accentStyles.accent}`}
                        >
                          <Phone className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-bold text-dark dark:text-white text-sm">Telepon Kantor</h4>
                            <Button
                              variant="unstyled"
                              size="none"
                              type="button"
                              onClick={() => handleCopy(contactInfo?.phone || "(021) 39719677", "phone")}
                              className={`inline-flex items-center gap-1 rounded bg-orange-100/70 px-2 py-0.5 text-[11px] font-semibold transition-colors hover:bg-orange-100 dark:bg-orange-950/50 dark:hover:bg-orange-950/80 ${accentStyles.text}`}
                              title="Salin nomor telepon"
                            >
                              {copiedKey === "phone" ? (
                                <>
                                  <CheckCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Salin</span>
                                </>
                              )}
                            </Button>
                          </div>
                          <a
                            href={phoneUrl || undefined}
                            className={`mt-1 inline-block text-xs md:text-sm font-bold hover:underline ${accentStyles.text}`}
                          >
                            {contactInfo.phone}
                          </a>
                          <span className="block mt-0.5 text-[11px] text-gray-700 dark:text-white/70">
                            {contactInfo.workingHours}
                          </span>
                        </div>
                      </div>

                      {/* Email Card with Click-to-Mail & Copy button */}
                      <div className="p-4 rounded-xl bg-slate-50/90 dark:bg-[#121226] border border-gray-200/90 dark:border-white/10 flex items-start gap-3.5 hover:border-orange-500/40 transition-all">
                        <div
                          className={`w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-950/60 border border-orange-200/80 dark:border-orange-800/60 flex items-center justify-center shrink-0 mt-0.5 ${accentStyles.accent}`}
                        >
                          <Mail className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-bold text-dark dark:text-white text-sm">Email Korespondensi Resmi</h4>
                            <Button
                              variant="unstyled"
                              size="none"
                              type="button"
                              onClick={() => handleCopy(contactInfo?.email || "info@citsindonesia.co.id", "email")}
                              className={`inline-flex items-center gap-1 rounded bg-orange-100/70 px-2 py-0.5 text-[11px] font-semibold transition-colors hover:bg-orange-100 dark:bg-orange-950/50 dark:hover:bg-orange-950/80 ${accentStyles.text}`}
                              title="Salin alamat email"
                            >
                              {copiedKey === "email" ? (
                                <>
                                  <CheckCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Salin</span>
                                </>
                              )}
                            </Button>
                          </div>
                          <a
                            href={`mailto:${contactInfo?.email || "info@citsindonesia.co.id"}`}
                            className={`mt-1 inline-block text-xs md:text-sm font-bold hover:underline break-all ${accentStyles.text}`}
                          >
                            {contactInfo?.email || "info@citsindonesia.co.id"}
                          </a>
                          <span className="block mt-0.5 text-[11px] text-gray-700 dark:text-white/70">
                            Untuk penawaran, KAK, dan surat dinas
                          </span>
                        </div>
                      </div>

                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group p-4 rounded-xl bg-slate-50/90 dark:bg-[#121226] border border-gray-200/90 dark:border-white/10 flex items-start gap-3.5 hover:border-orange-500/40 transition-all"
                        >
                          <div
                            className={`w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-950/60 border border-orange-200/80 dark:border-orange-800/60 flex items-center justify-center shrink-0 mt-0.5 ${accentStyles.accent}`}
                          >
                            <MessageSquare className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-dark dark:text-white text-sm">WhatsApp</span>
                              <span
                                className={`inline-flex items-center gap-1 rounded bg-orange-100/70 px-2 py-0.5 text-[11px] font-semibold dark:bg-orange-950/50 ${accentStyles.text}`}
                              >
                                <span>Buka Chat</span>
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </span>
                            </div>
                            <span
                              className={`mt-1 inline-block text-xs md:text-sm font-bold break-words group-hover:underline ${accentStyles.text}`}
                            >
                              {contactInfo.emergencyPhone}
                            </span>
                            <span className="block mt-0.5 text-[11px] text-gray-700 dark:text-white/70">
                              Respon cepat untuk koordinasi & jadwal diskusi
                            </span>
                          </div>
                        </a>
                      )}

                      {/* Interactive Google Maps Card */}
                      <div className="rounded-xl overflow-hidden border border-gray-200/90 dark:border-white/10 bg-slate-100 dark:bg-slate-900">
                        <div className="p-3 bg-slate-50/90 dark:bg-[#121226] border-b border-gray-200/90 dark:border-white/10 flex items-center justify-between text-xs">
                          <span className="font-semibold text-dark dark:text-white flex items-center gap-1.5">
                            <MapPin className={`w-3.5 h-3.5 ${accentStyles.accent}`} />
                            Peta Lokasi Kantor
                          </span>
                          <a
                            href={mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold hover:underline ${accentStyles.text}`}
                          >
                            Buka di Google Maps
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div className="h-48 w-full">
                          <iframe
                            src={mapEmbedUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lokasi Kantor CITS Indonesia"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </div>

            {/* Right Column: Inquire Form (Span 7) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <ScrollReveal direction="right" className="h-full">
                <SpotlightCard className="h-full" disableSpotlight>
                  <div className={`${formStyles.form} p-5 sm:p-7 md:p-8 flex flex-col justify-between h-full`}>
                    <div>
                      <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-gray-200 dark:border-white/10">
                        <div>
                          <h3
                            id="consultation-form"
                            ref={formHeading}
                            tabIndex={-1}
                            className="scroll-mt-24 text-xl md:text-2xl font-extrabold text-dark dark:text-white"
                          >
                            Formulir Diskusi Kebutuhan Proyek
                          </h3>
                          <p className="mt-1 text-xs md:text-sm text-gray-700 dark:text-white/85">
                            Sampaikan detail kebutuhan instansi Anda. Kami siap merespons segera.
                          </p>
                        </div>
                        <div
                          className={`hidden sm:flex w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-950/60 border border-orange-200/80 dark:border-orange-800/60 items-center justify-center shrink-0 ${accentStyles.accent}`}
                        >
                          <MessageSquare className="w-5 h-5" />
                        </div>
                      </div>

                      {submitted ? (
                        <FormFeedback
                          tone="success"
                          className="flex flex-col items-center gap-3 text-center sm:px-6 sm:py-8"
                        >
                          <div className="flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                            <CheckCircle2 aria-hidden="true" className="size-7" />
                          </div>
                          <div className="max-w-md space-y-2">
                            <h4
                              ref={successHeading}
                              tabIndex={-1}
                              className="scroll-mt-24 text-xl font-extrabold text-emerald-900 dark:text-emerald-200"
                            >
                              Pesan Berhasil Terkirim!
                            </h4>
                            <p className="text-pretty">
                              Terima kasih telah menghubungi CITS Indonesia. Tim konsultan kami akan meninjau pesan Anda
                              dan segera menghubungi Anda kembali dalam 1x24 jam kerja.
                            </p>
                          </div>
                          <Button
                            variant="secondary"
                            onClick={() => {
                              setSubmitted(false);
                              formHeading.current?.focus();
                            }}
                            className="mt-1"
                          >
                            Kirim Formulir Lain
                          </Button>
                        </FormFeedback>
                      ) : (
                        <form
                          onSubmit={async (e) => {
                            e.preventDefault();
                            if (!hasConsented || isSubmitting) return;
                            if (selectedProductId && !selectedProduct) {
                              setSubmitError(
                                "Produk yang dipilih tidak tersedia. Pilih produk lain atau kosongkan pilihan produk."
                              );
                              return;
                            }
                            if (referenceId && !selectedPortfolio) {
                              setSubmitError(
                                "Referensi portofolio sudah tidak tersedia. Hapus referensi atau pilih proyek lain."
                              );
                              return;
                            }
                            setSubmitError("");
                            setIsSubmitting(true);
                            try {
                              await actions.addMessage({
                                name: formName,
                                company: formCompany,
                                email: formEmail,
                                phone: formPhone,
                                serviceRequested:
                                  selectedService || (selectedProduct ? "Konsultasi Produk" : "Umum / Konsultasi TI"),
                                productId: selectedProduct?.id,
                                consultation: {
                                  ...requirements,
                                  requestedFeatures: selectedFeatures,
                                  source: initialSource,
                                  referenceId: referenceId || undefined,
                                },
                                message: formMessage,
                                consent: true,
                              });
                              setSubmitted(true);
                              setFormName("");
                              setFormCompany("");
                              setFormEmail("");
                              setFormPhone("");
                              setFormMessage("");
                              setHasConsented(false);
                              setSelectedService("");
                              setSelectedProductId("");
                              setRequirements(emptyRequirements());
                              setRequestedFeatures([]);
                              setReferenceId("");
                            } catch (err) {
                              setSubmitError(
                                err instanceof Error && err.message
                                  ? err.message
                                  : "Gagal mengirim pesan ke server. Mohon periksa koneksi internet Anda atau hubungi kami langsung via WhatsApp."
                              );
                            } finally {
                              setIsSubmitting(false);
                            }
                          }}
                          className="space-y-4 sm:space-y-5"
                        >
                          {submitError && <FormFeedback tone="error">{submitError}</FormFeedback>}
                          {/* Nama & Instansi */}
                          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                            <div>
                              <FieldLabel htmlFor="contact-nama" fieldSize="md" required>
                                Nama Lengkap
                              </FieldLabel>
                              <div className="relative">
                                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-white/40 pointer-events-none">
                                  <User className="w-4 h-4" />
                                </div>
                                <Input
                                  id="contact-nama"
                                  name="nama"
                                  type="text"
                                  required
                                  value={formName}
                                  onChange={(e) => setFormName(e.target.value)}
                                  withIcon
                                  fieldSize="md"
                                  placeholder="cth. Ir. Budi Santoso"
                                />
                              </div>
                            </div>

                            <div>
                              <FieldLabel htmlFor="contact-instansi" fieldSize="md" required>
                                Instansi / Perusahaan
                              </FieldLabel>
                              <div className="relative">
                                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-white/40 pointer-events-none">
                                  <Building2 className="w-4 h-4" />
                                </div>
                                <Input
                                  id="contact-instansi"
                                  name="instansi"
                                  type="text"
                                  required
                                  value={formCompany}
                                  onChange={(e) => setFormCompany(e.target.value)}
                                  withIcon
                                  fieldSize="md"
                                  placeholder="cth. Kementerian / BUMN / PT"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Email & Telepon */}
                          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                            <div>
                              <FieldLabel htmlFor="contact-email" fieldSize="md" required>
                                Alamat Email
                              </FieldLabel>
                              <div className="relative">
                                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-white/40 pointer-events-none">
                                  <Mail className="w-4 h-4" />
                                </div>
                                <Input
                                  id="contact-email"
                                  name="email"
                                  type="email"
                                  autoComplete="email"
                                  required
                                  value={formEmail}
                                  onChange={(e) => setFormEmail(e.target.value)}
                                  withIcon
                                  fieldSize="md"
                                  placeholder="nama@perusahaan.com"
                                />
                              </div>
                            </div>

                            <div>
                              <FieldLabel htmlFor="contact-telepon" fieldSize="md" required>
                                Nomor Telepon / WhatsApp
                              </FieldLabel>
                              <div className="relative">
                                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-white/40 pointer-events-none">
                                  <Phone className="w-4 h-4" />
                                </div>
                                <Input
                                  id="contact-telepon"
                                  name="telepon"
                                  type="tel"
                                  required
                                  value={formPhone}
                                  onChange={(e) => setFormPhone(e.target.value)}
                                  withIcon
                                  fieldSize="md"
                                  placeholder="0812-xxxx-xxxx"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Pilar Layanan & Produk */}
                          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                            <div>
                              <FieldLabel id="service-select-label" fieldSize="md">
                                Pilar Layanan yang Dibutuhkan
                              </FieldLabel>
                              <CustomSelect
                                labelledBy="service-select-label"
                                placeholder="Pilih layanan (opsional)"
                                options={effectiveServiceOptions}
                                value={selectedService}
                                onChange={(val) => setSelectedService(val)}
                              />
                            </div>

                            <div>
                              <FieldLabel id="product-select-label" fieldSize="md">
                                Produk yang Ingin Dikonsultasikan
                              </FieldLabel>
                              <CustomSelect
                                labelledBy="product-select-label"
                                placeholder="Pilih produk (opsional)"
                                options={[
                                  ...(selectedProductId && !selectedProduct
                                    ? [{ value: selectedProductId, label: "Produk tidak tersedia (pilih ulang)" }]
                                    : []),
                                  ...activeProducts.map((product) => ({ value: product.id, label: product.name })),
                                ]}
                                value={selectedProductId}
                                onChange={setSelectedProductId}
                              />
                            </div>
                          </div>
                          <p className="-mt-2 text-xs text-gray-600 dark:text-white/70">
                            Anda dapat memilih layanan, produk, atau keduanya sesuai kebutuhan.
                          </p>

                          <ConsultationSelection
                            service={selectedServiceDetails}
                            product={selectedProduct}
                            selectedFeatures={selectedFeatures}
                            onFeaturesChange={setRequestedFeatures}
                          />
                          {initialSource !== "contact" && (
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                              Konsultasi dari halaman {CONSULTATION_SOURCES[initialSource]}.
                            </p>
                          )}
                          {referenceId && (
                            <section
                              data-testid="consultation-reference"
                              className="rounded-xl border border-orange-200 dark:border-orange-800/60 bg-orange-50/60 dark:bg-orange-950/20 p-4 space-y-2 [overflow-wrap:anywhere]"
                            >
                              <p className={`text-xs font-semibold ${accentStyles.text}`}>
                                Referensi Proyek untuk Kebutuhan Serupa
                              </p>
                              {selectedPortfolio ? (
                                <>
                                  <h4 className="font-bold text-slate-900 dark:text-white">
                                    {selectedPortfolio.title}
                                  </h4>
                                  <p className="text-sm text-slate-600 dark:text-slate-300">
                                    {selectedPortfolio.client} · {selectedPortfolio.servicePillar}
                                  </p>
                                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                                    {selectedPortfolio.tagline}
                                  </p>
                                </>
                              ) : (
                                <p className="text-sm text-slate-700 dark:text-slate-200">
                                  Referensi tidak tersedia. Anda tetap dapat berkonsultasi setelah menghapus referensi
                                  ini.
                                </p>
                              )}
                              <Button
                                variant="unstyled"
                                size="none"
                                type="button"
                                onClick={() => setReferenceId("")}
                                className={`text-xs font-semibold underline ${accentStyles.text}`}
                              >
                                Hapus Referensi Proyek
                              </Button>
                            </section>
                          )}
                          <ConsultationRequirementsFields value={requirements} onChange={setRequirements} />

                          {/* Uraian Pesan */}
                          <div>
                            <FieldLabel htmlFor="contact-pesan" fieldSize="md" required>
                              Detail Masalah & Kebutuhan Anda
                            </FieldLabel>
                            <Textarea
                              id="contact-pesan"
                              name="pesan"
                              required
                              rows={4}
                              value={formMessage}
                              onChange={(e) => setFormMessage(e.target.value)}
                              placeholder="Jelaskan kendala, alur kerja yang perlu dibantu, integrasi yang dibutuhkan, dan pertanyaan yang ingin dibahas dengan tim CITS..."
                              fieldSize="md"
                              className="w-full"
                            />
                          </div>

                          {/* Consent Checkbox */}
                          <div className="flex items-start gap-2.5 pt-1">
                            <input
                              id="contact-consent"
                              type="checkbox"
                              required
                              checked={hasConsented}
                              onChange={(event) => setHasConsented(event.target.checked)}
                              aria-describedby="contact-data-use"
                              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-gray-300 accent-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
                            />
                            <div className="space-y-1 text-sm leading-normal text-gray-700 dark:text-white/80">
                              <label htmlFor="contact-consent" className="cursor-pointer font-medium">
                                Saya setuju data ini digunakan untuk menindaklanjuti konsultasi saya.{" "}
                                <span aria-hidden="true" className="text-rose-700 dark:text-rose-300">
                                  *
                                </span>
                              </label>
                              <p id="contact-data-use">
                                Nama, kontak, dan isi pesan disimpan di kotak masuk CITS sesuai pengaturan retensi
                                pesan. Jangan sertakan kata sandi atau dokumen rahasia di formulir ini.
                              </p>
                            </div>
                          </div>

                          {/* Submit Button */}
                          <div className="pt-2">
                            <Button
                              type="submit"
                              disabled={!hasConsented}
                              variant="public-primary"
                              size="lg"
                              className="w-full"
                              busy={isSubmitting}
                              busyLabel="Mengirim..."
                            >
                              <Send aria-hidden="true" className="w-4 h-4" />
                              <span>Kirim Permintaan Konsultasi</span>
                            </Button>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ SECTION — asisten tanya jawab berbasis pertanyaan yang tersedia.
          Layout 5/7 kolom mengikuti section formulir di atasnya agar lebar kartu identik. */}
      <section
        aria-labelledby="faq-heading"
        className="mb-10 md:mb-16 py-16 md:py-24 bg-gray-50 dark:bg-[#151528] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <ScrollReveal>
                <div>
                  <h2 id="faq-heading" className="text-3xl md:text-4xl font-extrabold text-dark dark:text-white">
                    Informasi & <GradientText>Tanya Jawab</GradientText>
                  </h2>
                  <p className="mt-3 text-gray-700 dark:text-white/85 text-sm md:text-base leading-relaxed">
                    Jawaban atas pertanyaan yang sering diajukan seputar tata kelola kerja sama, proses pengadaan, dan
                    kepatuhan sistem bersama CITS Indonesia.
                  </p>
                  <p className="mt-4 text-xs text-gray-600 dark:text-white/70 leading-relaxed">
                    Pilih salah satu pertanyaan yang tersedia untuk melihat jawaban dari CITS.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal direction="right" className="h-full">
                <FaqChat faqs={effectiveFaqs} />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactPageWithSelection() {
  const searchParams = useSearchParams();
  return (
    <ContactPageContent
      key={searchParams.toString()}
      initialService={(searchParams.get("service") || "").trim().slice(0, 150)}
      initialProduct={(searchParams.get("product") || "").trim().slice(0, 200)}
      initialPurpose={consultationPurpose(searchParams.get("purpose"))}
      initialSource={consultationSource(searchParams.get("source"))}
      initialReference={(searchParams.get("reference") || "").trim().slice(0, 200)}
      initialFeatures={searchParams
        .getAll("feature")
        .slice(0, 20)
        .map((feature) => feature.trim().slice(0, 500))}
    />
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center" aria-busy="true">
          Memuat formulir konsultasi...
        </main>
      }
    >
      <ContactPageWithSelection />
    </Suspense>
  );
}
