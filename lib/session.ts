import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const sessionCookie = "wako_session";
const demoSession = "demo";

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 8,
} as const;

/**
 * Starts a session for the shared demo workspace. There are no accounts yet, so
 * the value is a fixed marker and proves nothing about who the visitor is. Use
 * a signed or server-stored session before putting real data behind /app.
 */
export async function startDemoSession() {
  (await cookies()).set(sessionCookie, demoSession, cookieOptions);
}

export async function endSession() {
  (await cookies()).delete(sessionCookie);
}

/** Redirects to /login without a session. Call it in every /app page and action. */
export async function requireSession() {
  if ((await cookies()).get(sessionCookie)?.value !== demoSession) {
    redirect("/login");
  }
}
