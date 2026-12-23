"use server";

import {
  type DetectorSettings,
  type DetectorSettingsErrors,
  saveDetectorSettings,
  validateDetectorSettings,
} from "@/lib/detector-settings";
import { requireSession } from "@/lib/session";

export type DetectorSettingsState = {
  values: DetectorSettings;
  errors: DetectorSettingsErrors;
  saved: boolean;
};

export async function updateDetectorSettings(
  _previous: DetectorSettingsState,
  form: FormData,
): Promise<DetectorSettingsState> {
  await requireSession();

  const values = {
    channel: String(form.get("channel") ?? ""),
    threshold: String(form.get("threshold") ?? "").trim(),
  };
  const errors = validateDetectorSettings(values);

  if (Object.keys(errors).length > 0) {
    return { values, errors, saved: false };
  }

  await saveDetectorSettings(values);
  return { values, errors: {}, saved: true };
}
