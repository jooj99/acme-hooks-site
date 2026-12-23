import type { NextRequest } from "next/server";
import { products } from "@/content/products";
import { type Conditions, conditionOptions, getForecastResponse } from "@/lib/forecast";
import { formatJson } from "@/lib/format-json";

const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
};

function invalidParameter(parameter: string, allowed: readonly string[]) {
  const error = {
    code: "invalid_parameter",
    parameter,
    message: `Use one of: ${allowed.join(", ")}.`,
  };
  return new Response(`${formatJson({ error })}\n`, { status: 400, headers });
}

/** Sandbox forecast for the sample bakery. Needs no key and stores nothing. */
export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams;

  const productId = query.get("product");
  const selected = products.filter(({ id }) => productId === null || id === productId);
  if (selected.length === 0) {
    return invalidParameter(
      "product",
      products.map(({ id }) => id),
    );
  }

  const conditions: Record<string, string> = {};
  for (const [name, allowed] of Object.entries(conditionOptions)) {
    const value = query.get(name) ?? allowed[0];
    if (!allowed.some((option) => option === value)) return invalidParameter(name, allowed);
    conditions[name] = value;
  }

  const body = getForecastResponse(selected, conditions as Conditions);
  return new Response(`${formatJson(body)}\n`, { headers });
}
