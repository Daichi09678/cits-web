const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { NextResponse } = require("next/server");
const { load } = require("./helpers/load.cjs");
const config = load("lib/homeSections.ts");
const initial = load("data/initialData.ts");
const http = load("lib/http.ts", { "next/server": { NextResponse } });
const auth = require("./helpers/auth.cjs").createTestAuth("home-test");
const token = (pageAccess) =>
  auth.issueAdminToken({ sub: "staff", email: "staff@example.test", name: "Staff", role: "internal", pageAccess });
const request = (body, credential) =>
  new Request("http://localhost/api/landing/products", {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...(credential ? { Authorization: `Bearer ${credential}` } : {}) },
    body: JSON.stringify(body),
  });
const context = (page) => ({ params: Promise.resolve({ page }) });
function route(repo) {
  return load("app/api/landing/[page]/route.ts", {
    "next/server": { NextResponse },
    "@/lib/apiAuth": auth,
    "@/lib/homeSections": config,
    "@/lib/http": http,
    "@/lib/db": { DbRepo: repo },
  });
}

test("homepage forms submit only their own sections, preserving explicit empty text and unchecked visibility", () => {
  for (const page of config.HOME_EDITOR_PAGES) {
    const patch = config.homeSectionPatch(page, initial.initialLandingPageData);
    assert.doesNotThrow(() => config.parseHomeSectionPatch(page, patch), page);
  }
  const data = structuredClone(initial.initialLandingPageData);
  data.hero.badgeText = "";
  data.hero.typewriterWords = [" Baru ", "", " "];
  data.sectionVisibility.hero = false;
  const patch = config.homeSectionPatch("about", data);
  assert.equal(patch.hero.badgeText, "");
  assert.deepEqual(Array.from(patch.hero.typewriterWords), ["Baru"]);
  assert.equal(patch.sectionVisibility.hero, false);
  assert.equal("highlights" in patch, false, "homepage edits must not resave a conflicting statistics snapshot");
  assert.equal(patch.cta.title, data.cta.title); // Homepage settings are centralized on About.
  assert.equal(config.homeSectionPatch("products", data).hero, undefined);
});

test("homepage validation rejects cross-page changes, malformed lists, invalid toggles and unsafe links", () => {
  for (const body of [
    { hero: { badgeText: "Unauthorized" } },
    { productsIntro: { title: {} } },
    { productsIntro: { title: "x".repeat(501) } },
    { productsIntro: { bottomCtaLink: "javascript:alert(1)" } },
    { productsIntro: { bottomCtaLink: "//outside.test" } },
    { productsIntro: { bottomCtaLink: "/\\outside.test" } },
    { sectionVisibility: { products: "false" } },
    { sectionVisibility: { hero: false } },
  ])
    assert.throws(() => config.parseHomeSectionPatch("products", body));
  assert.throws(() => config.parseHomeSectionPatch("about", { hero: { typewriterWords: [3] } }));
  assert.throws(() => config.parseHomeSectionPatch("about", { highlights: [{ label: "Stat", value: 9 }] }));
  assert.doesNotThrow(() =>
    config.parseHomeSectionPatch("products", { productsIntro: { bottomCtaLink: "/products#katalog" } })
  );
});

test("scoped homepage API enforces selected page permissions before storage", async () => {
  const handler = route({ patchLandingData: () => assert.fail("Denied edits must not reach storage") });
  assert.equal((await handler.PATCH(request({}), context("products"))).status, 401);
  assert.equal((await handler.PATCH(request({}, token([])), context("products"))).status, 403);
  assert.equal(
    (await handler.PATCH(request({ cta: { title: "No" } }, token(["products"])), context("products"))).status,
    400
  );
  assert.equal((await handler.PATCH(request({}, token(["products"])), context("invalid"))).status, 400);
});

test("authorized section saves return the server catalog, while database errors return failure", async () => {
  const patch = { productsIntro: { title: "Produk Baru" }, sectionVisibility: { products: false } };
  let received;
  const handler = route({
    patchLandingData: async (data) => {
      received = data;
      return { ...initial.initialLandingPageData, ...data };
    },
  });
  const response = await handler.PATCH(request(patch, token(["products"])), context("products"));
  assert.equal(response.status, 200);
  assert.deepEqual(JSON.parse(JSON.stringify(received)), patch);
  assert.equal((await response.json()).data.sectionVisibility.products, false);
  const failure = route({
    patchLandingData: async () => {
      throw Error("Database offline");
    },
  });
  const failed = await failure.PATCH(request(patch, token(["products"])), context("products"));
  assert.equal(failed.status, 500);
  assert.equal((await failed.json()).success, false);
});

