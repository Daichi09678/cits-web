"use client";
import { adminAccent } from "@/components/pages/admin/accentStyles";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  Building2,
  Mail,
  Cpu,
  Handshake,
  Settings,
  LogOut,
  ExternalLink,
  ChevronRight,
  Briefcase,
  PanelLeftClose,
  X,
  type LucideIcon,
} from "lucide-react";
import { useAdminAuth } from "@/lib/auth";
import { useCitsStore } from "@/stores/citsStore";
import { useAdminShell } from "@/components/pages/admin/AdminShell";
import { canAccessPage, type PageKey } from "@/lib/internalAccess";
import { cn } from "@/lib/cn";
import { BackOfficeBadge as Badge, type BadgeTone, type BadgeVariant } from "@/components/ui/Badge";
import { BackOfficeButton as Button } from "@/components/ui/Button";
import UserAvatar from "@/components/pages/admin/UserAvatar";
import AdminPageTransitionLoader from "./AdminPageTransitionLoader";

interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
  pageKey?: PageKey;
  badge?: string;
  badgeTone?: BadgeTone;
  badgeVariant?: BadgeVariant;
  badgePulse?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { session, logout } = useAdminAuth();
  const { products, messages, caseStudies } = useCitsStore();
  const { collapsed, toggleCollapsed, mobileOpen, closeMobile } = useAdminShell();

  const drawerWasOpen = useRef(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches
  );

  // Lacak breakpoint agar `inert` mengikuti kondisi yang benar-benar tersembunyi:
  // desktop → collapsed, mobile/tablet → drawer tertutup.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      setIsDesktop(query.matches);
      if (query.matches) closeMobile();
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [closeMobile]);

  const sidebarHidden = isDesktop ? collapsed : !mobileOpen;

  // Kunci scroll halaman selama drawer mobile terbuka.
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isDesktop || !mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isDesktop, mobileOpen]);

  // Kembalikan fokus ke tombol pembuka saat drawer ditutup.
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (mobileOpen && !isDesktop) {
      drawerWasOpen.current = true;
      closeButton.current?.focus();
      return;
    }
    if (!drawerWasOpen.current) return;
    drawerWasOpen.current = false;
    const trigger = Array.from(document.querySelectorAll<HTMLElement>('[aria-controls="admin-sidebar"]')).find(
      (element) => element.offsetParent !== null
    );
    trigger?.focus();
  }, [isDesktop, mobileOpen]);

  // Drawer mobile selalu tertutup saat berpindah halaman.
  useEffect(() => {
    closeMobile();
  }, [pathname, closeMobile]);

  // Tutup drawer dengan tombol Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobile();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, closeMobile]);

  const unreadMessagesCount = messages.filter((m) => m.status === "unread").length;
  const activeProductsCount = products.filter((p) => p.isActive).length;
  const activeCaseStudiesCount = caseStudies.filter((c) => c.isActive !== false).length;

  const roleLabel = (session?.user.role || "").toLowerCase().includes("super") ? "Superadmin" : "Admin Internal";

  const navGroups: NavGroup[] = [
    {
      title: "Menu Utama",
      items: [
        {
          title: "Dashboard",
          href: "/admin",
          icon: LayoutDashboard,
          exact: true,
        },
      ],
    },
    {
      title: "Produk & Layanan",
      items: [
        {
          title: "Produk Kami",
          href: "/admin/products",
          icon: Package,
          pageKey: "products",
          badge: `${activeProductsCount} Aktif`,
          badgeTone: "success",
        },
        {
          title: "Layanan CITS",
          href: "/admin/services",
          icon: Cpu,
          pageKey: "services",
        },
      ],
    },
    {
      title: "Informasi Perusahaan",
      items: [
        {
          title: "Tentang Kami",
          href: canAccessPage(session?.user, "about") ? "/admin/about" : "/admin/about/team",
          icon: Building2,
          pageKey: canAccessPage(session?.user, "about") ? "about" : "team",
        },
        {
          title: "Portofolio Kami",
          href: "/admin/portfolio",
          icon: Briefcase,
          pageKey: "portfolio",
          badge: `${activeCaseStudiesCount} Kasus`,
          badgeTone: "info",
        },
        {
          title: "Mitra Klien",
          href: "/admin/clients",
          icon: Handshake,
          pageKey: "clients",
        },
        {
          title: "Hubungi Kami",
          href: "/admin/contact",
          icon: Mail,
          pageKey: "contact",
          badge: unreadMessagesCount > 0 ? `${unreadMessagesCount} Baru` : undefined,
          badgeTone: "accent",
          badgeVariant: "solid",
          badgePulse: true,
        },
      ],
    },
    {
      title: "Sistem",
      items: [
        {
          title: "Pengaturan",
          href: "/admin/settings",
          icon: Settings,
        },
      ],
    },
  ];

  const visibleNavGroups = navGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => canAccessPage(session?.user, item.pageKey)),
    }))
    .filter((group) => group.items.length > 0);

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  return (
    <>
      {/* Overlay gelap saat drawer terbuka (hanya mobile/tablet) */}
      <div
        className={`fixed inset-0 z-30 bg-black/50 backdrop-blur-[1px] transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      <aside
        id="admin-sidebar"
        aria-label="Navigasi Back Office"
        role={!isDesktop && mobileOpen ? "dialog" : undefined}
        aria-modal={!isDesktop && mobileOpen ? true : undefined}
        aria-hidden={sidebarHidden || undefined}
        inert={sidebarHidden}
        className={`fixed top-0 left-0 z-40 flex h-auto max-h-dvh w-64 max-w-full flex-col justify-between overflow-y-auto overscroll-contain rounded-br-2xl bg-white dark:bg-[#151528] border-r border-b border-slate-200/90 dark:border-white/10 select-none transition-transform duration-300 ease-in-out motion-reduce:transition-none lg:h-dvh lg:rounded-none lg:border-b-0 ${
          mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        } ${collapsed ? "lg:-translate-x-full" : "lg:translate-x-0"}`}
      >
        {/* Top Header & Brand */}
        <div>
          <div className="relative p-4 border-b border-slate-100 dark:border-white/5">
            <div className="pr-9">
              <Link href="/admin" className="block">
                <div className="flex items-center flex-wrap gap-x-2 gap-y-1 mb-1.5">
                  <Image
                    src="/logo.webp"
                    alt="CITS Indonesia"
                    width={130}
                    height={38}
                    unoptimized
                    className="h-8 w-auto block dark:hidden"
                    priority
                  />
                  <Image
                    src="/logo-dark.webp"
                    alt="CITS Indonesia"
                    width={130}
                    height={38}
                    unoptimized
                    className="h-8 w-auto hidden dark:block"
                    priority
                  />
                </div>
              </Link>

              {/* Judul + tombol tutup drawer berdampingan */}
              <div className="flex items-center gap-1.5">
                <Link href="/admin" className="block text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                  Sistem Manajemen Konten
                </Link>

                {/* Tutup drawer di mobile */}
                <button
                  ref={closeButton}
                  type="button"
                  onClick={closeMobile}
                  title="Tutup menu"
                  aria-label="Tutup menu navigasi"
                  className="lg:hidden inline-flex size-8 shrink-0 items-center justify-center rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Collapse sidebar di desktop */}
            <button
              type="button"
              onClick={toggleCollapsed}
              title="Sembunyikan sidebar"
              aria-label="Sembunyikan sidebar"
              aria-controls="admin-sidebar"
              aria-expanded={!collapsed}
              className="hidden lg:inline-flex absolute right-3 top-12 p-1.5 rounded-lg text-slate-500 hover:text-orange-600 hover:bg-orange-50 dark:text-slate-300 dark:hover:text-orange-400 dark:hover:bg-orange-500/10 transition-colors"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Link to Front Office */}
          <div className="px-4 pt-4 pb-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-orange-50 dark:hover:bg-orange-500/10 border border-slate-200/80 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 transition-all font-medium group"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
                <span>Buka Front Office</span>
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 opacity-60 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Navigation Section */}
          <div className="px-3 py-2 space-y-4">
            {visibleNavGroups.map((group) => (
              <section key={group.title}>
                <h2 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-200 block mb-1">
                  {group.title}
                </h2>
                <nav aria-label={group.title} className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-10 items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold group ${
                          isActive
                            ? `${adminAccent} shadow-sm shadow-orange-600/25 font-bold`
                            : "text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                              isActive
                                ? "text-white"
                                : "text-slate-600 dark:text-slate-200 group-hover:text-orange-600 dark:group-hover:text-orange-400"
                            }`}
                          />
                          <span className="min-w-0 wrap-break-word">{item.title}</span>
                          <AdminPageTransitionLoader />
                        </div>

                        {item.badge ? (
                          <Badge
                            tone={item.badgeTone ?? "neutral"}
                            variant={isActive ? "inverse" : (item.badgeVariant ?? "soft")}
                            size="sm"
                            className={cn("shrink-0", item.badgePulse && "animate-pulse")}
                          >
                            {item.badge}
                          </Badge>
                        ) : null}
                      </Link>
                    );
                  })}
                </nav>
              </section>
            ))}
          </div>
        </div>

        {/* Bottom User Profile & Logout */}
        <div className="p-3 border-t border-slate-100 dark:border-white/5 space-y-2">
          {/* Identitas pengguna: satu-satunya pintu ke halaman profil admin. */}
          {session?.user ? (
            <Link
              href="/admin/profile"
              title="Buka profil saya"
              className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-3 py-2.5 transition-colors hover:border-orange-300 hover:bg-orange-50/70 dark:border-white/10 dark:bg-white/5 dark:hover:border-orange-500/40 dark:hover:bg-orange-500/10"
            >
              <UserAvatar
                src={session.user.avatar}
                name={session.user.name || "Administrator"}
                size={36}
                textClassName="text-[11px]"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                  {session.user.name || "Administrator"}
                </p>
                <p className="truncate text-[10px] font-semibold text-accent dark:text-orange-400">
                  {session.user.jobTitle || roleLabel}
                </p>
                <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">{session.user.email}</p>
              </div>
              <ChevronRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ) : null}

          <Button
            variant="danger-soft"
            size="md"
            onClick={handleLogout}
            title="Keluar dari Admin"
            aria-label="Logout"
            className="w-full"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Keluar dari Akun
          </Button>
        </div>
      </aside>
    </>
  );
}
