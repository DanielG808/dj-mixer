import Surface from "@/src/components/layout/Surface";

type LegalPageShellProps = {
  children: React.ReactNode;
};

export default function LegalPageShell({ children }: LegalPageShellProps) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 items-start justify-center px-6 py-12">
      <Surface>
        <div className="space-y-8">{children}</div>
      </Surface>
    </main>
  );
}