test("failed homepage saves cannot update local cache or emit a success event", async () => {
  const storage = new Map([["landing", JSON.stringify(initial.initialLandingPageData)]]);
  let writes = 0;
  const { CitsStore } = load(
    "stores/citsStore.ts",
    {
      react: {},
      "@/data/initialData": initial,
      "@/config/siteConfig": { siteConfig: { storageKeys: { landing: "landing" } } },
      "@/lib/api": {
        citsApi: {
          updateHomeSection: async () => {
            throw Error("Forbidden");
          },
        },
      },
      "@/lib/actionAccessClient": { assertPageAction: () => {} },
      "@/lib/internalAccess": load("lib/internalAccess.ts"),
      "@/lib/audio": {},
    },
    {
      window: {
        dispatchEvent: () => {
          writes++;
        },
      },
      localStorage: {
        getItem: (key) => storage.get(key),
        setItem: () => assert.fail("Failed save cannot update cache"),
      },
    }
  );
  await assert.rejects(CitsStore.saveHomeSection("products", { sectionVisibility: { products: false } }), /Forbidden/);
  assert.equal(writes, 0);
});

test("homepage client rejects unsuccessful responses even when they contain data", async () => {
  const { citsApi } = load(
    "lib/api.ts",
    { "./actionAccessClient": { assertPageAction: () => {} } },
    { fetch: async () => ({ ok: false, json: async () => ({ success: false, data: {}, message: "Denied" }) }) }
  );
  await assert.rejects(citsApi.updateHomeSection("products", {}), /Denied/);
});

const wrap = ({ children }) => React.createElement("div", null, children);
const link = ({ href, children, ...props }) => React.createElement("a", { href, ...props }, children);
const photo = ({ name }) => React.createElement("span", null, name);
const catalog = load("lib/serviceCatalog.ts", { "@/data/serviceDetails": load("data/serviceDetails.ts") });
const PublicSelect = load("components/pages/public/PublicSelect.tsx", {
  react: React,
  "react/jsx-runtime": require("react/jsx-runtime"),
  "react-dom": require("react-dom"),
  "lucide-react": require("lucide-react"),
  "./PublicSelect.module.css": { default: {} },
  "./PublicAccent.module.css": { default: {} },
}).default;
const shared = {
  react: React,
  "react/jsx-runtime": require("react/jsx-runtime"),
  "next/link": { default: link },
  "lucide-react": require("lucide-react"),
  "@/components/ui/ProductDetailsDialog": { default: () => null },
  "@/components/ui/ProductPhoto": { default: photo },
  "@/components/ui/ServicePhoto": { default: photo },
  "@/components/pages/public/PublicSelect": { default: PublicSelect },
  "@/components/ui/SpotlightCard": { default: wrap },
  "@/lib/serviceCatalog": catalog,
  "@/lib/consultation": load("lib/consultation.ts", {}, { URLSearchParams }),
  "next/navigation": { useRouter: () => ({ push() {} }) },
};
const HomeServicesShowcase = load("components/pages/home/HomeServicesShowcase.tsx", shared).default;
const HomeProductsShowcase = load("components/pages/home/HomeProductsShowcase.tsx", shared).default;
const HeroMockup = load("components/ui/HeroMockup.tsx", {
  ...shared,
  "framer-motion": { motion: { div: wrap } },
}).default;
const product = (id, showOnHome) => ({
  id,
  name: id,
  description: "Deskripsi",
  category: "Web",
  features: [],
  isActive: true,
  showOnHome,
});
const service = (id, showOnHome) => ({
  id,
  title: id,
  desc: "Layanan",
  icon: "Code2",
  badge: "Pilar",
  sla: "SLA",
  isActive: true,
  showOnHome,
});
const project = (id, showOnHome) => ({
  id,
  title: id,
  client: "Instansi",
  isActive: true,
  showOnHome,
  measurableImpact: { highlightValue: "100%", highlightLabel: "Selesai" },
});

