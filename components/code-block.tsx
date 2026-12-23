import { CopyButton } from "@/components/copy-button";

const tokenPattern = /("(?:[^"\\]|\\.)*"(?=:))|(-?\b\d+(?:\.\d+)?\b(?![^"\n]*"(?:[,}\n]|$))|\btrue\b|\bfalse\b)/g;

/** JSON with keys and numbers colored. */
export function JsonCode({ code }: { code: string }) {
  return code.split(tokenPattern).map((part, index) => {
    // Splitting on two groups yields text, key, value, text, key, value, ...
    if (!part) return null;
    if (index % 3 === 1) {
      return (
        <span key={index} className="text-petrol-soft">
          {part}
        </span>
      );
    }
    if (index % 3 === 2) {
      return (
        <span key={index} className="text-amber">
          {part}
        </span>
      );
    }
    return part;
  });
}

type CodeBlockProps = {
  /** Shown in the bar above the code, such as a method and path. */
  title: string;
  code: string;
  language?: "json" | "text";
  className?: string;
};

/** Titled code sample with a copy button. */
export function CodeBlock({ title, code, language = "text", className = "" }: CodeBlockProps) {
  return (
    <div className={`min-w-0 overflow-hidden rounded-card bg-petrol text-paper ${className}`}>
      <div className="flex items-center justify-between gap-4 border-b border-petrol-line px-4 py-2.5">
        <p className="min-w-0 truncate font-mono text-code text-petrol-soft">{title}</p>
        <CopyButton text={code} />
      </div>
      <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-code">
        <code>{language === "json" ? <JsonCode code={code} /> : code}</code>
      </pre>
    </div>
  );
}
