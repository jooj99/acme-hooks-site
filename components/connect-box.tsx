"use client";

import { useState } from "react";
import { site } from "@/content/site";

/** One line to paste into an agent, with a copy button. */
export function ConnectBox({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const line = `Connect to ${site.name}: ${url}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(line);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access was refused. The line is still there to select.
    }
  }

  return (
    <div>
      <div className="flex items-stretch border border-ink bg-paper text-ink">
        <p className="min-w-0 flex-1 px-4 py-3.5 text-small wrap-anywhere select-all">{line}</p>
        <button
          type="button"
          onClick={copy}
          className="w-24 shrink-0 bg-ink text-small font-medium text-paper hover:bg-signal"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <p className="mt-3 text-small text-muted">Paste it into the agent you already use.</p>
    </div>
  );
}
