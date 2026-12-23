import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/session";

export const alertChannels = [
  { value: "email", label: "Email" },
  { value: "slack", label: "Slack" },
  { value: "pagerduty", label: "PagerDuty" },
] as const;

export type AlertSettings = {
  channel: string;
  /** Failed attempts before the team is alerted. */
  threshold: string;
};

export type AlertSettingsErrors = Partial<Record<keyof AlertSettings, string>>;

const settingsCookie = "acme_alert_settings";
const defaults: AlertSettings = { channel: "email", threshold: "2" };

export function validateAlertSettings({ channel, threshold }: AlertSettings): AlertSettingsErrors {
  const errors: AlertSettingsErrors = {};

  if (!alertChannels.some((option) => option.value === channel)) {
    errors.channel = "Choose where to send alerts.";
  }
  if (!/^[1-7]$/.test(threshold)) {
    errors.threshold = "Enter a whole number from 1 to 7.";
  }

  return errors;
}

/** Settings live in a cookie, because the demo workspace has no database. */
export async function getAlertSettings(): Promise<AlertSettings> {
  const params = new URLSearchParams((await cookies()).get(settingsCookie)?.value);
  const settings = {
    channel: params.get("channel") ?? "",
    threshold: params.get("threshold") ?? "",
  };

  return Object.keys(validateAlertSettings(settings)).length === 0 ? settings : defaults;
}

export async function saveAlertSettings(settings: AlertSettings) {
  (await cookies()).set(settingsCookie, new URLSearchParams(settings).toString(), cookieOptions);
}
