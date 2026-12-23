const longestInline = 45;

/** Indented JSON that keeps short innermost objects on one line. */
export function formatJson(value: unknown): string {
  return JSON.stringify(value, null, 2).replace(
    /\{\n\s+([^{}[\]]*?)\n\s+\}/g,
    (original, body: string) => {
      const inline = body.replace(/\n\s+/g, " ");
      return inline.length > longestInline ? original : `{ ${inline} }`;
    },
  );
}
