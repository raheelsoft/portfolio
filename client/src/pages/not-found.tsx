import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md">
        <p className="font-mono text-eyebrow uppercase text-primary">404</p>
        <h1 className="mt-4 text-display-sm font-semibold text-foreground">
          Page not found
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          That page does not exist — it may have been moved or renamed.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
