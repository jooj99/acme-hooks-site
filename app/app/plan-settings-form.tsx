"use client";

import { useActionState } from "react";
import { updatePlanSettings } from "@/app/app/actions";
import { Button } from "@/components/button";
import { controlProps, Field } from "@/components/field";

type PlanSettingsFormProps = {
  settings: { channel: string; extra: string };
  channels: readonly { value: string; label: string }[];
};

export function PlanSettingsForm({ settings, channels }: PlanSettingsFormProps) {
  const [state, formAction, pending] = useActionState(updatePlanSettings, {
    values: settings,
    errors: {},
    saved: false,
  });
  const { values, errors } = state;

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <Field id="plan-channel" label="Send the bake sheet to" error={errors.channel}>
        {/* React resets the form after an action. The key keeps the submitted option selected. */}
        <select
          key={values.channel}
          {...controlProps("plan-channel", errors.channel)}
          name="channel"
          defaultValue={values.channel}
        >
          {channels.map((channel) => (
            <option key={channel.value} value={channel.value}>
              {channel.label}
            </option>
          ))}
        </select>
      </Field>
      <Field id="plan-extra" label="Extra on top of the forecast (%)" error={errors.extra}>
        <input
          {...controlProps("plan-extra", errors.extra)}
          name="extra"
          type="number"
          min={0}
          max={30}
          required
          defaultValue={values.extra}
        />
      </Field>
      <div>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save settings"}
        </Button>
        <p role="status" className="mt-4 text-small font-semibold text-cobalt empty:hidden">
          {state.saved && !pending ? "Settings saved." : null}
        </p>
      </div>
    </form>
  );
}
