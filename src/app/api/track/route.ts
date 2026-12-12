import { NextRequest, NextResponse } from "next/server";
import { extractIp, newVisitorId, recordVisit, VISITOR_COOKIE } from "@/lib/track";
import { isLocale } from "@/lib/i18n";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const path = typeof body?.path === "string" ? body.path : "/";
  const rawLocale = typeof body?.locale === "string" ? body.locale : "hy";
  const locale = isLocale(rawLocale) ? rawLocale : "hy";

  const ip = extractIp(request.headers.get("x-forwarded-for"), request.headers.get("x-real-ip"));
  const userAgent = request.headers.get("user-agent") || "";
  const referrer = request.headers.get("referer") || null;

  let visitorId = request.cookies.get(VISITOR_COOKIE)?.value;
  let isNewVisitor = false;
  if (!visitorId) {
    visitorId = newVisitorId();
    isNewVisitor = true;
  }

  await recordVisit({ visitorId, path, locale, ip, userAgent, referrer });

  const response = NextResponse.json({ ok: true });
  if (isNewVisitor) {
    response.cookies.set(VISITOR_COOKIE, visitorId, {
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
  }
  return response;
}
