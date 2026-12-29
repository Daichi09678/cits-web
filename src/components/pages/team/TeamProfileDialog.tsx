"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";
import type { TeamMember } from "@/lib/team";
import styles from "./TeamProfileDialog.module.css";

export default function TeamProfileDialog({ member, onClose }: { member: TeamMember; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const description = member.description?.trim();
  const expertise = member.expertise
    ?.map((skill) => skill.trim())
    .filter(Boolean)
    .join(", ");
  const projectRoles = member.projectRoles?.map((role) => role.trim()).filter(Boolean) ?? [];
  const photoUrl = member.photoUrl?.trim();
  const details = [
    { label: "Tim", value: member.teamName?.trim() },
    { label: "Fokus layanan", value: member.serviceFocus?.trim() },
    { label: "Ketersediaan", value: member.availability?.trim() },
  ].filter(({ value }) => value);
  const initials = member.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0])
    .join("")
    .toLocaleUpperCase("id");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      role="dialog"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      aria-modal="true"
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const stops = event.currentTarget.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex="0"]'
        );
        const first = stops[0];
        const last = stops[stops.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          onClose();
      }}
      className={styles.dialog}
    >
      <Button
        variant="unstyled"
        size="none"
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Tutup detail profil"
        className={styles.close}
      >
        <X aria-hidden="true" size={20} strokeWidth={1.75} />
      </Button>
      <div role="region" aria-label="Isi profil anggota" tabIndex={0} className={styles.scrollArea}>
        <div className={styles.layout}>
          <div className={styles.portrait}>
            {photoUrl && photoUrl !== failedPhotoUrl ? (
              <Image
                src={photoUrl}
                alt=""
                fill
                unoptimized
                sizes="(min-width: 98rem) 36rem, (min-width: 48rem) 38vw, 100vw"
                className={styles.photo}
                onError={() => setFailedPhotoUrl(photoUrl)}
              />
            ) : (
              <span className={styles.initials} aria-hidden="true">
                {initials}
              </span>
            )}
          </div>
          <div className={styles.content}>
            <header>
              <h2 id={titleId} className={styles.name}>
                {member.name}
              </h2>
              <p className={styles.position}>{member.position}</p>
            </header>
            {description ? (
              <section>
                <h3 className={styles.sectionTitle}>Tentang</h3>
                <p id={descriptionId} className={styles.description}>
                  {description}
                </p>
              </section>
            ) : (
              <div className={styles.emptyDescription}>
                <p>
                  Deskripsi profil lengkap belum tersedia. Hubungi kami untuk berdiskusi lebih lanjut bersama tim CITS.
                </p>
                <a href="/contact?source=about#consultation-form" className={styles.contactLink}>
                  Hubungi Tim CITS
                </a>
              </div>
            )}
            {expertise && (
              <section>
                <h3 className={styles.sectionTitle}>Bidang Keahlian</h3>
                <p>{expertise}</p>
              </section>
            )}
            {projectRoles.length > 0 && (
              <section>
                <h3 className={styles.sectionTitle}>Peran dalam Proyek</h3>
                <ul className={styles.projectRoles}>
                  {projectRoles.map((role, index) => (
                    <li key={`${index}-${role}`}>{role}</li>
                  ))}
                </ul>
              </section>
            )}
            {details.length > 0 && (
              <dl className={styles.details}>
                {details.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}:</dt> <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
