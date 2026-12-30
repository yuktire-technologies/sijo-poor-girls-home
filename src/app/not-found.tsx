import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-hero-pattern flex min-h-[65vh] items-center justify-center px-4 py-20">
      <div className="mx-auto max-w-lg rounded-3xl border border-soft-green-deep bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-medium uppercase tracking-widest text-gold-dark">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-forest">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
          The page you are looking for may have been moved or does not exist.
          Return to the home page to explore Sijo Poor Girls Development Association.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-forest-light"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
