"use client";
import { BackOfficeInput as Input, BackOfficeTextarea as Textarea } from "@/components/ui/Input";
import FieldLabel from "@/components/ui/FieldLabel";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { ChangeEvent } from "react";
import { pageDefinition, type ContentRecord, type PublicPageContent } from "@/lib/publicPageContent";

const definition = pageDefinition("portfolio");
const fieldGrid = "grid min-w-0 grid-cols-1 gap-x-6 gap-y-5 @lg:grid-cols-2";
const shortCopyFields = new Set(["portfolio_hero_text_9", "case_studies_list_text_5", "case_studies_list_text_6"]);
const labels: Record<string, string> = {
  portfolio_hero_text_2: "Judul utama halaman",
  portfolio_hero_text_3: "Lanjutan judul utama",
  portfolio_hero_text_4: "Deskripsi pembuka",
  portfolio_hero_text_8: "Judul informasi katalog produk",
  portfolio_hero_text_9: "Awal kalimat informasi katalog",
  portfolio_hero_text_10: "Teks sorotan informasi katalog",
  portfolio_hero_text_11: "Lanjutan informasi katalog",
  portfolio_hero_href_12: "Tujuan tombol katalog produk",
  portfolio_hero_text_13: "Teks tombol katalog produk",
  flagship_text_2: "Judul proyek unggulan",
  flagship_text_3: "Lanjutan judul proyek unggulan",
  flagship_text_4: "Deskripsi proyek unggulan",
  case_studies_list_text_2: "Judul daftar proyek",
  case_studies_list_text_3: "Lanjutan judul daftar proyek",
  case_studies_list_text_4: "Deskripsi daftar proyek",
  case_studies_list_text_5: "Teks sebelum jumlah proyek",
  case_studies_list_text_6: "Teks setelah jumlah proyek",
  case_studies_list_text_7: "Label tampilan kartu",
  case_studies_list_text_8: "Label tampilan tabel",
  case_studies_list_text_9: "Label tantangan pada kartu",
  case_studies_list_text_10: "Label solusi pada kartu",
  case_studies_list_text_12: "Teks tombol detail pada kartu",
  case_studies_list_text_13: "Kolom instansi klien",
  case_studies_list_text_14: "Kolom penugasan dan sektor",
  case_studies_list_text_15: "Kolom tantangan dan solusi",
  case_studies_list_text_16: "Kolom capaian utama",
  case_studies_list_text_17: "Kolom aksi",
  case_studies_list_text_18: "Label tantangan pada tabel",
  case_studies_list_text_19: "Label solusi pada tabel",
  case_studies_list_text_20: "Teks tombol detail pada tabel",
  metrics_text_2: "Judul capaian proyek",
  metrics_text_3: "Lanjutan judul capaian proyek",
  metrics_text_4: "Deskripsi capaian proyek",
  testimonials_text_2: "Judul testimoni",
  testimonials_text_3: "Lanjutan judul testimoni",
  testimonials_text_4: "Deskripsi testimoni",
  portfolio_cta_text_2: "Judul ajakan konsultasi",
  portfolio_cta_text_3: "Deskripsi ajakan konsultasi",
  portfolio_cta_href_4: "Tujuan tombol konsultasi",
  portfolio_cta_text_5: "Teks tombol konsultasi",
  portfolio_cta_href_6: "Tujuan tombol kedua",
  portfolio_cta_text_7: "Teks tombol kedua",
};
const collectionLabels: Record<string, string> = {
  value: "Nilai capaian",
  label: "Nama capaian",
  description: "Penjelasan capaian",
  quote: "Isi testimoni",
  name: "Nama / jabatan pemberi testimoni",
  company: "Instansi / perusahaan",
};

