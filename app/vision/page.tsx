import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { VisionSection } from "@/components/VisionSection";
import { Footer } from "@/components/Footer";
import { PageBreadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Vision, Mission and Values",
  description:
    "The mission, values and goals of Goosebumps Ultimate Disc Club: growing Ultimate Frisbee through the Spirit of the Game, inclusivity and community.",
  path: "/vision",
});

export default function Vision() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageBreadcrumbs items={[{ label: "Our Vision", href: "/vision" }]} />
      <VisionSection />
      <Footer />
    </main>
  );
}
