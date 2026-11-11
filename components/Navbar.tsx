"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { ThemeToggle } from "./ThemeToggle";

/* ---------- NAV CONFIG (single source of truth) ---------- */
const navLinks = [
  { label: "Home", section: "home", href: "/", type: "section" },
  { label: "Vision", href: "/vision", type: "page" },
  { label: "Events", href: "/events", type: "page" },
  { label: "Impact Stories", href: "/impact-stories", type: "page" },
  { label: "About Game", href: "/about-game", type: "page" },
  { label: "Contact Us", href: "/contact", type: "page" },
];

/* ---------- COMPONENT ---------- */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const router = useRouter();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  /* ---------- SCROLL SPY ---------- */
  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const link = navLinks[i];
        if (link.type !== "section") continue;

        const el = document.getElementById(link.section!);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(link.section!);
          return;
        }
      }
      setActiveSection("home");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  /* ---------- HANDLE HASH SCROLL ---------- */
  useEffect(() => {
    if (isHomePage && window.location.hash) {
      const id = window.location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [isHomePage]);

  /* ---------- NAVIGATION HANDLER ---------- */
  const handleNavClick = useCallback(
    (
      e: React.MouseEvent<HTMLAnchorElement>,
      link: (typeof navLinks)[0]
    ) => {
      e.preventDefault();

      if (link.type === "page") {
        router.push(link.href);
      } else {
        if (isHomePage) {
          document
            .getElementById(link.section!)
            ?.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push(`/#${link.section}`);
        }
      }

      setIsOpen(false);
    },
    [isHomePage, router]
  );

  /* ---------- ACTIVE LINK ---------- */
  const isActive = (link: (typeof navLinks)[0]) => {
    if (link.type === "page") return pathname === link.href;
    return isHomePage && activeSection === link.section;
  };

  const linkClass = (link: (typeof navLinks)[0], mobile = false) => {
    const base = mobile
      ? "text-lg font-medium uppercase tracking-wider py-2"
      : "text-sm font-medium uppercase tracking-wider";

    return `${base} transition-colors ${
      isActive(link)
        ? "text-primary"
        : "text-muted-foreground hover:text-primary"
    }`;
  };

  /* ---------- RENDER ---------- */
  const renderLinks = (mobile = false) =>
    navLinks.map((link) => (
      <a
        key={link.label}
        href={
          link.type === "page"
            ? link.href
            : link.section === "home"
            ? "/"
            : `#${link.section}`
        }
        onClick={(e) => handleNavClick(e, link)}
        className={linkClass(link, mobile)}
      >
        {link.label}
      </a>
    ));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3 no-underline">
            <Image
              src="/images/logo.png"
              alt="Goosebumps Ultimate Disc Club home"
              width={72}
              height={72}
              priority
              className="w-14 h-14 lg:w-18 lg:h-18 object-contain"
            />
            <div className="hidden sm:block">
              <span className="font-bold text-lg lg:text-xl block">
                GOOSEBUMPS
              </span>
              <span className="text-xs text-muted-foreground tracking-widest">
                ULTIMATE DISC CLUB
              </span>
            </div>
          </Link>

          {/* DESKTOP */}
          <nav className="hidden lg:flex items-center gap-6">
            {renderLinks()}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
          </div>

          {/* MOBILE */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-full sm:w-80">
                <SheetTitle className="sr-only">
                  Navigation Menu
                </SheetTitle>

                <div className="flex items-center gap-3 mb-8">
                  <Image
                    src="/images/logo.png"
                    alt=""
                    width={40}
                    height={40}
                    className="w-10 h-10"
                  />
                  <div>
                    <span className="font-bold block">GOOSEBUMPS</span>
                    <span className="text-xs text-muted-foreground">
                      ULTIMATE DISC CLUB
                    </span>
                  </div>
                </div>

                <nav className="flex flex-col gap-4">
                  {renderLinks(true)}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
