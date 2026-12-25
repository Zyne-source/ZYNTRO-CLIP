import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { hashLicenseKey } from "@/lib/license";
import { createLicenseSession, COOKIE_NAME } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawKey = typeof body.licenseKey === "string" ? body.licenseKey : "";
    const deviceId = typeof body.deviceId === "string" ? body.deviceId : "";

    if (rawKey.trim().length < 8 || rawKey.length > 128) {
      return NextResponse.json({ error: "License key tidak valid." }, { status: 400 });
    }
    if (!/^[a-zA-Z0-9-]{16,100}$/.test(deviceId)) {
      return NextResponse.json({ error: "Identitas perangkat tidak valid." }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin.rpc("activate_zyntro_license", {
      p_key_hash: hashLicenseKey(rawKey),
      p_device_id: deviceId
    });

    if (error) {
      console.error("License activation RPC failed:", error.message);
      return NextResponse.json({ error: "Layanan aktivasi belum siap. Coba lagi nanti." }, { status: 503 });
    }

    const result = data as { ok?: boolean; code?: string; license_id?: string; plan?: string } | null;
    if (!result?.ok || !result.license_id || !result.plan) {
      const messages: Record<string, string> = {
        invalid: "License key tidak ditemukan.",
        inactive: "License key sudah dinonaktifkan.",
        expired: "Masa aktif license key sudah berakhir.",
        device_limit: "Batas perangkat untuk license key ini sudah tercapai."
      };
      return NextResponse.json({ error: messages[result?.code ?? ""] ?? "Aktivasi gagal." }, { status: 403 });
    }

    const token = await createLicenseSession({
      licenseId: result.license_id,
      deviceId,
      plan: result.plan
    });

    const response = NextResponse.json({ ok: true, redirectTo: "/dashboard" });
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 12
    });
    return response;
  } catch (error) {
    console.error("Activation request failed:", error);
    return NextResponse.json({ error: "Permintaan aktivasi tidak dapat diproses." }, { status: 400 });
  }
}
