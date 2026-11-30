"use client";

import { useState } from "react";
import accentStyles from "@/components/pages/public/PublicAccent.module.css";
import Button from "@/components/ui/Button";
import GradientText from "@/components/ui/GradientText";
import AwardDetailDialog from "./AwardDetailDialog";
import AwardImage from "./AwardImage";
import styles from "./AboutAwards.module.css";

const categoryLabels = {
  kementerian: "Kementerian & Lembaga",
  bumn: "BUMN & Pelayanan Publik",
  egov: "Tata Kelola & e-Gov",
};
const filters = { all: "Semua Sertifikasi", ...categoryLabels };
type Filter = keyof typeof filters;

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  category: keyof typeof categoryLabels;
  description: string;
  imageUrl?: string;
  year?: string;
  status?: string;
  detailDescription?: string;
  projectScope?: string[];
}

export default function AboutAwardsSection({
  awards,
  title,
  accentTitle,
  subtitle,
}: {
  awards: readonly AwardItem[];
  title: string;
  accentTitle: string;
  subtitle: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const visibleAwards = filter === "all" ? awards : awards.filter((award) => award.category === filter);
  const selected = visibleAwards.find((award) => award.id === selectedId);

  return (
    <section
      aria-labelledby="awards-heading"
      className="border-b border-slate-200/80 bg-slate-50 py-16 md:py-24 dark:border-white/10 dark:bg-[#151528]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-8 max-w-3xl text-center">
          <h2
            id="awards-heading"
            className="scroll-mt-24 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl dark:text-white"
          >
            {title} <GradientText>{accentTitle}</GradientText>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200">{subtitle}</p>
        </header>
        <div
          role="group"
          aria-label="Filter Kategori Sertifikasi dan Penghargaan"
          className="mb-8 flex flex-wrap justify-center gap-2"
        >
          {(Object.keys(filters) as Filter[]).map((key) => (
            <Button
              key={key}
              variant="unstyled"
              size="none"
              aria-pressed={filter === key}
              aria-controls="awards-gallery"
              onClick={() => setFilter(key)}
              className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                filter === key
                  ? `border-transparent ${accentStyles.fill}`
                  : "border-slate-200 bg-white text-slate-700 hover:border-orange-300 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
              }`}
            >
              {filters[key]} ({key === "all" ? awards.length : awards.filter((award) => award.category === key).length})
            </Button>
          ))}
        </div>
        <div id="awards-gallery" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAwards.map((award) => (
            <article key={award.id} className={styles.card}>
              <AwardImage
                source={award.imageUrl}
                sizes="(min-width: 80rem) 25rem, (min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
              />
              <div className="p-4">
                <h3 className="text-lg leading-snug font-bold text-slate-900 dark:text-white">{award.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{award.issuer}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {award.description}
                </p>
              </div>
              <Button
                variant="unstyled"
                size="none"
                aria-haspopup="dialog"
                aria-label={`Lihat detail ${award.title}`}
                onClick={() => setSelectedId(award.id)}
                className="absolute inset-0 cursor-pointer rounded-xl focus-visible:-outline-offset-2"
              />
            </article>
          ))}
        </div>
        {visibleAwards.length === 0 && (
          <p role="status" className="text-center text-sm text-slate-600 dark:text-slate-300">
            Belum ada sertifikasi atau penghargaan dalam kategori ini.
          </p>
        )}
      </div>
      {selected && (
        <AwardDetailDialog
          key={selected.id}
          award={selected}
          category={categoryLabels[selected.category]}
          onClose={() => setSelectedId(null)}
        />
      )}
    </section>
  );
}
