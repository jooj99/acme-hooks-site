"use server";

import {
  type PlanSettings,
  type PlanSettingsErrors,
  savePlanSettings,
  validatePlanSettings,
} from "@/lib/plan-settings";
import { requireSession } from "@/lib/session";

export type PlanSettingsState = {
  values: PlanSettings;
  errors: PlanSettingsErrors;
  saved: boolean;
};

export async function updatePlanSettings(
  _previous: PlanSettingsState,
  form: FormData,
): Promise<PlanSettingsState> {
  await requireSession();

  const values = {
    channel: String(form.get("channel") ?? ""),
    extra: String(form.get("extra") ?? "").trim(),
  };
  const errors = validatePlanSettings(values);

  if (Object.keys(errors).length > 0) {
    return { values, errors, saved: false };
  }

  await savePlanSettings(values);
  return { values, errors: {}, saved: true };
}
