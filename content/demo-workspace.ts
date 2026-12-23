import type { EventStatus } from "@/components/status-badge";

type WorkspaceEvent = {
  id: string;
  time: string;
  type: string;
  endpoint: string;
  attempts: number;
  status: EventStatus;
};

/** Sample data for the demo workspace, newest first. */
export const workspaceEvents: WorkspaceEvent[] = [
  { id: "evt_4k92", time: "14:03:05", type: "invoice.paid", endpoint: "/hooks/billing", attempts: 1, status: "delivered" },
  { id: "evt_4k91", time: "14:02:58", type: "user.created", endpoint: "/hooks/users", attempts: 1, status: "delivered" },
  { id: "evt_4k88", time: "14:02:48", type: "payout.failed", endpoint: "/hooks/billing", attempts: 3, status: "failed" },
  { id: "evt_4k85", time: "14:02:41", type: "refund.issued", endpoint: "/hooks/billing", attempts: 2, status: "retried" },
  { id: "evt_4k84", time: "14:02:24", type: "order.shipped", endpoint: "/hooks/orders", attempts: 1, status: "delivered" },
  { id: "evt_4k82", time: "14:02:17", type: "order.created", endpoint: "/hooks/orders", attempts: 2, status: "retried" },
  { id: "evt_4k81", time: "14:02:11", type: "user.updated", endpoint: "/hooks/users", attempts: 1, status: "delivered" },
];
