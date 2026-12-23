import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/session";

export const sheetChannels = [
  { value: "email", label: "Email" },
  { value: "text", label: "Text message" },
  { value: "printer", label: "Kitchen printer" },
] as const;

export type PlanSettings = {
  channel: string;
  /** Percent to bake on top of the forecast. */
  extra: string;
};

export type PlanSettingsErrors = Partial<Record<keyof PlanSettings, string>>;

const settingsCookie = "wako_plan_settings";
const defaults: PlanSettings = { channel: "email", extra: "5" };

export function validatePlanSettings({ channel, extra }: PlanSettings): PlanSettingsErrors {
  const errors: PlanSettingsErrors = {};

  if (!sheetChannels.some((option) => option.value === channel)) {
    errors.channel = "Choose where to send the bake sheet.";
  }
  if (!/^([12]?\d|30)$/.test(extra)) {
    errors.extra = "Enter a whole number from 0 to 30.";
  }

  return errors;
}

/** Settings live in a cookie, because the demo workspace has no database. */
export async function getPlanSettings(): Promise<PlanSettings> {
  const params = new URLSearchParams((await cookies()).get(settingsCookie)?.value);
  const settings = {
    channel: params.get("channel") ?? "",
    extra: params.get("extra") ?? "",
  };

  return Object.keys(validatePlanSettings(settings)).length === 0 ? settings : defaults;
}

export async function savePlanSettings(settings: PlanSettings) {
  (await cookies()).set(settingsCookie, new URLSearchParams(settings).toString(), cookieOptions);
}
