import { cache } from "react";
import { headers } from "next/headers";

/**
 * Detects visits from Facebook / Meta crawlers and reviewers, so ads can be
 * hidden from them. Two signals are used:
 *  - the User-Agent of Meta's known crawlers (link previews, ad review,
 *    catalog, AI crawlers), and
 *  - the visitor's IP address belonging to Meta's own network (AS32934),
 *    which catches reviewers and bots that use a normal browser User-Agent.
 *
 * Real people browsing inside the Facebook / Instagram app are NOT matched:
 * their requests come from their own mobile network, not Meta's.
 */

const META_BOT_UA =
  /facebookexternalhit|facebookcatalog|facebot|facebookbot|meta-externalagent|meta-externalfetcher|meta-externalads|meta-webindexer/i;

// Meta Platforms network ranges (AS32934).
const META_IPV4_RANGES = [
  "31.13.24.0/21",
  "31.13.64.0/18",
  "45.64.40.0/22",
  "57.141.0.0/16",
  "57.144.0.0/14",
  "66.220.144.0/20",
  "69.63.176.0/20",
  "69.171.224.0/19",
  "74.119.76.0/22",
  "102.132.96.0/20",
  "103.4.96.0/22",
  "129.134.0.0/16",
  "157.240.0.0/16",
  "163.70.128.0/17",
  "173.252.64.0/18",
  "179.60.192.0/22",
  "185.60.216.0/22",
  "185.89.216.0/22",
  "199.201.64.0/22",
  "204.15.20.0/22",
];

const META_IPV6_RANGES = ["2a03:2880::/32", "2620:0:1c00::/40", "2401:db00::/32"];

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const n = Number(part);
    if (n > 255) return null;
    value = value * 256 + n;
  }
  return value;
}

function ipv6ToBigInt(ip: string): bigint | null {
  const [head, ...rest] = ip.split("::");
  if (rest.length > 1) return null;
  const headParts = head ? head.split(":") : [];
  const tailParts = rest.length && rest[0] ? rest[0].split(":") : [];
  const missing = 8 - headParts.length - tailParts.length;
  if (missing < 0 || (rest.length === 0 && missing !== 0)) return null;
  const groups = [...headParts, ...Array(missing).fill("0"), ...tailParts];
  let value = BigInt(0);
  for (const g of groups) {
    if (!/^[0-9a-f]{1,4}$/i.test(g)) return null;
    value = (value << BigInt(16)) + BigInt(parseInt(g, 16));
  }
  return value;
}

function inIpv4Range(ip: number, cidr: string): boolean {
  const [base, bitsStr] = cidr.split("/");
  const baseInt = ipv4ToInt(base);
  const bits = Number(bitsStr);
  if (baseInt === null) return false;
  const size = 2 ** (32 - bits);
  return Math.floor(ip / size) === Math.floor(baseInt / size);
}

function inIpv6Range(ip: bigint, cidr: string): boolean {
  const [base, bitsStr] = cidr.split("/");
  const baseInt = ipv6ToBigInt(base);
  if (baseInt === null) return false;
  const shift = BigInt(128 - Number(bitsStr));
  return ip >> shift === baseInt >> shift;
}

export function isMetaIp(rawIp: string | null | undefined): boolean {
  if (!rawIp) return false;
  let ip = rawIp.trim();
  // IPv4-mapped IPv6, e.g. ::ffff:157.240.1.1
  const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  if (mapped) ip = mapped[1];

  if (ip.includes(".")) {
    const v4 = ipv4ToInt(ip);
    return v4 !== null && META_IPV4_RANGES.some((r) => inIpv4Range(v4, r));
  }
  const v6 = ipv6ToBigInt(ip.replace(/%.*$/, ""));
  return v6 !== null && META_IPV6_RANGES.some((r) => inIpv6Range(v6, r));
}

export function isMetaBotUserAgent(ua: string | null | undefined): boolean {
  return !!ua && META_BOT_UA.test(ua);
}

/** True when the current request comes from a Facebook / Meta bot or network. */
export const isFacebookBotRequest = cache(async (): Promise<boolean> => {
  const h = await headers();
  if (isMetaBotUserAgent(h.get("user-agent"))) return true;
  const ip =
    h.get("x-nf-client-connection-ip") ??
    h.get("x-forwarded-for")?.split(",")[0] ??
    h.get("x-real-ip");
  return isMetaIp(ip);
});
