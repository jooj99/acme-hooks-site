"use client";

import { useState } from "react";

/** Copies `text`. For use on a petrol background. */
export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access was refused. The text is still there to select.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 rounded-control border border-petrol-line px-3 py-1.5 text-code hover:border-paper"
    >
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
