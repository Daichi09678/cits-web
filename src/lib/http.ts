import { NextResponse } from "next/server";

type ParsedBody<T> = { ok: true; body: T } | { ok: false; response: NextResponse };

/**
 * Membaca body JSON secara aman.
 *
 * Body yang rusak/kosong harus dijawab 400 (bukan 500), karena itu kesalahan
 * pemanggil — bukan kesalahan server.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- dynamic JSON payload validated by each route handler
export async function readJsonBody<T = any>(req: Request): Promise<ParsedBody<T>> {
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object") {
      return { ok: false, response: badRequest("Body permintaan harus berupa objek atau array JSON.") };
    }
    return { ok: true, body: body as T };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: "Format permintaan tidak valid (JSON rusak)." },
        { status: 400 }
      ),
    };
  }
}

/** Respons 400 standar. */
export function badRequest(message: string) {
  return NextResponse.json({ success: false, message }, { status: 400 });
}

/** Respons 404 standar. */
export function notFound(message = "Data tidak ditemukan.") {
  return NextResponse.json({ success: false, message }, { status: 404 });
}

/** Validasi daftar field string wajib; mengembalikan nama field yang kosong. */
export function missingStringFields(body: unknown, fields: string[]): string[] {
  if (!body || typeof body !== "object" || Array.isArray(body)) return fields;
  const record = body as Record<string, unknown>;
  return fields.filter((key) => typeof record[key] !== "string" || !record[key].trim());
}
