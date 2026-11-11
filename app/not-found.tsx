import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { PUBLIC_PAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you were looking for doesn't exist.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary font-semibold">404</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mt-3">
            Page not found
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            That throw went out of bounds. The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <Button size="lg" asChild className="mt-10 uppercase tracking-wider font-semibold">
            <Link href="/">Back to home</Link>
          </Button>
          <nav aria-label="Main pages" className="mt-12">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {PUBLIC_PAGES.filter((p) => p.path !== "/").map((page) => (
                <li key={page.path}>
                  <Link href={page.path} className="text-primary font-semibold hover:underline">
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <Footer />
    </main>
  );
}
