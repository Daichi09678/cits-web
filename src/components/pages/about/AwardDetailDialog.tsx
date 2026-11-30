"use client";

import { useEffect, useId, useRef } from "react";
import { Building2, X } from "lucide-react";
import Button from "@/components/ui/Button";
import type { AwardItem } from "./AboutAwardsSection";
import AwardImage from "./AwardImage";
import styles from "./AboutAwards.module.css";

export default function AwardDetailDialog({
  award,
  category,
  onClose,
}: {
  award: AwardItem;
  category: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const footerButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const issuerId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      aria-describedby={issuerId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        if (event.shiftKey && document.activeElement === closeRef.current) {
          event.preventDefault();
          footerButtonRef.current?.focus();
        } else if (!event.shiftKey && document.activeElement === footerButtonRef.current) {
          event.preventDefault();
          closeRef.current?.focus();
        }
      }}
    >
      <header className={styles.header}>
        <h2 id={titleId} className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
          {award.title}
        </h2>
        <p id={issuerId} className={styles.issuer}>
          <Building2 aria-hidden="true" size={16} className="shrink-0" />
          {award.issuer}
        </p>
        <Button
          ref={closeRef}
          variant="unstyled"
          size="none"
          aria-label="Tutup detail penghargaan"
          onClick={onClose}
          className={styles.closeIcon}
        >
          <X aria-hidden="true" size={21} strokeWidth={1.75} />
        </Button>
      </header>
      <div role="region" aria-label="Isi detail penghargaan" tabIndex={0} className={styles.body}>
        <div className={styles.columns}>
          <div>
            <figure>
              <AwardImage
                source={award.imageUrl}
                alt={`Dokumen penghargaan ${award.title}`}
                sizes="(min-width: 64rem) 29rem, (min-width: 48rem) 45vw, 100vw"
                full
              />
              <figcaption className={styles.caption}>Dokumen sertifikat – {award.issuer}</figcaption>
            </figure>
            <ul className={styles.bullets}>
              <li>Kategori: {category}</li>
              <li>Tahun: {award.year || "Belum dicantumkan"}</li>
              <li>Status: {award.status || "Belum dicantumkan"}</li>
            </ul>
          </div>
          <div className={styles.sections}>
            <section>
              <h3>Tentang Penghargaan</h3>
              <p>{award.detailDescription?.trim() || award.description}</p>
            </section>
            {!!award.projectScope?.length && (
              <section>
                <h3>Cakupan &amp; Dampak Proyek</h3>
                <ul className={styles.bullets}>
                  {award.projectScope.map((point, index) => (
                    <li key={`${index}-${point}`}>{point}</li>
                  ))}
                </ul>
              </section>
            )}
            <section>
              <h3>Integritas Layanan CITS</h3>
              <p>
                CITS berkomitmen memenuhi ruang lingkup dan jadwal yang disepakati, menjaga mutu hasil kerja, dan
                mendokumentasikan serah terima proyek.
              </p>
            </section>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        <p>Direktori Sertifikasi CITS Indonesia</p>
        <Button
          ref={footerButtonRef}
          variant="public-primary"
          size="md"
          onClick={onClose}
          className={styles.closeButton}
        >
          Tutup
        </Button>
      </footer>
    </dialog>
  );
}
