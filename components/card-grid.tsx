type CardGridProps = {
  items: { title: string; body: string }[];
};

/** Three short pieces of text on cards. */
export function CardGrid({ items }: CardGridProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="rounded-card border border-line bg-paper p-7">
          <h3 className="text-heading font-semibold">{item.title}</h3>
          <p className="mt-3 text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
