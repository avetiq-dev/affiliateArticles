import { NextRequest, NextResponse } from "next/server";
import { extractIp, VISITOR_COOKIE } from "@/lib/track";
import { getAdById } from "@/lib/ads";
import { recordAdClick } from "@/lib/adClicks";
import { isFacebookBotRequest } from "@/lib/facebookBot";

function cleanPath(value: unknown): string | null {
  if (typeof value !== "string" || !value) return null;
  try {
    const url = new URL(value);
    return url.pathname.slice(0, 300);
  } catch {
    return value.startsWith("/") ? value.slice(0, 300) : null;
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const adId = typeof body?.adId === "string" ? body.adId : "";
  if (!adId) return NextResponse.json({ error: "Missing adId" }, { status: 400 });

  // Bot traffic is never counted.
  if (await isFacebookBotRequest()) return NextResponse.json({ ok: true, skipped: true });

  const ad = await getAdById(adId);
  if (!ad) return NextResponse.json({ error: "Unknown ad" }, { status: 404 });

  await recordAdClick({
    adId,
    placement: ad.placement,
    visitorId: request.cookies.get(VISITOR_COOKIE)?.value ?? null,
    locale: typeof body?.locale === "string" ? body.locale.slice(0, 5) : null,
    sourcePath: cleanPath(body?.source),
    ip: extractIp(request.headers.get("x-forwarded-for"), request.headers.get("x-real-ip")),
    userAgent: request.headers.get("user-agent") || "",
    inApp: body?.inApp === true,
  });

  return NextResponse.json({ ok: true });
}
