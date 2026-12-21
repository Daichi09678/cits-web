"use client";

import { useEffect, useState } from "react";
import {
  ProductItem,
  ContactInfo,
  ContactMessage,
  DealStage,
  AboutData,
  ClientPartner,
  LandingPageData,
  ServicePillar,
  CaseStudyItem,
} from "@/types/schema";
import {
  initialProducts,
  initialContactInfo,
  initialAboutData,
  initialClients,
  initialLandingPageData,
  initialServicePillars,
  initialCaseStudies,
} from "@/data/initialData";
import { siteConfig } from "@/config/siteConfig";
import { assertPageAction } from "@/lib/actionAccessClient";
import { collectionPermissionActions } from "@/lib/internalAccess";
import { citsApi } from "@/lib/api";
import { playNewMessageSound } from "@/lib/audio";

// ─── Deleted Message ID Tracking ───────────────────────────────────────
function getDeletedMessageIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = sessionStorage.getItem("cits_deleted_message_ids");
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

function markMessageDeleted(id: string): void {
  if (typeof window === "undefined") return;
  try {
    const set = getDeletedMessageIds();
    set.add(id);
    sessionStorage.setItem("cits_deleted_message_ids", JSON.stringify(Array.from(set)));
  } catch (e) {
    console.error("Failed to mark message as deleted", e);
  }
}

function isMessageDeleted(id: string): boolean {
  return getDeletedMessageIds().has(id);
}

// ─── Notified Message ID Tracking (prevents duplicate toasts/sounds) ───
function getNotifiedMessageIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = sessionStorage.getItem("cits_notified_message_ids");
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

function markMessageNotified(id: string): void {
  if (typeof window === "undefined") return;
  try {
    const set = getNotifiedMessageIds();
    set.add(id);
    // Cap at 200 entries to prevent unbounded growth
    const arr = Array.from(set);
    if (arr.length > 200) arr.splice(0, arr.length - 200);
    sessionStorage.setItem("cits_notified_message_ids", JSON.stringify(arr));
  } catch {
    // silent
  }
}

const notifiedInMemory = new Set<string>();

function isMessageNotified(id: string): boolean {
  return notifiedInMemory.has(id) || getNotifiedMessageIds().has(id);
}

// ─── Optimistic Status Update Cache ────────────────────────────────────
function getRecentStatusUpdates(): Record<string, { status: "unread" | "read" | "replied"; timestamp: number }> {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem("cits_recent_status_updates");
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveRecentStatusUpdate(id: string, status: "unread" | "read" | "replied"): void {
  if (typeof window === "undefined") return;
  try {
    const map = getRecentStatusUpdates();
    map[id] = { status, timestamp: Date.now() };
    sessionStorage.setItem("cits_recent_status_updates", JSON.stringify(map));
  } catch (e) {
    console.error("Failed to save status update", e);
  }
}

// ─── Optimistic Local Messages Cache (survives until server confirms) ──
function getOptimisticMessages(): ContactMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = sessionStorage.getItem("cits_optimistic_messages");
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function removeOptimisticMessage(id: string): void {
  if (typeof window === "undefined") return;
  try {
    const list = getOptimisticMessages().filter((m) => m.id !== id);
    sessionStorage.setItem("cits_optimistic_messages", JSON.stringify(list));
  } catch {
    // silent
  }
}

// ─── localStorage Helpers ──────────────────────────────────────────────
const parsedStorage = new Map<string, { raw: string; value: unknown }>();
// Confirmed server data must remain usable when large photos exhaust browser storage.
const memoryStorage = new Map<string, string>();

function readStorage(key: string): string | null {
  if (memoryStorage.has(key)) return memoryStorage.get(key)!;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function cacheStorage(key: string, raw: string): void {
  memoryStorage.set(key, raw);
  try {
    localStorage.setItem(key, raw);
    memoryStorage.delete(key);
  } catch {
    // The database remains the source of truth; this cache only serves the current tab.
  }
}

function getStorageItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = readStorage(key);
    if (!raw) {
      parsedStorage.delete(key);
      return fallback;
    }
    const cached = parsedStorage.get(key);
    if (cached?.raw === raw) return cached.value as T;
    const value: T = JSON.parse(raw);
    parsedStorage.set(key, { raw, value });
    return value;
  } catch {
    return fallback;
  }
}

function setStorageItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  cacheStorage(key, JSON.stringify(value));
  window.dispatchEvent(new Event("cits-data-updated"));
}

// ─── Notification Helper (deduplicated) ────────────────────────────────
function notifyNewMessage(msg: ContactMessage): void {
  if (isMessageNotified(msg.id)) return;
  notifiedInMemory.add(msg.id);
  markMessageNotified(msg.id);
  playNewMessageSound();
  window.dispatchEvent(new CustomEvent("cits-realtime-message", { detail: msg }));
}

// ─── Merge server messages with optimistic local messages ──────────────
function mergeMessagesWithOptimistic(serverMsgs: ContactMessage[]): ContactMessage[] {
  const recentMap = getRecentStatusUpdates();
  const validServerMsgs = serverMsgs.filter((m) => !isMessageDeleted(m.id));
  const merged = validServerMsgs.map((serverMsg) => {
    const recent = recentMap[serverMsg.id];
    if (recent && Date.now() - recent.timestamp < 30000) {
      return { ...serverMsg, status: recent.status };
    }
    return serverMsg;
  });

  // Add any optimistic messages not yet confirmed by the server
  const serverIds = new Set(merged.map((m) => m.id));
  const optimistic = getOptimisticMessages().filter((m) => !serverIds.has(m.id) && !isMessageDeleted(m.id));

  // Remove optimistic messages that ARE now on the server (confirmed)
  for (const sm of merged) {
    removeOptimisticMessage(sm.id);
  }

  return [...optimistic, ...merged];
}

