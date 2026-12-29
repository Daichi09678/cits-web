const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { load } = require("./helpers/load.cjs");

const runtime = { react: React, "react/jsx-runtime": require("react/jsx-runtime") };

test("public navigation prioritizes the company profile and includes only available destinations", () => {
  const Navbar = load("components/pages/public/Navbar.tsx", {
    ...runtime,
    "next/link": { default: (props) => React.createElement("a", props) },
    "next/navigation": { usePathname: () => "/about" },
    "framer-motion": {
      motion: {
        header: ({ children, className }) => React.createElement("header", { className }, children),
        span: ({ className }) => React.createElement("span", { className }),
      },
      AnimatePresence: ({ children }) => children,
      useReducedMotion: () => false,
    },
    "lucide-react": { Menu: () => null, X: () => null },
    "@/components/pages/public/ThemeToggle": { default: () => null },
    "@/components/pages/public/CompanyBrand": { CompanyLogo: () => null },
  }).default;
  const html = renderToStaticMarkup(React.createElement(Navbar));
  const links = [...html.matchAll(/<li><a href="([^"]+)"[^>]*>([^<]+)/g)].map((match) => [match[1], match[2]]);
  assert.deepEqual(links, [
    ["/", "Beranda"],
    ["/about", "Tentang Kami"],
    ["/portfolio", "Portofolio"],
    ["/services", "Layanan"],
    ["/products", "Produk"],
    ["/contact", "Hubungi Kami"],
  ]);
  assert.match(html, /href="\/about" aria-current="page"/);
  assert.doesNotMatch(html, /href="\/(?:team|career|news)"/);
  assert.match(html, /<header[^>]*class="[^"]*sticky top-0[^"]*w-full/);
  assert.doesNotMatch(html, /rounded-2xl|translate-y-3/);
});

test("integrated company team section reuses the managed directory and provides a stable anchor", () => {
  const Section = load("components/pages/about/AboutTeamSection.tsx", {
    ...runtime,
    "@/components/ui/TeamDirectory": {
      default: () => React.createElement("div", { "data-managed-team-directory": true }),
    },
  }).default;
  const html = renderToStaticMarkup(React.createElement(Section));
  assert.match(html, /id="tim-kami" aria-labelledby="about-team-heading"/);
  assert.match(html, /id="about-team-heading"/);
  assert.match(html, /data-managed-team-directory="true"/);
});

test("existing team URLs redirect to the integrated company section", () => {
  const calls = [];
  const TeamPage = load("app/(public)/team/page.tsx", {
    "next/navigation": {
      redirect: (url) => {
        calls.push(url);
        throw new Error("NEXT_REDIRECT");
      },
    },
  }).default;
  assert.throws(() => TeamPage(), /NEXT_REDIRECT/);
  assert.deepEqual(calls, ["/about#tim-kami"]);
  const timCalls = [];
  const TimPage = load("app/(public)/tim/page.tsx", {
    "next/navigation": {
      permanentRedirect: (url) => {
        timCalls.push(url);
        throw new Error("NEXT_REDIRECT");
      },
    },
  }).default;
  assert.throws(() => TimPage(), /NEXT_REDIRECT/);
  assert.deepEqual(timCalls, ["/about#tim-kami"]);
});

test("Indonesian and legacy route aliases define permanent redirects in next.config.ts", async () => {
  const path = require("node:path");
  const fs = require("node:fs");
  const source = fs.readFileSync(path.join(process.cwd(), "next.config.ts"), "utf8");
  for (const [from, to] of [
    ["/tim", "/about#tim-kami"],
    ["/team", "/about#tim-kami"],
    ["/tentang-kami", "/about"],
    ["/portofolio", "/portfolio"],
    ["/layanan", "/services"],
    ["/produk", "/products"],
    ["/hubungi-kami", "/contact"],
    ["/kontak", "/contact"],
  ]) {
    assert.match(
      source,
      new RegExp(`source:\\s*"${from}"[^}]*destination:\\s*"${to}"[^}]*permanent:\\s*true`),
      `${from} -> ${to}`
    );
  }
});