function renderHome(landingData, overrides = {}) {
  const Home = load("app/(public)/page.tsx", {
    ...shared,
    "@/data/initialData": initial,
    "@/stores/citsStore": {
      useCitsStore: () => ({
        landingData,
        clients: [
          { id: "visible-client", name: "Mitra terpilih", isActive: true },
          { id: "hidden-client", name: "Mitra tersembunyi", isActive: true, showOnHome: false },
        ],
        services: [service("layanan-terpilih", true), service("layanan-tersembunyi", false)],
        activeProducts: [product("produk-terpilih", true), product("produk-tersembunyi", false)],
        activeCaseStudies: [project("proyek-terpilih", true), project("proyek-tersembunyi", false)],
        ...overrides,
      }),
    },
    "@/components/animations/ScrollReveal": { default: wrap },
    "@/components/animations/ParticleNetwork": { default: () => null },
    "@/components/animations/FloatingShapes": { default: () => null },
    "@/components/ui/HeroMockup": { default: HeroMockup },
    "@/components/ui/GridPattern": { default: () => null },
    "@/components/ui/GradientText": { default: wrap },
    "@/components/pages/home/HomeServicesShowcase": { default: HomeServicesShowcase },
    "@/components/pages/home/HomeProductsShowcase": { default: HomeProductsShowcase },
    "@/components/ui/AboutHomeHighlights": { default: () => null },
    "@/components/ui/ManagedTeamSection": { default: () => null },
    "@/lib/publicPageContentClient": { usePublicPageContent: () => ({ content: {} }) },
    "@/components/pages/public/CompanyBrand": { useCompanyContent: () => ({}) },
    "@/components/pages/home/ClientLogoList": {
      default: ({ items }) => React.createElement("div", null, items.map((item) => item.name).join(", ")),
    },
  }).default;
  return renderToStaticMarkup(React.createElement(Home));
}

test("public homepage displays edited hero, introduction and CTA text and only checked catalog items", () => {
  const data = structuredClone(initial.initialLandingPageData);
  data.hero.headlinePrefix = "Judul baru admin";
  data.productsIntro.title = "Katalog pilihan admin";
  data.servicesIntro.badge = "Label layanan admin";
  data.cta.title = "Hubungi tim kami";
  data.cta.primaryText = "Jadwalkan diskusi";
  const html = renderHome(data);
  for (const text of [
    "Judul baru admin",
    "Katalog pilihan admin",
    "Hubungi tim kami",
    "Jadwalkan diskusi",
    "produk-terpilih",
    "layanan-terpilih",
    "proyek-terpilih",
    "Mitra terpilih",
  ])
    assert.ok(html.includes(text), text);
  // Tag/label pil di atas judul section sudah dihapus dari beranda.
  for (const text of ["Label layanan admin", initial.initialLandingPageData.hero.badgeText, "Solusi Skala Nasional"])
    assert.ok(!html.includes(text), text);
  for (const text of ["produk-tersembunyi", "layanan-tersembunyi", "proyek-tersembunyi", "Mitra tersembunyi"])
    assert.ok(!html.includes(text), text);
});

test("home consultation links go to the form and preserve custom CMS destinations", () => {
  const data = structuredClone(initial.initialLandingPageData);
  assert.match(renderHome(data), /href="\/contact\?source=home#consultation-form"/);
  data.hero.primaryCtaLink = "/contact?purpose=quotation";
  data.cta.primaryLink = "/services#alur-kerja";
  const html = renderHome(data);
  assert.match(html, /href="\/contact\?purpose=quotation#consultation-form"/);
  assert.match(html, /href="\/services#alur-kerja"/);
});

test("unchecked homepage sections and deliberately empty text never restore hardcoded defaults", () => {
  const data = structuredClone(initial.initialLandingPageData);
  data.sectionVisibility = {
    hero: false,
    highlights: false,
    products: false,
    services: false,
    clients: false,
    cta: false,
  };
  assert.equal(renderHome(data), '<main id="main-content"></main>');
  data.sectionVisibility.hero = true;
  data.hero.badgeText = "";
  data.hero.headlinePrefix = "";
  data.hero.typewriterWords = [];
  data.hero.showMockup = false;
  const html = renderHome(data);
  assert.doesNotMatch(html, /Penyedia Solusi|Ciptakan Solusi|Sepenuh Hati/);
  data.sectionVisibility.clients = true;
  assert.doesNotMatch(renderHome(data, { clients: [] }), /Kementerian|Mitra terpilih/);
});

test("homepage showcases at most three services and three products with full descriptions and no store form", () => {
  const products = Array.from({ length: 7 }, (_, index) => ({
    ...product(`pilihan-${index + 1}`, true),
    description: `Deskripsi lengkap produk ${index + 1} untuk organisasi dan instansi pemerintah.`,
    features: [`Fitur unggulan ${index + 1}`],
    tags: [`Tag-${index + 1}`],
  }));
  const services = Array.from({ length: 5 }, (_, index) => ({
    ...service(`layanan-${index + 1}`, true),
    desc: `Ringkasan layanan ${index + 1} untuk instansi.`,
    details: `Penjelasan rinci layanan ${index + 1} dari perencanaan arsitektur hingga operasional jangka panjang.`,
    features: [`Kapabilitas inti ${index + 1}`],
    caseStudyIds: ["proyek-a", "proyek-b"],
  }));
  const html = renderHome(initial.initialLandingPageData, { activeProducts: products, services });
  assert.doesNotMatch(html, /<form/);
  assert.doesNotMatch(html, /type="search"|type="radio"|type="checkbox"/);
  assert.doesNotMatch(html, /\bPilar\b/);
  assert.doesNotMatch(html, /2 Studi Kasus/);
  assert.match(html, /aria-haspopup="dialog"/);
  for (const [index, item] of products.entries()) {
    assert.equal(html.includes(`data-product-id="${item.id}"`), index < 3);
    assert.equal(html.includes(item.description), index < 3);
    assert.equal(html.includes(`Fitur unggulan ${index + 1}`), index < 3);
    assert.equal(html.includes(`Tag-${index + 1}`), index < 3);
  }
  for (const [index, item] of services.entries()) {
    assert.equal(html.includes(`data-home-service="${item.id}"`), index < 3);
    assert.equal(html.includes(item.desc), index < 3);
    assert.equal(html.includes(item.details), index < 3);
    assert.equal(html.includes(`Kapabilitas inti ${index + 1}`), false);
  }
});

