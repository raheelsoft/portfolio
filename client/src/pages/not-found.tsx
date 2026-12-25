import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="container flex min-h-screen flex-col items-start justify-center">
      <h1 className="text-4xl font-extrabold">This page does not exist</h1>
      <p className="mt-3 text-lg text-muted-foreground">The address may be old or mistyped.</p>
      <Link href="/" className="btn-primary mt-6">Go to the home page</Link>
    </main>
  );
}
