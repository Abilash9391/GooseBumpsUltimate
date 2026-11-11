export const SITE_URL = "https://goosebumpsultimate.com";
export const SITE_NAME = "Goosebumps Ultimate Disc Club";
export const SITE_SHORT_NAME = "Goosebumps Ultimate";
export const SITE_DESCRIPTION =
  "Goosebumps Ultimate Disc Club plays and grows Ultimate Frisbee, a self-refereed team sport built on the Spirit of the Game. Find our events, our vision and how to join.";
export const CONTACT_EMAIL = "hello@goosebumpsultimate.com";
/** Placeholder number: replace with the club's real phone. */
export const CONTACT_PHONE = "556-879-9952";
/** `tel:` link for CONTACT_PHONE (digits and a leading + only). */
export const CONTACT_PHONE_HREF = `tel:${CONTACT_PHONE.replace(/[^\d+]/g, "")}`;
export const INSTAGRAM_URL = "https://www.instagram.com/goosebumps_ultimate/";
export const LOGO_PATH = "/images/logo.png";

/** Public, indexable pages. Used by the sitemap, llms.txt and the footer. */
export const PUBLIC_PAGES = [
  { path: "/", title: "Home", description: "Club overview and highlights." },
  { path: "/about-game", title: "About Ultimate", description: "What Ultimate Frisbee is and how it is played." },
  { path: "/vision", title: "Our Vision", description: "The club's mission, values and goals." },
  { path: "/events", title: "Events", description: "Upcoming and past tournaments and events." },
  { path: "/impact-stories", title: "Impact Stories", description: "Stories from our players and teams." },
  { path: "/contact", title: "Contact", description: "How to reach the club for membership, events, training and sponsorship." },
] as const;
