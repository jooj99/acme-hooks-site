import type { Product } from "@/content/products";

export type Conditions = { saturday: boolean; rain: boolean; market: boolean };

export type PlanStep = { label: string; change: number };

const factors = [
  { key: "saturday", label: "It is Saturday" },
  { key: "rain", label: "Rain is forecast" },
  { key: "market", label: "Street market outside" },
] as const;

/** The usual number, then what each condition adds or takes away. */
export function explainPlan(product: Product, conditions: Conditions): PlanStep[] {
  const steps: PlanStep[] = [{ label: "A usual weekday", change: product.usual }];
  let total = product.usual;

  for (const { key, label } of factors) {
    if (!conditions[key]) continue;
    const next = Math.round(total * product.effects[key]);
    steps.push({ label, change: next - total });
    total = next;
  }

  return steps;
}

/** Pieces to bake under the given conditions. */
export function planBake(product: Product, conditions: Conditions): number {
  return explainPlan(product, conditions).reduce((total, step) => total + step.change, 0);
}

/** Signed change, such as +18 or −16. */
export function formatChange(change: number): string {
  if (change === 0) return "0";
  return change < 0 ? `−${Math.abs(change)}` : `+${change}`;
}