// ═══════════════════════════════════════════════════════════════════════
// Global Store API with Optimistic UI & Backend Synchronization
// ═══════════════════════════════════════════════════════════════════════
export const CitsStore = {
  // PRODUCTS
  getProducts(): ProductItem[] {
    return getStorageItem<ProductItem[]>(siteConfig.storageKeys.products, initialProducts);
  },
  getActiveProducts(): ProductItem[] {
    return this.getProducts().filter((p) => p.isActive);
  },
  saveProducts(products: ProductItem[]): void {
    setStorageItem(siteConfig.storageKeys.products, products);
  },
  async addProduct(product: Omit<ProductItem, "id" | "updatedAt">): Promise<ProductItem> {
    assertPageAction("products", "create");
    const result = await citsApi.createProduct({
      ...product,
      id: "prod-" + crypto.randomUUID(),
      updatedAt: new Date().toISOString(),
    });
    if (!result?.success || !result.data?.id) throw new Error(result?.message || "Produk gagal disimpan.");
    this.saveProducts([result.data, ...this.getProducts()]);
    return result.data;
  },
  async updateProduct(id: string, updates: Partial<ProductItem>): Promise<void> {
    assertPageAction("products", "edit");
    const result = await citsApi.updateProduct(id, updates);
    if (!result?.success || !result.data?.id) throw new Error(result?.message || "Produk gagal diperbarui.");
    this.saveProducts(this.getProducts().map((item) => (item.id === id ? result.data : item)));
  },
  async toggleProductStatus(id: string): Promise<boolean> {
    const product = this.getProducts().find((item) => item.id === id);
    if (!product) throw new Error("Produk tidak ditemukan.");
    const active = !product.isActive;
    await this.updateProduct(id, { isActive: active });
    return active;
  },
  async deleteProduct(id: string): Promise<void> {
    assertPageAction("products", "delete");
    const result = await citsApi.deleteProduct(id);
    if (!result?.success) throw new Error(result?.message || "Produk gagal dihapus.");
    this.saveProducts(this.getProducts().filter((item) => item.id !== id));
  },

  // CONTACT INFO
  getContactInfo(): ContactInfo {
    return getStorageItem<ContactInfo>(siteConfig.storageKeys.contactInfo, initialContactInfo);
  },
  async saveContactInfo(info: ContactInfo): Promise<void> {
    assertPageAction("contact", "view");
    const result = await citsApi.updateContactInfo(info);
    if (!result?.success || !result.data) throw new Error(result?.message || "Informasi kontak gagal disimpan.");
    setStorageItem(siteConfig.storageKeys.contactInfo, result.data);
  },

  // CONTACT MESSAGES (INBOX & REALTIME)
  getMessages(): ContactMessage[] {
    const list = getStorageItem<ContactMessage[]>(siteConfig.storageKeys.messages, []);
    return list.filter((m) => !isMessageDeleted(m.id));
  },
  saveMessages(msgs: ContactMessage[]): void {
    const valid = msgs.filter((m) => !isMessageDeleted(m.id));
    setStorageItem(siteConfig.storageKeys.messages, valid);
  },
  async addMessage(
    msg: Omit<ContactMessage, "id" | "status" | "createdAt"> & { id?: string; consent: true }
  ): Promise<ContactMessage> {
    const result = await citsApi.sendMessage(msg);
    if (!result?.success || !result.data?.id) {
      throw new Error(result?.message || "Pesan belum tersimpan. Silakan coba lagi.");
    }
    // Public submissions do not belong in the visitor's browser cache.
    // Authorized inbox views already refresh their records from the server.
    return result.data as ContactMessage;
  },
  updateMessageStatus(id: string, status: "unread" | "read" | "replied"): void {
    assertPageAction("contact", "edit");
    saveRecentStatusUpdate(id, status);
    const current = this.getMessages();
    const updated = current.map((m) => (m.id === id ? { ...m, status } : m));
    this.saveMessages(updated);
    citsApi.updateMessageStatus(id, status).catch((err) => console.warn("Sync msg status error:", err));
  },
  updateMessageStage(id: string, dealStage: DealStage, dealNotes?: string): void {
    assertPageAction("contact", "edit");
    const current = this.getMessages();
    const updated = current.map((m) =>
      m.id === id ? { ...m, dealStage, ...(dealNotes !== undefined ? { dealNotes } : {}) } : m
    );
    this.saveMessages(updated);
    citsApi.updateMessageStage(id, dealStage, dealNotes).catch((err) => console.warn("Sync deal stage error:", err));
  },
  async saveMessageNotes(id: string, dealStage: DealStage, dealNotes: string): Promise<void> {
    assertPageAction("contact", "edit");
    const result = await citsApi.updateMessageStage(id, dealStage, dealNotes);
    if (!result?.success) throw new Error(result?.message || "Catatan belum tersimpan. Silakan coba lagi.");
    this.saveMessages(this.getMessages().map((message) => (message.id === id ? { ...message, dealNotes } : message)));
  },
  deleteMessage(id: string): void {
    assertPageAction("contact", "delete");
    markMessageDeleted(id);
    removeOptimisticMessage(id);
    const current = this.getMessages();
    this.saveMessages(current.filter((m) => m.id !== id));
    citsApi.deleteMessage(id).catch((err) => console.warn("Sync delete message error:", err));
  },
  deleteMessages(ids: string[]): void {
    assertPageAction("contact", "delete");
    if (!ids || ids.length === 0) return;
    for (const id of ids) {
      markMessageDeleted(id);
      removeOptimisticMessage(id);
    }
    const idSet = new Set(ids);
    const current = this.getMessages();
    this.saveMessages(current.filter((m) => !idSet.has(m.id)));
    citsApi.deleteMessages(ids).catch((err) => console.warn("Sync bulk delete messages error:", err));
  },

  // ABOUT
  getAboutData(): AboutData {
    return getStorageItem<AboutData>(siteConfig.storageKeys.about, initialAboutData);
  },
  async saveAboutData(data: AboutData): Promise<void> {
    assertPageAction("about", "edit");
    const result = await citsApi.updateAboutData(data);
    setStorageItem(siteConfig.storageKeys.about, result.data);
  },

  // CLIENTS
  getClients(): ClientPartner[] {
    return getStorageItem<ClientPartner[]>(siteConfig.storageKeys.clients, initialClients);
  },
  saveClients(clients: ClientPartner[]): void {
    setStorageItem(siteConfig.storageKeys.clients, clients);
  },
  async addClient(client: Omit<ClientPartner, "id">): Promise<ClientPartner> {
    assertPageAction("clients", "create");
    const result = await citsApi.createClient({ ...client, id: "client-" + crypto.randomUUID() });
    if (!result?.success || !result.data?.id) throw new Error(result?.message || "Mitra gagal disimpan.");
    this.saveClients([result.data, ...this.getClients()]);
    return result.data;
  },
  async updateClient(id: string, updates: Partial<ClientPartner>): Promise<void> {
    assertPageAction("clients", "edit");
    const result = await citsApi.updateClient(id, updates);
    if (!result?.success || !result.data?.id) throw new Error(result?.message || "Mitra gagal diperbarui.");
    this.saveClients(this.getClients().map((item) => (item.id === id ? result.data : item)));
  },
  async deleteClient(id: string): Promise<void> {
    assertPageAction("clients", "delete");
    const result = await citsApi.deleteClient(id);
    if (!result?.success) throw new Error(result?.message || "Mitra gagal dihapus.");
    this.saveClients(this.getClients().filter((item) => item.id !== id));
  },

  // SERVICES (3 PILARS)
  getServices(): ServicePillar[] {
    return getStorageItem<ServicePillar[]>(siteConfig.storageKeys.services, initialServicePillars);
  },
  async saveServices(services: ServicePillar[]): Promise<void> {
    for (const action of collectionPermissionActions(this.getServices(), services))
      assertPageAction("services", action);
    const result = await citsApi.updateServices(services);
    setStorageItem(siteConfig.storageKeys.services, result.data);
  },
  async updateService(id: string, updates: Partial<ServicePillar>): Promise<void> {
    const current = this.getServices();
    const updated = current.map((s) => (s.id === id ? { ...s, ...updates } : s));
    await this.saveServices(updated);
  },

  // LANDING PAGE (HERO, HIGHLIGHTS, SERVICES INTRO, CTA)
  async saveHomeSection(
    page: import("@/lib/homeSections").HomeEditorPage,
    patch: import("@/lib/homeSections").HomeSectionPatch
  ): Promise<void> {
    assertPageAction(page, "edit");
    const result = await citsApi.updateHomeSection(page, patch);
    setStorageItem(siteConfig.storageKeys.landing, result.data);
  },
  getLandingData(): LandingPageData {
    return getStorageItem<LandingPageData>(siteConfig.storageKeys.landing, initialLandingPageData);
  },
  async saveLandingData(data: LandingPageData): Promise<void> {
    assertPageAction("landing", "edit");
    const result = await citsApi.updateLandingData(data);
    if (!result?.success || !result.data) throw new Error(result?.message || "Konten Beranda gagal disimpan.");
    setStorageItem(siteConfig.storageKeys.landing, result.data);
  },

  // CASE STUDIES (PORTOFOLIO)
  getCaseStudies(): CaseStudyItem[] {
    return getStorageItem<CaseStudyItem[]>(siteConfig.storageKeys.portfolio, initialCaseStudies);
  },
  getActiveCaseStudies(): CaseStudyItem[] {
    return this.getCaseStudies().filter((c) => c.isActive !== false);
  },
  async saveCaseStudies(studies: CaseStudyItem[]): Promise<void> {
    for (const action of collectionPermissionActions(this.getCaseStudies(), studies))
      assertPageAction("portfolio", action);
    const result = await citsApi.updatePortfolio(studies);
    if (!result?.success || !Array.isArray(result.data))
      throw new Error(result?.message || "Portofolio gagal disimpan.");
    setStorageItem(siteConfig.storageKeys.portfolio, result.data);
  },
  async addCaseStudy(study: Omit<CaseStudyItem, "id">): Promise<CaseStudyItem> {
    const current = this.getCaseStudies();
    const newStudy: CaseStudyItem = {
      ...study,
      id: "cs-" + crypto.randomUUID(),
      isActive: study.isActive !== false,
    };
    await this.saveCaseStudies([newStudy, ...current]);
    return newStudy;
  },
  async updateCaseStudy(id: string, updates: Partial<CaseStudyItem>): Promise<void> {
    const current = this.getCaseStudies();
    const updated = current.map((c) => (c.id === id ? { ...c, ...updates } : c));
    await this.saveCaseStudies(updated);
  },
  async deleteCaseStudy(id: string): Promise<void> {
    const current = this.getCaseStudies();
    await this.saveCaseStudies(current.filter((c) => c.id !== id));
  },
  async toggleCaseStudyStatus(id: string): Promise<boolean> {
    const current = this.getCaseStudies();
    let newStatus = true;
    const updated = current.map((c) => {
      if (c.id === id) {
        newStatus = !(c.isActive !== false);
        return { ...c, isActive: newStatus };
      }
      return c;
    });
    await this.saveCaseStudies(updated);
    return newStatus;
  },

  clearContentCache(): void {
    if (typeof window === "undefined") return;
    const keys = siteConfig.storageKeys;
    for (const key of [
      keys.products,
      keys.contactInfo,
      keys.about,
      keys.clients,
      keys.landing,
      keys.services,
      keys.portfolio,
    ]) {
      localStorage.removeItem(key);
      memoryStorage.delete(key);
      parsedStorage.delete(key);
    }
    contentSession = undefined;
    window.dispatchEvent(new Event("cits-data-updated"));
    void syncContentFromBackend(true);
  },
};

