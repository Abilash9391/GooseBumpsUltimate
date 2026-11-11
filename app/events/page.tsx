import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EventsSection } from "@/components/EventsSection";
import { PageBreadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Events and Tournaments",
  description:
    "Upcoming and past Ultimate Frisbee events, tournaments and training camps from Goosebumps Ultimate Disc Club.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageBreadcrumbs items={[{ label: "Events", href: "/events" }]} />
      <EventsSection />
      <Footer />
    </main>
  );
}
