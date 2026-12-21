import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main
        id="main-content"
        className="section-grid flex flex-1 items-center justify-center px-4 py-24"
      >
        <div className="panel-featured w-full max-w-md p-8 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            404 / Not Found
          </div>
          <h1 className="mt-2 font-serif text-5xl tracking-tight text-[var(--text)]">
            Plate not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
            The route you requested isn&apos;t in this static export.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--text)] bg-[var(--text)] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--bg)] transition-opacity hover:opacity-85"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
