"use client";

import { useActionState } from "react";
import { updateAlertSettings } from "@/app/app/actions";
import { Button } from "@/components/button";
import { controlProps, Field } from "@/components/field";

type AlertSettingsFormProps = {
  settings: { channel: string; threshold: string };
  channels: readonly { value: string; label: string }[];
};

export function AlertSettingsForm({ settings, channels }: AlertSettingsFormProps) {
  const [state, formAction, pending] = useActionState(updateAlertSettings, {
    values: settings,
    errors: {},
    saved: false,
  });
  const { values, errors } = state;

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <Field id="alert-channel" label="Send alerts to" error={errors.channel}>
        {/* React resets the form after an action. The key keeps the submitted option selected. */}
        <select
          key={values.channel}
          {...controlProps("alert-channel", errors.channel)}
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
      <Field id="alert-threshold" label="Failed attempts before alerting" error={errors.threshold}>
        <input
          {...controlProps("alert-threshold", errors.threshold)}
          name="threshold"
          type="number"
          min={1}
          max={7}
          required
          defaultValue={values.threshold}
        />
      </Field>
      <div>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save settings"}
        </Button>
        <p role="status" className="mt-4 text-small text-primary empty:hidden">
          {state.saved && !pending ? "Settings saved." : null}
        </p>
      </div>
    </form>
  );
}