test("homepage uses the company profile statistics verbatim without a duplicate team CTA", () => {
  const landing = structuredClone(initial.initialLandingPageData);
  landing.highlights = [{ label: "Old conflicting number", value: "9999+" }];
  const profile = {
    ...initial.initialAboutData,
    stats: [
      { label: "Berdiri Sejak", value: "2006" },
      { label: "Proyek terkonfirmasi", value: "123+" },
      { label: "Ketersediaan", value: "99.9%" },
    ],
  };
  const html = renderHome(landing, { aboutData: profile });
  for (const value of ["2006", "123+", "99.9%", "Proyek terkonfirmasi"]) assert.ok(html.includes(value));
  assert.doesNotMatch(html, /Old conflicting number|9999\+/);
  // Tombol "Kenali Tim CITS Indonesia" sudah dihapus dari beranda.
  assert.doesNotMatch(html, /href="\/about#tim-kami"/);
  assert.doesNotMatch(html, /Kenali Tim CITS Indonesia/);
  const cleared = renderHome(landing, { aboutData: { ...profile, stats: [] } });
  assert.doesNotMatch(cleared, /Proyek terkonfirmasi|9999\+/);
});

test("homepage mounts the four-member team preview section", () => {
  let receivedLimit;
  const Home = load("app/(public)/page.tsx", {
    ...shared,
    "@/data/initialData": initial,
    "@/stores/citsStore": {
      useCitsStore: () => ({
        landingData: initial.initialLandingPageData,
        clients: [],
        services: [],
        activeProducts: [],
        activeCaseStudies: [],
      }),
    },
    "@/components/animations/ScrollReveal": { default: wrap },
    "@/components/animations/ParticleNetwork": { default: () => null },
    "@/components/animations/FloatingShapes": { default: () => null },
    "@/components/ui/HeroMockup": { default: HeroMockup },
    "@/components/ui/GridPattern": { default: () => null },
    "@/components/ui/GradientText": { default: wrap },
    "@/components/pages/home/HomeServicesShowcase": { default: HomeServicesShowcase },
    "@/components/pages/home/HomeProductsShowcase": { default: HomeProductsShowcase },
    "@/components/ui/AboutHomeHighlights": { default: () => null },
    "@/components/ui/ManagedTeamSection": {
      default: ({ limit }) => {
        receivedLimit = limit;
        return React.createElement("section", { "data-testid": "home-team-preview" }, "Lihat Seluruh Tim");
      },
    },
    "@/lib/publicPageContentClient": { usePublicPageContent: () => ({ content: {} }) },
    "@/components/pages/public/CompanyBrand": { useCompanyContent: () => ({}) },
    "@/components/pages/home/ClientLogoList": { default: () => null },
  }).default;
  const html = renderToStaticMarkup(React.createElement(Home));
  assert.equal(receivedLimit, 4);
  assert.match(html, /data-testid="home-team-preview"/);
});

test("database failures preserve the last saved homepage data", async () => {
  const memory = { landingData: structuredClone(initial.initialLandingPageData) };
  const sql = Object.assign(
    async () => {
      throw Error("Database offline");
    },
    { json: (value) => value }
  );
  const { DbRepo } = load(
    "lib/db.ts",
    {
      postgres: { default: () => sql },
      "@/data/initialData": initial,
      "@/config/inbox": {},
    },
    {
      _citsMemoryDb: memory,
      _citsDbInitialized: true,
      _citsDbSchemaVersion: 5,
      process: { env: { DATABASE_URL: "postgres://localhost/test" } },
    }
  );
  await assert.rejects(DbRepo.patchLandingData({ hero: { headlinePrefix: "Not saved" } }), /Database offline/);
  assert.equal(memory.landingData.hero.headlinePrefix, initial.initialLandingPageData.hero.headlinePrefix);
});
