function SectionTitle({ children }: { children: string }) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-headline font-medium">{children}</h2>
      <hr className="border text-line" />
    </div>
  );
}

export default SectionTitle;
