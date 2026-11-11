import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { TaglineSection } from "@/components/TaglineSection";
import { Footer } from "@/components/Footer";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${SITE_NAME} | Ultimate Frisbee Club`,
    description: SITE_DESCRIPTION,
    path: "/",
  }),
  title: { absolute: `${SITE_NAME} | Ultimate Frisbee Club` },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroCarousel />
      <TaglineSection />
      <Footer />
    </main>
  );
}
