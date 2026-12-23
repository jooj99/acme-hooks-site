type SampleSheetProps = {
  sheet: { title: string; rows: { label: string; value: string }[] };
  className?: string;
};

/** Small excerpt of the product's output, with sample numbers. */
export function SampleSheet({ sheet, className = "" }: SampleSheetProps) {
  return (
    <div className={`rounded-card border border-line bg-paper p-5 text-ink ${className}`}>
      <p className="font-semibold">{sheet.title}</p>
      <dl className="mt-3 text-small">
        {sheet.rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4 border-t border-line py-2.5">
            <dt>{row.label}</dt>
            <dd className="font-semibold tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-line pt-3 text-small text-muted">Sample data</p>
    </div>
  );
}
