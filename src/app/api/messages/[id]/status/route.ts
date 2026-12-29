import { requireAdmin } from "@/lib/apiAuth";
import { NextResponse } from "next/server";
import { DbRepo } from "@/lib/db";
import type { ContactMessage, DealStage } from "@/types/schema";

const VALID_STATUSES: readonly ContactMessage["status"][] = ["unread", "read", "replied"];
const VALID_DEAL_STAGES: readonly DealStage[] = ["baru", "diskusi", "proses", "kesepakatan", "selesai", "batal"];

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(req, "contact");
  if (denied) return denied;
  try {
    const { id } = await context.params;

    let body: { status?: unknown; dealStage?: unknown; dealNotes?: unknown } | null;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Format permintaan tidak valid (JSON rusak)." },
        { status: 400 }
      );
    }

    const status = body?.status;
    const dealStage = body?.dealStage;
    const dealNotes = body?.dealNotes;
    if (!status && !dealStage) {
      return NextResponse.json(
        { success: false, message: "Tidak ada perubahan: isi status atau dealStage." },
        { status: 400 }
      );
    }

    // Validate the whole change before writing either field.
    const validStatus =
      status === undefined
        ? undefined
        : typeof status === "string" && VALID_STATUSES.includes(status as ContactMessage["status"])
          ? (status as ContactMessage["status"])
          : null;
    if (validStatus === null) {
      return NextResponse.json({ success: false, message: "Invalid status" }, { status: 400 });
    }
    const validDealStage =
      dealStage === undefined
        ? undefined
        : typeof dealStage === "string" && VALID_DEAL_STAGES.includes(dealStage as DealStage)
          ? (dealStage as DealStage)
          : null;
    if (validDealStage === null) {
      return NextResponse.json({ success: false, message: "Invalid deal stage" }, { status: 400 });
    }
    if (dealNotes !== undefined && typeof dealNotes !== "string") {
      return NextResponse.json({ success: false, message: "Catatan harus berupa teks." }, { status: 400 });
    }

    const exists = (await DbRepo.getMessages()).some((m) => m.id === id);
    if (!exists) {
      return NextResponse.json({ success: false, message: "Pesan tidak ditemukan." }, { status: 404 });
    }

    if (validStatus) {
      await DbRepo.updateMessageStatus(id, validStatus);
    }

    if (validDealStage) {
      await DbRepo.updateMessageStage(id, validDealStage, dealNotes);
    }

    return NextResponse.json({
      success: true,
      message: `Status/tahap pesan berhasil diperbarui`,
    });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Terjadi kesalahan pada server.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
