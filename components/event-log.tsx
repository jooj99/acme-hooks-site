"use client";

import { useEffect, useState } from "react";

type EventStatus = "delivered" | "failed" | "retried";

type SampleEvent = {
  /** Seconds after the start of each loop. */
  offset: number;
  type: string;
  endpoint: string;
  response: string;
  status: EventStatus;
};

const loopSeconds = 60;
const startSeconds = 14 * 3600 + 2 * 60;
const visibleRows = 7;
const intervalMs = 2200;

const sampleEvents: SampleEvent[] = [
  { offset: 2, type: "invoice.paid", endpoint: "/hooks/billing", response: "200", status: "delivered" },
  { offset: 7, type: "order.created", endpoint: "/hooks/orders", response: "503", status: "failed" },
  { offset: 11, type: "user.updated", endpoint: "/hooks/users", response: "200", status: "delivered" },
  { offset: 17, type: "order.created", endpoint: "/hooks/orders", response: "200", status: "retried" },
  { offset: 24, type: "invoice.paid", endpoint: "/hooks/billing", response: "200", status: "delivered" },
  { offset: 31, type: "refund.issued", endpoint: "/hooks/billing", response: "timeout", status: "failed" },
  { offset: 41, type: "refund.issued", endpoint: "/hooks/billing", response: "200", status: "retried" },
  { offset: 48, type: "order.shipped", endpoint: "/hooks/orders", response: "200", status: "delivered" },
  { offset: 55, type: "user.created", endpoint: "/hooks/users", response: "200", status: "delivered" },
];

const statusStyles: Record<EventStatus, string> = {
  delivered: "border-line text-muted",
  failed: "border-alert bg-alert-tint text-alert",
  retried: "border-primary bg-primary-tint text-primary",
};

function getEvent(index: number) {
  const event = sampleEvents[index % sampleEvents.length];
  const loop = Math.floor(index / sampleEvents.length);
  const seconds = startSeconds + loop * loopSeconds + event.offset;
  const time = [seconds / 3600, (seconds / 60) % 60, seconds % 60]
    .map((part) => String(Math.floor(part)).padStart(2, "0"))
    .join(":");

  return { ...event, index, time };
}

/** Sample log of delivered, failed and retried webhooks. Adds a row every few seconds. */
export function EventLog() {
  const [count, setCount] = useState(visibleRows);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      if (!document.hidden) setCount((current) => current + 1);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [paused]);

  const rows = Array.from({ length: visibleRows }, (_, row) => getEvent(count - 1 - row));

  return (
    <div>
      <div className="flex items-center justify-between border-b border-line px-4 py-2">
        <span>Events</span>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="border border-line px-2.5 py-1 hover:border-ink motion-reduce:hidden"
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
      <table className="w-full text-left">
        <thead className="sr-only">
          <tr>
            <th scope="col">Time</th>
            <th scope="col">Event</th>
            <th scope="col">Response</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((event) => (
            <tr
              key={event.index}
              className={`border-b border-line last:border-b-0 ${
                event.index >= visibleRows ? "motion-safe:animate-row-in" : ""
              }`}
            >
              <td className="hidden py-2.5 pl-4 align-top text-muted sm:table-cell">{event.time}</td>
              <td className="py-2.5 pl-4">
                {event.type}
                <span className="block text-muted">{event.endpoint}</span>
              </td>
              <td
                className={`px-2 py-2.5 text-right align-top ${
                  event.status === "failed" ? "text-alert" : "text-muted"
                }`}
              >
                {event.response}
              </td>
              <td className="w-px py-2.5 pr-4 pl-2 align-top">
                <span className={`block border px-2 text-center ${statusStyles[event.status]}`}>
                  {event.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
