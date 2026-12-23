"use server";

import { redirect } from "next/navigation";
import { endSession, startDemoSession } from "@/lib/session";

export async function logInToDemo() {
  await startDemoSession();
  redirect("/app");
}

export async function logOut() {
  await endSession();
  redirect("/login");
}
