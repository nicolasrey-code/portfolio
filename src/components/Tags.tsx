function Tags({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 font-display text-label ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-muted px-2 py-1"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default Tags;
