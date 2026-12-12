import { cookies } from "next/headers";
import { verifySessionToken, SESSION_COOKIE_NAME } from "./token";

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifySessionToken(token);
}

export { createSessionToken, checkCredentials, SESSION_COOKIE_NAME } from "./token";
