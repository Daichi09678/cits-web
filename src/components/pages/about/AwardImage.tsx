"use client";

import { useState } from "react";
import Image from "next/image";
import { validContentAddress } from "@/lib/publicPageContent";
import styles from "./AboutAwards.module.css";

export default function AwardImage({
  source,
  alt = "",
  sizes,
  full = false,
}: {
  source?: string;
  alt?: string;
  sizes: string;
  full?: boolean;
}) {
  const [failedSource, setFailedSource] = useState<string>();
  const available = source && source !== failedSource && validContentAddress(source, true);

  return (
    <div className={full ? styles.fullImage : styles.preview}>
      {available ? (
        <Image
          src={source}
          alt={alt}
          fill
          sizes={sizes}
          unoptimized
          className={full ? styles.contain : styles.cover}
          onError={() => setFailedSource(source)}
        />
      ) : (
        <span>Dokumen belum tersedia</span>
      )}
    </div>
  );
}
