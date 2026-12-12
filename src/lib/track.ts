import { randomUUID } from "crypto";
import { UAParser } from "ua-parser-js";
import geoip from "geoip-lite";
import { db } from "./db";
import { visits } from "./schema";
import type { Locale } from "./i18n";

export const VISITOR_COOKIE = "visitor_id";

export function extractIp(forwardedFor: string | null, realIp: string | null): string {
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  if (realIp) return realIp.trim();
  return "127.0.0.1";
}

export function newVisitorId(): string {
  return randomUUID();
}

export async function recordVisit(opts: {
  visitorId: string;
  path: string;
  locale: Locale;
  ip: string;
  userAgent: string;
  referrer: string | null;
}) {
  const parser = new UAParser(opts.userAgent);
  const browser = parser.getBrowser().name || "Unknown";
  const os = parser.getOS().name || "Unknown";
  const deviceType = parser.getDevice().type || "desktop";
  const geo = geoip.lookup(opts.ip);
  const country = geo?.country || "Unknown";

  await db.insert(visits).values({
    visitorId: opts.visitorId,
    path: opts.path,
    locale: opts.locale,
    ip: opts.ip,
    country,
    browser,
    os,
    deviceType,
    referrer: opts.referrer,
  });
}
