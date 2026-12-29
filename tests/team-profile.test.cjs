const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { load } = require("./helpers/load.cjs");

const Profile = load("components/pages/team/TeamProfileDialog.tsx", {
  react: React,
  "react/jsx-runtime": require("react/jsx-runtime"),
  "next/image": {
    default: ({ fill: _fill, unoptimized: _unoptimized, ...props }) => React.createElement("img", props),
  },
  "./TeamProfileDialog.module.css": { default: new Proxy({}, { get: (_, name) => String(name) }) },
  "lucide-react": { X: () => null },
}).default;

const member = { id: "member-1", name: "Rina", position: "Lead Engineer", teamName: "Platform", photoUrl: null };
const render = (patch = {}) =>
  renderToStaticMarkup(React.createElement(Profile, { member: { ...member, ...patch }, onClose() {} }));

test("public profile uses the selected member's saved identity, team and description and escapes text", () => {
  const html = render({ description: "Pengembangan platform.\n\n<script>alert('x')</script>" });
  assert.match(html, /<dialog[^>]*role="dialog"[^>]*aria-labelledby=/);
  assert.match(html, /aria-describedby=/);
  assert.match(html, />Rina<\/h2>/);
  assert.match(html, /Lead Engineer/);
  assert.match(html, /<dt>Tim:<\/dt> <dd>Platform<\/dd>/);
  assert.match(html, /Pengembangan platform\.\n\n&lt;script&gt;/);
  assert.doesNotMatch(html, /<script>/);
  assert.doesNotMatch(html, /Hubungi Tim CITS/);
  assert.match(html, /Tutup detail profil/);
});

test("profile dialogs omit empty sections, show a contact link when description is empty, and show initials without a photo", () => {
  const html = render({
    description: "  ",
    teamName: "",
    expertise: ["  "],
    projectRoles: ["  "],
    isDemo: true,
    showDemoOnAbout: true,
  });
  assert.doesNotMatch(html, /aria-describedby=|<section|<dl|Profil ilustrasi/);
  assert.match(html, /href="\/contact\?source=about#consultation-form"/);
  assert.match(html, /Hubungi Tim CITS/);
  assert.match(html, /<span class="initials" aria-hidden="true">R<\/span>/);
});

test("all built-in examples have full details and legacy samples keep saved edits", () => {
  const { demoTeamMembers, withExampleProfileDetails } = load("data/teamMembers.ts");
  assert.equal(demoTeamMembers.length, 24);
  for (const sample of demoTeamMembers) {
    assert.ok(sample.description && sample.serviceFocus && sample.availability, sample.name);
    assert.equal(sample.expertise?.length, 4, sample.name);
    assert.equal(sample.projectRoles?.length, 3, sample.name);
    const legacy = { id: sample.id, name: sample.name, isDemo: true, description: "Deskripsi disimpan" };
    const filled = withExampleProfileDetails(legacy);
    assert.equal(filled.description, legacy.description);
    assert.equal(filled.expertise, sample.expertise);
    assert.equal(filled.projectRoles, sample.projectRoles);
    const official = { ...legacy, isDemo: false };
    assert.equal(withExampleProfileDetails(official), official);
    assert.equal(withExampleProfileDetails({ ...legacy, expertise: [] }).expertise.length, 0);
  }
});

test("optional profile fields survive validation and render as saved content", () => {
  const { parseTeamMember } = load("lib/team.ts");
  const input = {
    ...member,
    expertise: [" Arsitektur Sistem ", "Arsitektur Sistem"],
    projectRoles: ["Meninjau rancangan teknis"],
    serviceFocus: " Pengembangan Aplikasi ",
    availability: "Tersedia untuk konsultasi",
  };
  const parsed = parseTeamMember(input);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.value.expertise.length, 1);
  assert.equal(parsed.value.expertise[0], "Arsitektur Sistem");
  assert.equal(parsed.value.serviceFocus, "Pengembangan Aplikasi");
  assert.equal(parseTeamMember({ ...input, projectRoles: ["x".repeat(301)] }).ok, false);
  const html = render(parsed.value);
  assert.match(html, /<h3[^>]*>Bidang Keahlian<\/h3><p>Arsitektur Sistem<\/p>/);
  assert.match(html, /<h3[^>]*>Peran dalam Proyek<\/h3><ul[^>]*><li>Meninjau rancangan teknis<\/li><\/ul>/);
  for (const text of [
    "Arsitektur Sistem",
    "Meninjau rancangan teknis",
    "Pengembangan Aplikasi",
    "Tersedia untuk konsultasi",
  ])
    assert.ok(html.includes(text));
});
