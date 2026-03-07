type PolicySectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function PolicySection({ title, children }: PolicySectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg text-white">{title}</h2>
      <div className="space-y-3 text-sm leading-7 text-white/70">
        {children}
      </div>
    </section>
  );
}
