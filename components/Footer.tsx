"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { navigateToHash } from "@/hooks/use-location-hash";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Twitter,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";

/* ================= DATA ================= */

const footerSections = [
  {
    title: "Club",
    links: [
      { label: "Home", href: "/" },
      { label: "Our Vision", href: "/vision" },
      { label: "Impact Stories", href: "/impact-stories" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Ultimate",
    links: [
      { label: "What is Ultimate", href: "/about-game#what-is-ultimate" },
      { label: "Basic Rules", href: "/about-game#rules" },
      { label: "Spirit of the Game", href: "/about-game#rules" },
      { label: "Why Play", href: "/about-game#why-play" },
    ],
  },
  {
    title: "Events",
    links: [
      { label: "Upcoming Events", href: "/events#upcoming" },
      { label: "Past Events", href: "/events#past" },
      { label: "Ask About an Event", href: "/contact#events" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Join the Club", href: "/contact#membership" },
      { label: "Partner With Us", href: "/contact#sponsorship" },
      { label: "Volunteer", href: "/contact#general" },
    ],
  },
];

const socialLinks = [
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  {
    label: "Instagram",
    href: "https://www.instagram.com/goosebumps_ultimate/",
    icon: Instagram,
  },
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
];

/* ================= COMPONENT ================= */

export function Footer() {
  // Pages are statically built, so read the year on the client after mount.
  const [year, setYear] = useState(2026);
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get("email");

    setSubscribing(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        toast.error(
          typeof result.error === "string"
            ? result.error
            : "Couldn't subscribe right now. Please try again later."
        );
        return;
      }

      toast.success("Thanks! You're on the list.");
      form.reset();
    } catch {
      toast.error("Couldn't subscribe right now. Please try again later.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="bg-card border-t">
      {/* Newsletter */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold">
              Join the Goosebumps Family
            </h3>
            <p className="text-muted-foreground mt-2">
              Get updates, event invites, and Ultimate tips.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex gap-3 w-full lg:w-auto"
            aria-label="Newsletter subscription form"
          >
            <Input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="Enter your email"
              className="min-w-0 sm:w-64"
              aria-label="Email address"
            />
            <Button type="submit" disabled={subscribing} className="shrink-0">
              {subscribing ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
        {/* Brand */}
        <div className="col-span-2">
          <Link
            href="/"
            className="flex items-center gap-3 mb-4 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
          >
            <Image
              src="/images/logo.png"
              alt="Goosebumps Ultimate Disc Club logo"
              width={48}
              height={48}
            />
            <div>
              <p className="font-bold">GOOSEBUMPS</p>
              <p className="text-xs text-muted-foreground">
                ULTIMATE DISC CLUB
              </p>
            </div>
          </Link>

          <p className="text-sm text-muted-foreground max-w-xs">
            Building community through Ultimate Frisbee and the Spirit of the Game.
          </p>

          {/* Social */}
          <div className="flex gap-3 mt-6">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group w-10 h-10 flex items-center justify-center rounded-lg bg-secondary 
                hover:bg-primary hover:text-white 
                focus:outline-none focus:ring-2 focus:ring-primary 
                transition-all duration-200 ease-out
                hover:scale-105 active:scale-95"
              >
                <Icon
                  className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {footerSections.map((section) => (
          <nav key={section.title} aria-labelledby={section.title}>
            <h4
              id={section.title}
              className="font-semibold text-sm uppercase mb-4"
            >
              {section.title}
            </h4>
            <ul className="space-y-3">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={(e) => navigateToHash(e, link.href)}
                    className="text-sm text-muted-foreground 
                    hover:text-primary 
                    focus:text-primary 
                    focus:outline-none 
                    transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Bottom */}
      <div className="border-t">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between text-sm text-muted-foreground gap-4">
          <p>© {year} Goosebumps Ultimate Disc Club</p>

          <div className="flex gap-6">
            <Link
              href="/privacy"
              prefetch={false}
              className="hover:text-primary focus:text-primary transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              prefetch={false}
              className="hover:text-primary focus:text-primary transition"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
