import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/session";

export const resultChannels = [
  { value: "email", label: "Email" },
  { value: "slack", label: "Slack" },
  { value: "webhook", label: "Webhook" },
] as const;

export type DetectorSettings = {
  channel: string;
  /** Minimum confidence, in percent, before a sound is reported. */
  threshold: string;
};

export type DetectorSettingsErrors = Partial<Record<keyof DetectorSettings, string>>;

const settingsCookie = "wako_detector_settings";
const defaults: DetectorSettings = { channel: "email", threshold: "80" };

export function validateDetectorSettings({ channel, threshold }: DetectorSettings): DetectorSettingsErrors {
  const errors: DetectorSettingsErrors = {};

  if (!resultChannels.some((option) => option.value === channel)) {
    errors.channel = "Choose where to send results.";
  }
  if (!/^[5-9]\d$/.test(threshold)) {
    errors.threshold = "Enter a whole number from 50 to 99.";
  }

  return errors;
}

/** Settings live in a cookie, because the demo workspace has no database. */
export async function getDetectorSettings(): Promise<DetectorSettings> {
  const params = new URLSearchParams((await cookies()).get(settingsCookie)?.value);
  const settings = {
    channel: params.get("channel") ?? "",
    threshold: params.get("threshold") ?? "",
  };

  return Object.keys(validateDetectorSettings(settings)).length === 0 ? settings : defaults;
}

export async function saveDetectorSettings(settings: DetectorSettings) {
  (await cookies()).set(settingsCookie, new URLSearchParams(settings).toString(), cookieOptions);
}