function PortfolioField({
  id,
  label,
  example,
  multiline = false,
  fullWidth = false,
  required = false,
  value,
  onChange,
}: {
  id: string;
  label: string;
  example?: string;
  multiline?: boolean;
  fullWidth?: boolean;
  required?: boolean;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const exampleId = example ? `${id}-example` : undefined;
  const props = {
    id,
    value,
    onChange,
    fieldSize: "sm" as const,
    maxLength: 8000,
    className: "mt-auto block",
    "aria-describedby": exampleId,
  };

  return (
    <div className={`flex min-w-0 flex-col ${fullWidth ? "col-span-full" : ""}`}>
      <div className="mb-1.5">
        <FieldLabel htmlFor={id} fieldSize="sm" required={required} className="mb-0">
          {label}
        </FieldLabel>
        {example && (
          <p id={exampleId} className="mt-1 text-xs leading-relaxed break-words text-slate-600 dark:text-slate-300">
            Contoh: {example}
          </p>
        )}
      </div>
      {multiline ? <Textarea {...props} rows={3} /> : <Input {...props} required={required} />}
    </div>
  );
}

export default function PortfolioSectionFields({
  sectionKey,
  data,
  onChange,
}: {
  sectionKey: string;
  data: PublicPageContent;
  onChange: (next: PublicPageContent) => void;
}) {
  const section = definition.sections.find((item) => item.key === sectionKey);
  if (!section) return null;
  const fields = section.fields
    .filter((field) => !field.hidden)
    .map((field) => ({
      ...field,
      multiline: field.kind === "textarea" && !shortCopyFields.has(field.key),
    }));
  const rows: (typeof fields)[] = [];
  for (const field of fields) {
    const previous = rows.at(-1);
    if (!field.multiline && previous?.length === 1 && !previous[0].multiline) previous.push(field);
    else rows.push([field]);
  }
  const collection = (key: string, rows: ContentRecord[]) =>
    onChange({ ...data, collections: { ...data.collections, [key]: rows } });
  return (
    <div className="space-y-7">
      <div className="space-y-5">
        {rows.map((row) => (
          <div key={row[0].key} className={fieldGrid}>
            {row.map((field) => (
              <PortfolioField
                key={field.key}
                id={`portfolio-field-${field.key}`}
                label={labels[field.key] || field.label}
                example={
                  field.kind !== "link" || sectionKey === "portfolio-cta-heading"
                    ? definition.texts[field.key]
                    : undefined
                }
                multiline={field.multiline}
                fullWidth={row.length === 1}
                required={field.kind === "link"}
                value={data.texts[field.key]}
                onChange={(event) => onChange({ ...data, texts: { ...data.texts, [field.key]: event.target.value } })}
              />
            ))}
          </div>
        ))}
      </div>
      {Object.entries(definition.collections)
        .filter(([, schema]) => schema.section === sectionKey)
        .map(([key, schema]) => (
          <section
            key={key}
            aria-label={schema.title}
            className="space-y-4 border-t border-slate-200 pt-6 dark:border-white/10"
          >
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{schema.title}</h3>
            {data.collections[key].length === 0 && (
              <p className="text-xs leading-relaxed text-slate-500">
                Belum ada item. Tambahkan untuk ditampilkan di website.
              </p>
            )}
            {data.collections[key].map((item, index) => (
              <div key={index} className="min-w-0 rounded-xl border border-slate-200 p-4 dark:border-white/10">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">Item {index + 1}</h4>
                  <div className="flex gap-1">
                    {[-1, 1].map((direction) => (
                      <button
                        key={direction}
                        type="button"
                        aria-label={`Pindahkan item ${index + 1} ke ${direction < 0 ? "atas" : "bawah"}`}
                        disabled={index + direction < 0 || index + direction >= data.collections[key].length}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-white/10"
                        onClick={() => {
                          const rows = [...data.collections[key]];
                          [rows[index], rows[index + direction]] = [rows[index + direction], rows[index]];
                          collection(key, rows);
                        }}
                      >
                        {direction < 0 ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
                      </button>
                    ))}
                    <button
                      type="button"
                      aria-label={`Hapus item ${index + 1}`}
                      onClick={() =>
                        collection(
                          key,
                          data.collections[key].filter((_, i) => i !== index)
                        )
                      }
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
                <div className={fieldGrid}>
                  {Object.keys(schema.items[0])
                    .filter((field) => field !== "id")
                    .map((field) => {
                      const multiline = field === "description" || field === "quote";
                      return (
                        <PortfolioField
                          key={field}
                          id={`portfolio-${key}-${index}-${field}`}
                          label={collectionLabels[field] || field}
                          multiline={multiline}
                          fullWidth={multiline}
                          value={String(item[field])}
                          onChange={(event) =>
                            collection(
                              key,
                              data.collections[key].map((row, i) =>
                                i === index ? { ...row, [field]: event.target.value } : row
                              )
                            )
                          }
                        />
                      );
                    })}
                </div>
              </div>
            ))}
            <button
              type="button"
              disabled={data.collections[key].length >= 100}
              onClick={() =>
                collection(key, [
                  ...data.collections[key],
                  Object.fromEntries(
                    Object.keys(schema.items[0]).map((field) => [field, field === "id" ? crypto.randomUUID() : ""])
                  ),
                ])
              }
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-orange-200 px-4 py-2 text-xs font-semibold text-accent disabled:opacity-40 dark:border-orange-500/30 dark:text-orange-300"
            >
              <Plus className="size-4" /> Tambah {schema.title}
            </button>
          </section>
        ))}
    </div>
  );
}
