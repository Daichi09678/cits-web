const { test } = require("node:test");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { load } = require("./helpers/load.cjs");

const Card = load("components/ui/TeamMemberCard.tsx", {
  "react/jsx-runtime": require("react/jsx-runtime"),
  "lucide-react": { ArrowRight: () => null },
  "next/image": {
    default: ({ fill: _fill, unoptimized: _unoptimized, ...props }) => React.createElement("img", props),
  },
}).default;
const teamLib = load("lib/team.ts");
const Section = load("components/ui/TeamSection.tsx", {
  react: React,
  "react/jsx-runtime": require("react/jsx-runtime"),
  "next/link": { default: (props) => React.createElement("a", props) },
  "lucide-react": { ArrowRight: () => null },
  "./TeamMemberCard": { default: Card },
  "@/components/pages/team/TeamProfileDialog": { default: () => null },
  "@/lib/team": teamLib,
  "@/lib/teamDirectory": load("lib/teamDirectory.ts", { "@/lib/team": teamLib }),
}).default;

test("homepage shows up to four eligible members in saved order without mutating data", () => {
  const members = [6, 5, 4, 3, 2, 1].map((order) => ({
    id: `test-${order}`,
    name: `Anggota Uji ${order}`,
    position: "Jabatan untuk pengujian",
    photoUrl: null,
    displayOrder: order,
    isActive: order !== 1,
    showOnHomepage: order !== 2,
  }));
  members.push({ id: "unsorted", name: "Anggota Uji Tanpa Urutan", position: "Uji", photoUrl: null });
  const before = structuredClone(members);
  const html = renderToStaticMarkup(React.createElement(Section, { members }));
  assert.deepEqual(members, before);
  assert.equal((html.match(/<article/g) || []).length, 4);
  for (const order of [3, 4, 5, 6]) assert.ok(html.includes(`Anggota Uji ${order}`));
  for (const name of ["Anggota Uji 1", "Anggota Uji 2", "Anggota Uji Tanpa Urutan"]) assert.ok(!html.includes(name));
  assert.ok(html.indexOf("Anggota Uji 3") < html.indexOf("Anggota Uji 4"));
  const optionalFlags = renderToStaticMarkup(React.createElement(Section, { members: [members.at(-1)] }));
  assert.ok(optionalFlags.includes("Anggota Uji Tanpa Urutan"));
});

test("team section never invents identities, and missing photos use a plain placeholder", () => {
  const empty = renderToStaticMarkup(React.createElement(Section));
  assert.match(empty, /id="team"/);
  assert.match(empty, /href="\/about#tim-kami"/);
  assert.match(empty, /Lihat Seluruh Tim/);
  assert.match(empty, /Informasi anggota tim belum tersedia/);
  assert.doesNotMatch(empty, /<article|<img/);
  const hidden = renderToStaticMarkup(
    React.createElement(Section, {
      members: [
        { id: "hidden", name: "Tidak Ditampilkan", isActive: false },
        { id: "unpublished-demo", name: "Demo Tersembunyi", isDemo: true, showDemoOnAbout: false },
      ],
    })
  );
  assert.doesNotMatch(hidden, /Tidak Ditampilkan|Demo Tersembunyi/);
  const noPhoto = renderToStaticMarkup(
    React.createElement(Card, { member: { id: "test", name: "Nama Uji", position: "Jabatan Uji", photoUrl: null } })
  );
  assert.match(noPhoto, /Foto belum tersedia/);
  assert.doesNotMatch(noPhoto, /<img/);
  const withPhoto = renderToStaticMarkup(
    React.createElement(Card, {
      member: { id: "test", name: "Nama Uji", position: "Jabatan Uji", photoUrl: "/test-photo.webp" },
    })
  );
  assert.match(withPhoto, /alt="Foto Nama Uji"/);
  assert.match(withPhoto, /object-cover object-top/);
});

test("full team listing includes every published active member", () => {
  const members = Array.from({ length: 12 }, (_, index) => ({
    id: `member-${index}`,
    name: `Anggota Uji ${index}`,
    position: "Teknisi",
    photoUrl: null,
    displayOrder: 12 - index,
    isActive: index !== 0,
    showOnHomepage: true,
  }));
  const html = renderToStaticMarkup(React.createElement(Section, { members, showAll: true }));
  assert.equal((html.match(/<article/g) || []).length, 11);
  assert.doesNotMatch(html, /Anggota Uji 0/);
  assert.ok(html.indexOf(">Anggota Uji 11<") < html.indexOf(">Anggota Uji 1<"));
  assert.match(html, /<h1/);
  assert.match(html, /href="\/#team"/);
});

test("homepage displays only the first four eligible members in one responsive 2x2 grid with profile triggers", () => {
  const members = load("data/teamMembers.ts").demoTeamMembers.map((member) => ({ ...member, isDemo: false }));
  const before = structuredClone(members);
  const expected = [...members].sort((a, b) => a.displayOrder - b.displayOrder);
  const html = renderToStaticMarkup(React.createElement(Section, { members }));
  assert.deepEqual(structuredClone(members), before);
  assert.equal((html.match(/<article/g) || []).length, 4);
  assert.match(html, /grid-cols-1 gap-6 lg:grid-cols-2/);
  assert.equal((html.match(/aria-haspopup="dialog"/g) || []).length, 4);
  assert.doesNotMatch(html, /aria-labelledby="homepage-team-group-/);
  for (const [index, member] of expected.entries()) {
    assert.equal(html.includes(member.name), index < 4);
    if (index > 0 && index < 4) assert.ok(html.indexOf(expected[index - 1].name) < html.indexOf(member.name));
  }
  assert.equal((html.match(/<h3/g) || []).length, 4);
  assert.match(html, /href="\/about#tim-kami"/);
});
