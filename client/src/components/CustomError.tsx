export default function CustomError({ error }: { error: Error | null }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md">
        <p className="font-mono text-eyebrow uppercase text-primary">Error</p>
        <h1 className="mt-4 text-display-sm font-semibold text-foreground">
          Something went wrong
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          The portfolio data could not be loaded.
          {error?.message ? ` (${error.message})` : ""}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-8 inline-flex h-11 items-center rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Reload page
        </button>
      </div>
    </main>
  );
}
