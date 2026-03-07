type CopyrightStatementProps = {
  className?: string;
};

export default function CopyrightStatement({
  className,
}: CopyrightStatementProps) {
  return (
    <p className={className}>
      &copy;{new Date().getFullYear()} Audio Pilot OS. All rights reserved.
    </p>
  );
}
