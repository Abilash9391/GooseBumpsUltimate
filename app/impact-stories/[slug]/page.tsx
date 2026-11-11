import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { impactStories, getStoryBySlug } from "@/data/impact-stories";
import { User, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

interface PageProps {
  params: {
    slug: string;
  };
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const story = getStoryBySlug(params.slug);

  if (!story) {
    return { title: "Story Not Found", robots: { index: false } };
  }

  const hasShareableImage = !story.image.startsWith("data:");

  return pageMetadata({
    title: `${story.name}: ${story.type === "player" ? "Player" : "Team"} Story`,
    description: story.story.replace(/\.{3}$/, "").slice(0, 160),
    path: `/impact-stories/${story.slug}`,
    images: hasShareableImage ? [{ url: story.image, alt: story.name }] : undefined,
  });
}

export async function generateStaticParams() {
  return impactStories.map((story) => ({
    slug: story.slug,
  }));
}

export default function ImpactStoryPage({ params }: PageProps) {
  const story = getStoryBySlug(params.slug);

  if (!story) {
    notFound();
  }

  const moreStories = impactStories.filter((s) => s.id !== story.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Breadcrumbs
              className="mb-8"
              items={[
                { label: "Impact Stories", href: "/impact-stories" },
                { label: story.name, href: `/impact-stories/${story.slug}` },
              ]}
            />

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center">
                {story.type === "player" ? (
                  <User className="h-8 w-8 text-primary" />
                ) : (
                  <Users className="h-8 w-8 text-primary" />
                )}
              </div>
              <div>
                <Badge variant="outline" className="mb-2 uppercase tracking-wider">
                  {story.type === "player" ? "Player Story" : "Team Story"}
                </Badge>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
                  {story.name}
                </h1>
              </div>
            </div>

            <div className="aspect-[16/9] relative overflow-hidden rounded-xl mb-8">
              <Image
                src={story.image}
                alt={`Photo for the story "${story.name}"`}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                unoptimized={story.image.startsWith("data:")}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8 font-medium">
                {story.story}
              </p>

              <div className="space-y-6 text-muted-foreground leading-relaxed">
                {story.fullStory.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {moreStories.length > 0 && (
              <nav aria-labelledby="more-stories" className="mt-16 pt-16 border-t border-border">
                <h2 id="more-stories" className="font-display text-2xl font-bold text-foreground mb-6">
                  More Impact Stories
                </h2>
                <ul className="grid sm:grid-cols-3 gap-4">
                  {moreStories.map((other) => (
                    <li key={other.id}>
                      <Link
                        href={`/impact-stories/${other.slug}`}
                        className="block rounded-lg border border-border p-4 hover:border-primary/50 transition-colors"
                      >
                        <span className="font-semibold text-foreground">{other.name}</span>
                        <span className="block text-sm text-muted-foreground line-clamp-2 mt-1">
                          {other.story}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Call to Action */}
            <div className="mt-16 pt-16 border-t border-border">
              <div className="text-center">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Ready to Write Your Own Story?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join Goosebumps Ultimate Disc Club and become part of a community that transforms lives through the power of Ultimate Frisbee.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="font-semibold uppercase tracking-wider" asChild>
                    <Link href="/contact#membership">
                      Join Our Community
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="font-semibold uppercase tracking-wider" asChild>
                    <Link href="/impact-stories">
                      Read More Stories
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}