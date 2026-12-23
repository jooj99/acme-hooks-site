type CardGridProps = {
  items: { title: string; body: string }[];
};

/** Three columns of short text, each under a rule. */
export function CardGrid({ items }: CardGridProps) {
  return (
    <ul className="grid gap-8 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="border-t border-ink pt-5">
          <h3 className="text-heading font-light">{item.title}</h3>
          <p className="mt-3 text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
