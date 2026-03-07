type LegalPageHeaderProps = {
  heading: string;
  lastUpdated: string;
  children: React.ReactNode;
};

export default function LegalPageHeader({
  heading,
  lastUpdated,
  children,
}: LegalPageHeaderProps) {
  return (
    <div className="space-y-3">
      <h1 className="font-(family-name:--font-audiowide) text-3xl text-white">
        {heading}
      </h1>
      <p className="text-sm text-white/60">Last updated: {lastUpdated}</p>
      {children}
    </div>
  );
}