let inboxConnected = false;
// Notification history persists in sessionStorage across logout/reload.
const observedInboxIds = new Set<string>();
let stopInboxSync: (() => void) | null = null;

// Owned by the authenticated admin layout's toast, never by page/store consumers.
// Use the same API as message submission; a separate SSE backend can be stale.
export function startAdminInboxSync(): () => void {
  stopInboxSync?.();
  let disposed = false;
  let inFlight = false;

  const syncInbox = async () => {
    if (disposed || inFlight) return;
    inFlight = true;
    try {
      const latest = (await citsApi.getMessages()) as ContactMessage[];
      if (disposed) return;
      const fresh = latest.filter((msg) => !observedInboxIds.has(msg.id));
      latest.forEach((msg) => observedInboxIds.add(msg.id));
      inboxConnected = true;
      CitsStore.saveMessages(mergeMessagesWithOptimistic(latest));
      for (const msg of fresh) {
        if (msg.status === "unread" && !isMessageDeleted(msg.id)) notifyNewMessage(msg);
      }
    } catch {
      if (!disposed) {
        inboxConnected = false;
        window.dispatchEvent(new Event("cits-data-updated"));
      }
    } finally {
      inFlight = false;
    }
  };

  const onFocus = () => {
    if (document.visibilityState === "visible") void syncInbox();
  };
  const interval = setInterval(syncInbox, 3000);
  window.addEventListener("focus", onFocus);
  document.addEventListener("visibilitychange", onFocus);
  void syncInbox();

  const stop = () => {
    disposed = true;
    clearInterval(interval);
    window.removeEventListener("focus", onFocus);
    document.removeEventListener("visibilitychange", onFocus);
    if (stopInboxSync === stop) stopInboxSync = null;
    inboxConnected = false;
  };
  stopInboxSync = stop;
  return stop;
}

