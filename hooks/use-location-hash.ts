import { useEffect, useRef, type MouseEvent } from "react";

/**
 * Calls `onHash` with the URL fragment (without "#") on mount and on every
 * later `hashchange`. `isChange` is false for the initial read, true afterwards.
 *
 * Next.js <Link> navigation to another page updates the URL before child
 * effects run, so the mount read sees the new hash. Same-page hash links must
 * set `window.location.hash` (see `navigateToHash`) so `hashchange` fires.
 */
export function useLocationHash(onHash: (hash: string, isChange: boolean) => void) {
  const callback = useRef(onHash);
  callback.current = onHash;

  useEffect(() => {
    const read = (isChange: boolean) =>
      callback.current(decodeURIComponent(window.location.hash.slice(1)), isChange);

    read(false);
    const onChange = () => read(true);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
}

/**
 * Click handler for links that may point at the current page with a hash.
 * Next.js updates same-page hashes with pushState, which never fires
 * `hashchange`; setting `location.hash` does. Other clicks are left to <Link>.
 */
export function navigateToHash(e: MouseEvent<HTMLAnchorElement>, href: string) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
    return;
  }
  const url = new URL(href, window.location.href);
  if (!url.hash || url.pathname !== window.location.pathname) return;

  e.preventDefault();
  if (window.location.hash === url.hash) {
    // Same hash again: the browser neither scrolls nor fires hashchange.
    document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView();
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = url.hash;
  }
}
