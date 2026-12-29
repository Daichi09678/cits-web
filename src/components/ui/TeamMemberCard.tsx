import accentStyles from "@/components/pages/public/PublicAccent.module.css";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { TeamMember } from "@/lib/team";

export type { TeamMember } from "@/lib/team";

export default function TeamMemberCard({
  member,
  headingLevel = "h3",
  onSelect,
}: {
  member: TeamMember;
  headingLevel?: "h3" | "h4";
  onSelect?: () => void;
}) {
  const Heading = headingLevel;
  const initials = member.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  const teamName = member.teamName?.trim();
  const summary = member.description?.trim() || member.serviceFocus?.trim();
  const expertise = (member.expertise ?? [])
    .map((skill) => skill.trim())
    .filter(Boolean)
    .slice(0, 3);

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:border-orange-300 hover:shadow-md sm:flex-row dark:border-white/10 dark:bg-[#16162c] dark:hover:border-orange-500/40">
      <div
        className={`relative flex w-full shrink-0 items-center justify-center overflow-hidden border-b border-slate-100 bg-gradient-to-br from-orange-50/90 via-slate-50 to-slate-100 sm:h-auto sm:w-40 sm:border-r sm:border-b-0 sm:py-0 md:w-44 dark:border-white/10 dark:from-orange-500/10 dark:via-[#1e1e3a] dark:to-[#151528] ${
          member.photoUrl ? "h-48" : "py-6"
        }`}
      >
        {member.photoUrl ? (
          <Image
            src={member.photoUrl}
            alt={`Foto ${member.name}`}
            fill
            unoptimized
            sizes="(min-width: 768px) 176px, (min-width: 640px) 160px, 100vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-4 text-center">
            <span
              aria-hidden="true"
              className={`flex size-16 items-center justify-center rounded-2xl border border-orange-200/80 bg-white/95 text-lg font-bold tracking-wide shadow-xs dark:border-orange-500/25 dark:bg-[#1A1A2E] ${accentStyles.text}`}
            >
              {initials}
            </span>
            <span className="sr-only">Foto belum tersedia</span>
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        {teamName && <p className={`text-xs font-semibold tracking-wide uppercase ${accentStyles.text}`}>{teamName}</p>}
        <Heading className="mt-1.5 break-words text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-white">
          {member.name}
        </Heading>
        <p className="mt-0.5 break-words text-sm font-medium text-slate-600 dark:text-slate-300">{member.position}</p>
        {summary && (
          <p className="mt-3 line-clamp-2 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {summary}
          </p>
        )}
        {expertise.length > 0 && (
          <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label={`Keahlian ${member.name}`}>
            {expertise.map((skill) => (
              <li
                key={skill}
                className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300"
              >
                {skill}
              </li>
            ))}
          </ul>
        )}
        {onSelect && (
          <div className="mt-auto pt-4">
            <span
              aria-hidden="true"
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:underline ${accentStyles.text}`}
            >
              Lihat Profil
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        )}
      </div>
      {onSelect && (
        <Button
          variant="unstyled"
          size="none"
          type="button"
          onClick={onSelect}
          aria-label={`Lihat profil ${member.name}${member.isDemo ? " (profil ilustrasi)" : ""}`}
          aria-haspopup="dialog"
          className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
        />
      )}
    </article>
  );
}
