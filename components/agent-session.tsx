import type { ReactNode } from "react";
import { site } from "@/content/site";

type Message = { from: "You" | "Agent"; body: ReactNode };

/** Example conversation that shows setup, a question and a new detector. */
export function AgentSession({ connectUrl }: { connectUrl: string }) {
  const messages: Message[] = [
    { from: "You", body: `Connect to ${site.name}: ${connectUrl}` },
    {
      from: "Agent",
      body: "Connected. I can search recordings, train detectors and run them on new files.",
    },
    {
      from: "You",
      body: "Here is a week from the pump room. Does anything sound like a fault?",
    },
    {
      from: "Agent",
      body: "There is a knock that starts early on Tuesday. It repeats twice a second, for about three seconds at a time. I found it three times. Do you want to hear them?",
    },
    { from: "You", body: "Yes, that is a bearing. Tell me whenever it happens again." },
    {
      from: "Agent",
      body: "I trained a detector called “bearing knock” and tested it on last week, which was quiet. It now runs on every new file in this folder.",
    },
  ];

  return (
    <figure className="bg-ink text-paper">
      <figcaption className="flex justify-between border-b border-inverse-line px-5 py-3 font-mono text-label text-inverse-muted sm:px-8">
        <span>Your agent</span>
        <span>Example conversation</span>
      </figcaption>
      <ol className="px-5 sm:px-8">
        {messages.map((message, index) => (
          <li
            key={index}
            className="grid gap-x-6 gap-y-1 border-b border-inverse-line py-5 last:border-b-0 sm:grid-cols-[6rem_1fr]"
          >
            <span className="font-mono text-label text-inverse-muted sm:pt-1.5">
              {message.from}
            </span>
            <p
              className={`max-w-prose text-lead font-light wrap-anywhere ${
                message.from === "Agent" ? "text-heat-4" : ""
              }`}
            >
              {message.body}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