// ═══════════════════════════════════════════════════════════════════════
// React Hook — subscribe to store + background sync
// ═══════════════════════════════════════════════════════════════════════
const contentReaders = {
  products: { read: () => citsApi.getAllProducts(), array: true },
  contactInfo: { read: () => citsApi.getContactInfo(), array: false },
  about: { read: () => citsApi.getAboutData(), array: false },
  clients: { read: (admin: boolean) => citsApi.getClients(admin), array: true },
  landing: { read: () => citsApi.getLandingData(), array: false },
  services: { read: (admin: boolean) => citsApi.getServices(admin), array: true },
  portfolio: { read: (admin: boolean) => citsApi.getPortfolio(admin), array: true },
};

type ContentResource = keyof typeof contentReaders;
const allContent = Object.keys(contentReaders) as ContentResource[];
type ContentRead = { promise: Promise<void>; completedAt?: number; ttl: number };
let contentSession: { key: string; reads: Map<ContentResource, ContentRead>; notifying: boolean } | undefined;

function contentSessionKey(): string {
  try {
    return localStorage.getItem(siteConfig.admin?.sessionKey || "cits_admin_session") || "public";
  } catch {
    return "public";
  }
}

export function syncContentFromBackend(
  force = false,
  resources: readonly ContentResource[] = allContent
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  const key = contentSessionKey();
  if (contentSession?.key !== key) {
    contentSession = { key, reads: new Map(), notifying: false };
  }

  const session = contentSession;
  const pending = resources.map((resource) => {
    const previous = session.reads.get(resource);
    if (
      previous &&
      (previous.completedAt === undefined || (!force && Date.now() - previous.completedAt < previous.ttl))
    )
      return previous.promise;

    const storageKey = siteConfig.storageKeys[resource];
    const before = readStorage(storageKey);
    const { read, array } = contentReaders[resource];
    const refresh: ContentRead = {
      ttl: 30000,
      promise: Promise.resolve()
        .then(async () => {
          const value = await read(key !== "public");
          if (contentSession !== session || contentSessionKey() !== key) return;
          if (!value || (array && !Array.isArray(value))) {
            refresh.ttl = 5000;
            return;
          }
          // A settled admin edit wins over an older in-flight read.
          if (readStorage(storageKey) !== before) return;
          const raw = JSON.stringify(value);
          if (raw === before) return;
          cacheStorage(storageKey, raw);
          if (!session.notifying) {
            session.notifying = true;
            void Promise.resolve().then(() => {
              session.notifying = false;
              if (contentSession === session && contentSessionKey() === key) {
                window.dispatchEvent(new Event("cits-data-updated"));
              }
            });
          }
        })
        .catch(() => {
          refresh.ttl = 5000;
        })
        .finally(() => {
          refresh.completedAt = Date.now();
        }),
    };
    session.reads.set(resource, refresh);
    return refresh.promise;
  });
  return Promise.all(pending).then(() => undefined);
}

