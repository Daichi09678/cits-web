"use client";
import accentStyles from "@/components/pages/public/PublicAccent.module.css";
import Button from "@/components/ui/Button";

import { useId, useState } from "react";
import { Search, Users, X } from "lucide-react";
import TeamDirectoryCard from "@/components/ui/TeamDirectoryCard";
import TeamProfileDialog from "@/components/pages/team/TeamProfileDialog";
import { useTeamMembers } from "@/lib/teamClient";
import { groupTeamMembers, publicTeamMembers, searchTeamMembers } from "@/lib/teamDirectory";
import type { TeamMember } from "@/lib/team";

interface TeamDirectoryProps {
  members: readonly TeamMember[];
  loading: boolean;
  error: string;
  onRetry: () => void;
}

export function TeamDirectory({ members, loading, error, onRetry }: TeamDirectoryProps) {
  const searchId = useId();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const published = publicTeamMembers(members);
  const filtered = query.trim() ? searchTeamMembers(published, query) : published;
  const selectedMember = published.find((member) => member.id === selectedId);
  const teamNames = [
    ...new Set(filtered.map((member) => member.teamName).filter((name): name is string => Boolean(name))),
  ];
  const groups = groupTeamMembers(filtered);
  const exampleCount = published.filter((member) => member.isDemo === true).length;
  const unavailable = Boolean(error && published.length === 0);
  const hasQuery = Boolean(query.trim());

  return (
    <section
      id="anggota-tim"
      aria-label="Direktori anggota tim"
      className="scroll-mt-24 bg-white pt-2 pb-2 sm:pt-3 dark:bg-[#1A1A2E]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {error && published.length > 0 && (
          <div
            role="status"
            className="mb-6 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300"
          >
            <p>Pembaruan data belum berhasil. Daftar terakhir tetap ditampilkan.</p>
            <Button
              variant="unstyled"
              size="none"
              type="button"
              onClick={onRetry}
              className={`min-h-11 rounded-lg px-2 font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${accentStyles.text}`}
            >
              Coba lagi
            </Button>
          </div>
        )}

        {loading && !published.length ? (
          <div
            role="status"
            aria-busy="true"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-14 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-[#151528] dark:text-slate-300"
          >
            Memuat informasi tim...
          </div>
        ) : unavailable ? (
          <div
            role="alert"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-14 text-center dark:border-white/10 dark:bg-[#151528]"
          >
            <p className="text-base font-semibold text-dark dark:text-white">Informasi tim belum dapat dimuat.</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Silakan coba kembali untuk melihat daftar anggota.
            </p>
            <Button
              variant="unstyled"
              size="none"
              type="button"
              onClick={onRetry}
              className={`mt-5 min-h-11 cursor-pointer rounded-xl border border-orange-600 px-5 text-sm font-semibold transition-colors hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 dark:hover:bg-orange-500/10 ${accentStyles.text}`}
            >
              Coba lagi
            </Button>
          </div>
        ) : !published.length ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-14 text-center dark:border-white/10 dark:bg-[#151528]">
            <Users aria-hidden="true" className={`mx-auto mb-4 size-8 ${accentStyles.accent}`} />
            <p className="text-base font-semibold text-dark dark:text-white">Profil anggota tim belum tersedia.</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Hubungi kami untuk berdiskusi dengan tim yang sesuai dengan kebutuhan Anda.
            </p>
            <a
              href="/contact?source=about#consultation-form"
              className={`mt-5 inline-flex min-h-11 items-center rounded-xl px-5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 ${accentStyles.action}`}
            >
              Hubungi Tim CITS
            </a>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div role="search" className="relative w-full sm:max-w-md">
                <label htmlFor={searchId} className="sr-only">
                  Cari anggota tim berdasarkan nama, jabatan, atau tim
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
                />
                <input
                  id={searchId}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Cari nama, jabatan, atau tim..."
                  className="min-h-11 w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-500 focus:border-orange-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/25 dark:border-white/15 dark:bg-[#151528] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-orange-400"
                />
                {hasQuery && (
                  <Button
                    variant="unstyled"
                    size="none"
                    type="button"
                    aria-label="Hapus pencarian anggota tim"
                    onClick={() => setQuery("")}
                    className={`absolute top-0 right-0 flex h-full w-10 items-center justify-center rounded-r-xl text-slate-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange-600 ${accentStyles.hoverText}`}
                  >
                    <X aria-hidden="true" className="size-4" />
                  </Button>
                )}
              </div>
              <p className="shrink-0 text-sm text-slate-600 dark:text-slate-300">
                {teamNames.length > 0 && <>{teamNames.length} tim · </>}
                {filtered.length} anggota ditampilkan
              </p>
            </div>
            <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
              Menampilkan {filtered.length} dari {published.length} anggota
            </p>
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center dark:border-white/10 dark:bg-[#151528]">
                <Search aria-hidden="true" className="mx-auto mb-3 size-6 text-slate-400" />
                <p className="text-base font-semibold text-dark dark:text-white">
                  Anggota tim tidak ditemukan untuk &ldquo;{query.trim()}&rdquo;.
                </p>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Coba gunakan kata kunci nama, jabatan, atau nama tim yang lain.
                </p>
                <Button
                  variant="unstyled"
                  size="none"
                  type="button"
                  onClick={() => setQuery("")}
                  className={`mt-4 min-h-11 rounded-xl border border-orange-600 px-5 text-sm font-semibold transition-colors hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 dark:hover:bg-orange-500/10 ${accentStyles.text}`}
                >
                  Tampilkan semua anggota
                </Button>
              </div>
            ) : (
              <div className="space-y-7 sm:space-y-8">
                {exampleCount > 0 && (
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {exampleCount === published.length
                      ? "Seluruh profil di bagian ini adalah ilustrasi."
                      : "Direktori ini juga memuat profil ilustrasi."}
                  </p>
                )}
                {groups.map((group, index) => (
                  <section key={group.name} aria-labelledby={`team-group-heading-${index}`}>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <h3
                        id={`team-group-heading-${index}`}
                        className="min-w-0 scroll-mt-24 border-l-[5px] border-orange-500 pl-3 text-xl leading-snug font-bold tracking-tight text-[#0F172A] sm:text-2xl dark:text-white"
                      >
                        {group.name}
                      </h3>
                      <p className="shrink-0 pt-1 text-sm text-slate-500 dark:text-slate-400">
                        {group.members.length} anggota
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {group.members.map((member) => (
                        <TeamDirectoryCard key={member.id} member={member} onSelect={() => setSelectedId(member.id)} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      {selectedMember && <TeamProfileDialog member={selectedMember} onClose={() => setSelectedId(null)} />}
    </section>
  );
}

export default function ManagedTeamDirectory() {
  const { members, loading, error, reload } = useTeamMembers();
  return <TeamDirectory members={members} loading={loading} error={error} onRetry={() => void reload()} />;
}
