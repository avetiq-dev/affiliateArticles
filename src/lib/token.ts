export const SESSION_COOKIE_NAME = "admin_session";

function getSecret(): string {
  return process.env.SESSION_SECRET || "insecure-dev-secret";
}

async function hmacKey(): Promise<CryptoKey> {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function toHex(buffer: ArrayBuffer): string {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function sign(value: string): Promise<string> {
  const key = await hmacKey();
  const enc = new TextEncoder();
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(value));
  return toHex(signature);
}

function base64urlEncode(text: string): string {
  const base64 = btoa(text);
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64urlDecode(encoded: string): string {
  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "===".slice((base64.length + 3) % 4);
  return atob(padded);
}

export async function createSessionToken(username: string): Promise<string> {
  const payload = `${username}.${Date.now()}`;
  const signature = await sign(payload);
  return base64urlEncode(`${payload}.${signature}`);
}

export async function verifySessionToken(token: string): Promise<boolean> {
  try {
    const decoded = base64urlDecode(token);
    const parts = decoded.split(".");
    if (parts.length !== 3) return false;
    const [username, timestamp, signature] = parts;
    const expected = await sign(`${username}.${timestamp}`);
    return signature === expected;
  } catch {
    return false;
  }
}

export function checkCredentials(username: string, password: string): boolean {
  const validUser = process.env.ADMIN_USERNAME || "admin";
  const validPass = process.env.ADMIN_PASSWORD || "admin";
  return username === validUser && password === validPass;
}
