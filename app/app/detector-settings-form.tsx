"use client";

import { useActionState } from "react";
import { updateDetectorSettings } from "@/app/app/actions";
import { Button } from "@/components/button";
import { controlProps, Field } from "@/components/field";

type DetectorSettingsFormProps = {
  settings: { channel: string; threshold: string };
  channels: readonly { value: string; label: string }[];
};

export function DetectorSettingsForm({ settings, channels }: DetectorSettingsFormProps) {
  const [state, formAction, pending] = useActionState(updateDetectorSettings, {
    values: settings,
    errors: {},
    saved: false,
  });
  const { values, errors } = state;

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <Field id="result-channel" label="Send results to" error={errors.channel}>
        {/* React resets the form after an action. The key keeps the submitted option selected. */}
        <select
          key={values.channel}
          {...controlProps("result-channel", errors.channel)}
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
      <Field id="detector-threshold" label="Report sounds above (% confidence)" error={errors.threshold}>
        <input
          {...controlProps("detector-threshold", errors.threshold)}
          name="threshold"
          type="number"
          min={50}
          max={99}
          required
          defaultValue={values.threshold}
        />
      </Field>
      <div>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save settings"}
        </Button>
        <p role="status" className="mt-4 text-small text-signal empty:hidden">
          {state.saved && !pending ? "Settings saved." : null}
        </p>
      </div>
    </form>
  );
}
