"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { validContentAddress } from "@/lib/publicPageContent";
import { AboutField, aboutSecondaryButton } from "./AboutFields";

export default function AboutCollectionImageField({
  kind,
  value,
  fallback,
  onChange,
  onReading,
}: {
  kind: "certificate" | "icon";
  value: string;
  fallback?: ReactNode;
  onChange: (value: string) => void;
  onReading: (reading: boolean) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const [failedSource, setFailedSource] = useState("");
  const [error, setError] = useState("");
  const certificate = kind === "certificate";
  const label = certificate ? "Sertifikat" : "Ikon";
  const image = validContentAddress(value, true);
  const fileLimit = certificate ? 1024 * 1024 : 256 * 1024;
  const limitLabel = certificate ? "1 MB" : "256 KB";

  return (
    <div className={certificate ? "space-y-3 sm:col-span-2" : "space-y-3"}>
      <div
        className={`relative grid place-items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-center text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 ${
          certificate ? "h-40 w-full" : "size-14"
        }`}
      >
        {image && failedSource !== value ? (
          <Image
            src={value}
            alt={certificate ? "Pratinjau sertifikat" : "Pratinjau ikon legalitas"}
            fill
            unoptimized
            sizes={certificate ? "(min-width: 768px) 50vw, 100vw" : "56px"}
            className={certificate ? "object-contain p-2" : "object-contain p-3"}
            onError={() => setFailedSource(value)}
          />
        ) : (
          (fallback ?? <span>{image ? "Gambar gagal dimuat." : "Dokumen belum tersedia."}</span>)
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        aria-label={`Pilih gambar ${label.toLocaleLowerCase("id")}`}
        className="hidden"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (!file) return;
          if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || !file.size || file.size > fileLimit) {
            setError(`Gunakan gambar PNG, JPG, atau WebP dengan ukuran maksimal ${limitLabel}.`);
            return;
          }
          const reader = new FileReader();
          setError("");
          onReading(true);
          reader.onload = () => {
            if (typeof reader.result === "string") {
              setFailedSource("");
              onChange(reader.result);
            }
          };
          reader.onerror = () => setError("Gambar gagal dibaca. Pilih kembali berkasnya.");
          reader.onloadend = () => onReading(false);
          reader.readAsDataURL(file);
        }}
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={aboutSecondaryButton}
          aria-describedby={id}
          onClick={() => input.current?.click()}
        >
          <Plus aria-hidden="true" className="size-4" />
          {image ? "Ganti" : "Tambah"} {label}
        </button>
        {image && (
          <button
            type="button"
            className={aboutSecondaryButton}
            onClick={() => {
              setError("");
              onChange("");
            }}
          >
            Hapus {label}
          </button>
        )}
      </div>
      <p id={id} className="text-xs text-slate-600 dark:text-slate-300">
        PNG, JPG, atau WebP. Maksimal {limitLabel}.
      </p>
      {error && (
        <p role="alert" className="text-xs text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
      {certificate && (
        <AboutField
          label="Alamat gambar sertifikat"
          hint="Gunakan alamat HTTPS atau path gambar lokal."
          value={value.startsWith("data:") ? "" : value}
          onChange={onChange}
        />
      )}
    </div>
  );
}
