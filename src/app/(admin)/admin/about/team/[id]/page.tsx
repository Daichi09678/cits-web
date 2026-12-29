"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { BackOfficeButton as Button } from "@/components/ui/Button";
import TeamDialog, { teamButton, teamSecondary } from "@/components/admin/team/TeamDialog";
import TeamMemberEditor from "@/components/admin/team/TeamMemberEditor";
import { TeamPhoto, TeamStatus } from "@/components/admin/team/TeamMemberDisplay";
import { useAdminAuth } from "@/lib/auth";
import { canPerformAction } from "@/lib/internalAccess";
import { citsApi } from "@/lib/api";
import { announceTeamUpdate, useTeamMembers } from "@/lib/teamClient";
import { isTeamMemberListedOnAbout, type TeamMemberInput } from "@/lib/team";

export default function AdminTeamMemberDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const memberId = typeof params?.id === "string" ? decodeURIComponent(params.id) : "";
  const { session } = useAdminAuth();
  const canEdit = canPerformAction(session?.user, "team", "edit");
  const canDelete = canPerformAction(session?.user, "team", "delete");
  const { members, setMembers, loading, error, reload } = useTeamMembers(true);
  const member = members.find((item) => item.id === memberId) ?? null;

  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mutationError, setMutationError] = useState("");
  const [success, setSuccess] = useState("");
  const titleId = useId();
  const opener = useRef<HTMLElement | null>(null);

  const rememberOpener = () => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setMutationError("");
    setSuccess("");
  };

  const closeDialogs = () => {
    if (saving) return;
    setEditing(false);
    setConfirmDelete(false);
    setMutationError("");
    requestAnimationFrame(() => opener.current?.focus());
  };

  async function save(value: TeamMemberInput, id?: string) {
    if (!id) return;
    const saved = await citsApi.updateTeamMember(id, value);
    setMembers((current) => [...current.filter((item) => item.id !== saved.id), saved]);
    setSuccess("Perubahan anggota tim berhasil disimpan.");
    closeDialogs();
    announceTeamUpdate();
  }

  return (
    <div className="min-w-0 text-slate-900 dark:text-white">
      <section
        aria-labelledby="team-detail-heading"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-white/10 dark:bg-[#151528]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-5 py-5 sm:px-6 dark:border-white/10">
          <div className="space-y-2">
            <Link
              href="/admin/about/team"
              className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#F45100] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F45100] dark:text-slate-300 dark:hover:text-orange-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Daftar Anggota
            </Link>
            <div className="border-l-4 border-[#F45100] pl-4">
              <h2 id="team-detail-heading" className="text-lg font-bold">
                Detail Profil Anggota Tim
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Tinjau informasi lengkap profil anggota sebelum mengubah atau memublikasikannya.
              </p>
            </div>
          </div>

          {member && (
            <div className="flex flex-wrap items-center gap-2">
              {canEdit && (
                <Button
                  variant="unstyled"
                  size="none"
                  type="button"
                  onClick={() => {
                    rememberOpener();
                    setEditing(true);
                  }}
                  className={teamSecondary + " px-4"}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  Edit Profil
                </Button>
              )}
              {canDelete && (
                <Button
                  variant="unstyled"
                  size="none"
                  type="button"
                  onClick={() => {
                    rememberOpener();
                    setConfirmDelete(true);
                  }}
                  className={
                    teamButton +
                    " border border-red-200 px-4 text-red-600 hover:bg-red-50 dark:border-red-500/30 dark:text-red-300 dark:hover:bg-red-950/30"
                  }
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  Hapus
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="p-5 sm:p-6">
          {success && (
            <p
              role="status"
              className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800 dark:bg-green-950/30 dark:text-green-200"
            >
              {success}
            </p>
          )}
          {!confirmDelete && mutationError && (
            <p role="alert" className="mb-5 text-sm text-red-700 dark:text-red-300">
              {mutationError}
            </p>
          )}
          {error ? (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/30 dark:text-red-200"
            >
              <p>{error}</p>
              <Button
                variant="unstyled"
                size="none"
                type="button"
                onClick={() => void reload()}
                className={teamSecondary}
              >
                Coba lagi
              </Button>
            </div>
          ) : loading ? (
            <p role="status" aria-busy="true" className="py-16 text-center text-sm text-slate-600 dark:text-slate-300">
              Memuat detail anggota tim...
            </p>
          ) : !member ? (
            <div className="rounded-xl border border-dashed border-slate-200 px-6 py-14 text-center dark:border-white/10">
              <h3 className="text-base font-semibold">Anggota tim tidak ditemukan</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Profil mungkin sudah dihapus atau tautan tidak valid.
              </p>
              <Link href="/admin/about/team" className={teamSecondary + " mt-5 inline-flex"}>
                Kembali ke Daftar Anggota
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50/60 p-5 sm:flex-row sm:items-center dark:border-white/10 dark:bg-white/[0.02]">
                <TeamPhoto member={member} large />
                <div className="min-w-0 flex-1 space-y-2 [overflow-wrap:anywhere]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h3>
                    {member.isDemo && (
                      <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200">
                        Data contoh
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-[#B83C05] dark:text-orange-300">{member.position}</p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-slate-600 dark:text-slate-300">
                    <TeamStatus active={member.isActive !== false} />
                    <span>Urutan tampil: {member.displayOrder ?? 0}</span>
                    <span>
                      Publikasi:{" "}
                      {member.isActive !== false && isTeamMemberListedOnAbout(member)
                        ? "Tampil di website publik"
                        : "Disembunyikan dari publik"}
                    </span>
                  </div>
                </div>
              </div>

              <dl className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Tim / Divisi
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-slate-900 dark:text-white">
                    {member.teamName?.trim() || "Belum diatur"}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Fokus Layanan
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-slate-900 dark:text-white">
                    {member.serviceFocus?.trim() || "Belum diisi"}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Ketersediaan
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-slate-900 dark:text-white">
                    {member.availability?.trim() || "Belum diisi"}
                  </dd>
                </div>
              </dl>

              <div className="rounded-xl border border-slate-200 p-5 dark:border-white/10">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Tentang Anggota</h4>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {member.description?.trim() || "Deskripsi profil belum diisi."}
                </p>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-5 dark:border-white/10">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Bidang Keahlian</h4>
                  {member.expertise && member.expertise.filter((item) => item.trim()).length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {member.expertise
                        .filter((item) => item.trim())
                        .map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Belum ada bidang keahlian.</p>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 p-5 dark:border-white/10">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Peran dalam Proyek</h4>
                  {member.projectRoles && member.projectRoles.filter((item) => item.trim()).length > 0 ? (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
                      {member.projectRoles
                        .filter((item) => item.trim())
                        .map((role, index) => (
                          <li key={`${index}-${role}`}>{role}</li>
                        ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Belum ada peran proyek yang dicatat.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {editing && member && (
        <TeamMemberEditor
          initial={{ ...member }}
          members={members}
          titleId={titleId}
          onSave={save}
          onClose={closeDialogs}
        />
      )}

      {confirmDelete && member && (
        <TeamDialog title="Hapus Anggota Tim?" titleId={titleId} busy={saving} onClose={closeDialogs}>
          <div className="p-6">
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-white">{member.name}</strong> akan dihapus dari
              daftar tim dan tidak lagi tampil di website.
            </p>
            {mutationError && (
              <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-300">
                {mutationError}
              </p>
            )}
          </div>
          <footer className="flex shrink-0 justify-end gap-3 border-t border-slate-200 px-6 py-4 dark:border-white/10">
            <Button
              variant="unstyled"
              size="none"
              autoFocus
              type="button"
              onClick={closeDialogs}
              disabled={saving}
              className={teamSecondary}
            >
              Batal
            </Button>
            <Button
              variant="unstyled"
              size="none"
              type="button"
              disabled={saving}
              className={teamButton + " bg-red-600 text-white hover:bg-red-700"}
              onClick={async () => {
                setSaving(true);
                setMutationError("");
                try {
                  await citsApi.deleteTeamMember(member.id);
                  setMembers((current) => current.filter((item) => item.id !== member.id));
                  announceTeamUpdate();
                  router.push("/admin/about/team");
                } catch (cause) {
                  setMutationError(cause instanceof Error ? cause.message : "Anggota tim belum terhapus.");
                } finally {
                  setSaving(false);
                }
              }}
            >
              {saving ? "Menghapus..." : "Hapus Anggota"}
            </Button>
          </footer>
        </TeamDialog>
      )}
    </div>
  );
}
