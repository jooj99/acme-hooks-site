type CardGridProps = {
  items: { title: string; body: string }[];
};

/** Three-column ruled grid of short text cards. */
export function CardGrid({ items }: CardGridProps) {
  return (
    <ul className="grid md:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.title}
          className="border-b border-line px-gutter py-stack last:border-b-0 md:border-b-0 md:not-last:border-r"
        >
          <h3 className="font-serif text-heading">{item.title}</h3>
          <p className="mt-4 text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
