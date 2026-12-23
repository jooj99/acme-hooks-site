"use server";

import {
  type AlertSettings,
  type AlertSettingsErrors,
  saveAlertSettings,
  validateAlertSettings,
} from "@/lib/alert-settings";
import { requireSession } from "@/lib/session";

export type AlertSettingsState = {
  values: AlertSettings;
  errors: AlertSettingsErrors;
  saved: boolean;
};

export async function updateAlertSettings(
  _previous: AlertSettingsState,
  form: FormData,
): Promise<AlertSettingsState> {
  await requireSession();

  const values = {
    channel: String(form.get("channel") ?? ""),
    threshold: String(form.get("threshold") ?? "").trim(),
  };
  const errors = validateAlertSettings(values);

  if (Object.keys(errors).length > 0) {
    return { values, errors, saved: false };
  }

  await saveAlertSettings(values);
  return { values, errors: {}, saved: true };
}
