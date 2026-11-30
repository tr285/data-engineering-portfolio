import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-xs tracking-widest text-accent uppercase">404 · Route not found</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
        Pipeline node missing
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        The page you requested does not exist or has moved. Return to the main portfolio or explore
        the projects directory.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-accent">
          <ArrowLeft size={15} /> Back home
        </Link>
        <Link href="/projects" className="btn-ghost">
          View projects
        </Link>
      </div>
    </section>
  );
}
