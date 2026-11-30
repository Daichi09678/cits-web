"use client";

import Image from "next/image";
import { useState } from "react";
import { UserRound } from "lucide-react";
import type { TeamMember } from "@/lib/team";

export function TeamPhoto({
  member,
  large = false,
}: {
  member: Pick<TeamMember, "name" | "photoUrl">;
  large?: boolean;
}) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const source = member.photoUrl;
  const shape = large ? "h-28 w-24 rounded-lg" : "size-12 rounded-full";
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300 ${shape}`}
    >
      {source && source !== failedSource ? (
        <Image
          src={source}
          alt={`Foto ${member.name || "anggota tim"}`}
          fill
          sizes={large ? "96px" : "48px"}
          unoptimized
          className="h-full w-full object-cover object-top"
          onError={() => setFailedSource(source)}
        />
      ) : (
        <UserRound className={large ? "h-8 w-8" : "h-5 w-5"} aria-label="Belum ada foto" />
      )}
    </div>
  );
}

export function TeamStatus({ active }: { active: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${active ? "bg-green-600" : "bg-slate-400"}`} />
      {active ? "Aktif" : "Nonaktif"}
    </span>
  );
}