const contentSubscribers = new Map<ContentResource, number>();
let stopContentRefresh: (() => void) | null = null;

export function startContentRefresh(resources: readonly ContentResource[] = allContent): () => void {
  for (const resource of resources) {
    contentSubscribers.set(resource, (contentSubscribers.get(resource) ?? 0) + 1);
  }
  if (!stopContentRefresh) {
    const refresh = () => {
      if (!document.hidden) void syncContentFromBackend(true, [...contentSubscribers.keys()]);
    };
    const timer = setInterval(refresh, 10000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    stopContentRefresh = () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }
  let stopped = false;
  return () => {
    if (stopped) return;
    stopped = true;
    for (const resource of resources) {
      const remaining = (contentSubscribers.get(resource) ?? 0) - 1;
      if (remaining > 0) contentSubscribers.set(resource, remaining);
      else contentSubscribers.delete(resource);
    }
    if (contentSubscribers.size === 0) {
      stopContentRefresh?.();
      stopContentRefresh = null;
    }
  };
}

export function useCitsStore(resources: readonly ContentResource[] = allContent) {
  // PENTING (hydration): render pertama WAJIB identik di server dan browser.
  // Jangan membaca localStorage saat inisialisasi state — cache lokal dimuat
  // setelah mount lewat refreshFromLocal() di useEffect di bawah.
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [contactInfo, setContactInfo] = useState<ContactInfo>(initialContactInfo);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [aboutData, setAboutData] = useState<AboutData>(initialAboutData);
  const [clients, setClients] = useState<ClientPartner[]>(initialClients);
  const [services, setServices] = useState<ServicePillar[]>(initialServicePillars);
  const [caseStudies, setCaseStudies] = useState<CaseStudyItem[]>(initialCaseStudies);
  const [landingData, setLandingData] = useState<LandingPageData>(initialLandingPageData);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLiveConnected, setIsLiveConnected] = useState(false);

  useEffect(() => {
    function refreshFromLocal() {
      setProducts(CitsStore.getProducts());
      setContactInfo(CitsStore.getContactInfo());
      setMessages(CitsStore.getMessages());
      setAboutData(CitsStore.getAboutData());
      setClients(CitsStore.getClients());
      setServices(CitsStore.getServices());
      setCaseStudies(CitsStore.getCaseStudies());
      setLandingData(CitsStore.getLandingData());
      setIsLiveConnected(inboxConnected);
      setIsLoaded(true);
    }

    refreshFromLocal();

    // ── 1. Initial Backend Sync ────────────────────────────────────────
    void syncContentFromBackend(false, resources);
    const stopRefresh = startContentRefresh(resources);
    const onStorage = (event: StorageEvent) => {
      if (event.key) memoryStorage.delete(event.key);
      else memoryStorage.clear();
      refreshFromLocal();
    };

    window.addEventListener("cits-data-updated", refreshFromLocal);
    window.addEventListener("storage", onStorage);

    return () => {
      stopRefresh();
      window.removeEventListener("cits-data-updated", refreshFromLocal);
      window.removeEventListener("storage", onStorage);
    };
  }, [resources]);

  return {
    isLoaded,
    isLiveConnected,
    products,
    activeProducts: products.filter((p) => p.isActive),
    contactInfo,
    messages,
    aboutData,
    clients,
    services,
    caseStudies,
    activeCaseStudies: caseStudies.filter((c) => c.isActive !== false),
    landingData,
    actions: CitsStore,
  };
}
