import H1 from "../layout/H1";

type LegalPageHeaderProps = {
  heading: string;
  lastUpdated?: string;
  children: React.ReactNode;
};

export default function LegalPageHeader({
  heading,
  lastUpdated,
  children,
}: LegalPageHeaderProps) {
  return (
    <div className="space-y-3">
      <H1 className="text-3xl text-white">{heading}</H1>

      {lastUpdated && (
        <p className="text-sm text-white/60">Last updated: {lastUpdated}</p>
      )}

      {children}
    </div>
  );
}
