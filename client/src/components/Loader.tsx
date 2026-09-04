export default function Loader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center bg-background"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="h-px w-24 animate-pulse bg-primary" />
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">
          Loading
        </p>
      </div>
    </div>
  );
}
