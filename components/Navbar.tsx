"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  { label: "Home", href: "/" },
  { label: "Vision", href: "/vision" },
  { label: "Events", href: "/events" },
  { label: "Impact Stories", href: "/impact-stories" },
  { label: "About Game", href: "/about-game" },
  { label: "Contact Us", href: "/contact" },
];

/* ---------- COMPONENT ---------- */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string, mobile = false) => {
    const base = mobile
      ? "text-lg font-medium uppercase tracking-wider py-2"
      : "text-sm font-medium uppercase tracking-wider";

    return `${base} transition-colors ${
      isActive(href)
        ? "text-primary"
        : "text-muted-foreground hover:text-primary"
    }`;
  };

  const closeMenu = () => setIsOpen(false);

  /* ---------- RENDER ---------- */
  const renderLinks = (mobile = false) =>
    navLinks.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        onClick={mobile ? closeMenu : undefined}
        aria-current={isActive(link.href) ? "page" : undefined}
        className={linkClass(link.href, mobile)}
      >
        {link.label}
      </Link>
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

                <Link
                  href="/"
                  onClick={closeMenu}
                  className="flex items-center gap-3 mb-8 w-fit no-underline"
                >
                  <Image
                    src="/images/logo.png"
                    alt="Goosebumps Ultimate Disc Club home"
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
                </Link>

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
