"use client";

import accentStyles from "@/components/pages/public/PublicAccent.module.css";
import Button from "@/components/ui/Button";
import TeamProfileDialog from "@/components/pages/team/TeamProfileDialog";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { isPublicTeamMember } from "@/lib/team";
import { groupTeamMembers } from "@/lib/teamDirectory";
import TeamMemberCard, { type TeamMember } from "./TeamMemberCard";

interface TeamSectionProps {
  members?: readonly TeamMember[];
  isDemo?: boolean;
  showAll?: boolean;
  limit?: number;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
}

export default function TeamSection({
  members = [],
  isDemo = false,
  showAll = false,
  limit = 4,
  loading = false,
  error = "",
  onRetry,
}: TeamSectionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const eligibleMembers = members
    .filter(isPublicTeamMember)
    .sort((a, b) => (a.displayOrder ?? Number.MAX_SAFE_INTEGER) - (b.displayOrder ?? Number.MAX_SAFE_INTEGER));
  const featuredMembers = showAll ? eligibleMembers : eligibleMembers.slice(0, limit);
  const teamGroups = showAll ? groupTeamMembers(featuredMembers) : [];
  const selectedMember = eligibleMembers.find((member) => member.id === selectedId);
  const Heading = showAll ? "h1" : "h2";

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="scroll-mt-24 border-t border-slate-200/70 bg-white py-16 text-dark transition-colors lg:py-20 dark:border-white/10 dark:bg-[#1A1A2E] dark:text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
          <Heading
            id="team-heading"
            className="text-[28px] font-bold leading-tight tracking-tight text-slate-900 md:text-[32px] dark:text-white"
          >
            Tim Profesional di Balik <span className={accentStyles.accent}>Solusi CITS</span>
          </Heading>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Didukung oleh para ahli di bidang teknologi informasi, manajemen proyek, dan pengembangan bisnis untuk
            menghadirkan solusi terbaik bagi kebutuhan Anda.
          </p>
        </div>
        {(isDemo || featuredMembers.some((member) => member.isDemo)) && (
          <p className="mb-6 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Data contoh untuk preview, bukan data resmi CITS Indonesia.
          </p>
        )}
        {loading || (error && !featuredMembers.length) ? (
          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/60 py-10 text-center dark:border-white/10 dark:bg-white/[0.02]">
            <p
              role={error ? "alert" : "status"}
              aria-busy={loading}
              className="text-sm leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {loading ? "Memuat informasi tim..." : "Informasi tim belum dapat dimuat."}
            </p>
            {!loading && onRetry && (
              <Button
                variant="unstyled"
                size="none"
                type="button"
                onClick={onRetry}
                className={`mt-4 min-h-11 cursor-pointer rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 ${accentStyles.action}`}
              >
                Coba lagi
              </Button>
            )}
          </div>
        ) : featuredMembers.length > 0 && !showAll ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featuredMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} onSelect={() => setSelectedId(member.id)} />
            ))}
          </div>
        ) : featuredMembers.length > 0 ? (
          <div className="space-y-12">
            {teamGroups.map((group, index) => (
              <section key={group.name} aria-labelledby={`homepage-team-group-${index}`}>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/90 pb-4 dark:border-white/10">
                  <h3
                    id={`homepage-team-group-${index}`}
                    className="text-xl font-semibold text-slate-900 dark:text-white"
                  >
                    {group.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{group.members.length} anggota</p>
                </div>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {group.members.map((member) => (
                    <TeamMemberCard
                      key={member.id}
                      member={member}
                      headingLevel="h4"
                      onSelect={() => setSelectedId(member.id)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-200/90 bg-slate-50/60 py-8 text-center text-sm leading-relaxed text-slate-500 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
            Informasi anggota tim belum tersedia.
          </p>
        )}
        <div className="mt-8 text-center">
          <Link
            href={showAll ? "/#team" : "/about#tim-kami"}
            className={`group inline-flex min-h-11 items-center justify-center gap-2 text-xs font-semibold text-slate-600 transition sm:text-sm dark:text-slate-300 ${accentStyles.hoverText}`}
          >
            {showAll ? "Kembali ke Beranda" : "Lihat Seluruh Tim"}
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
      {selectedMember && <TeamProfileDialog member={selectedMember} onClose={() => setSelectedId(null)} />}
    </section>
  );
}
