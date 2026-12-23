"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * A full page load puts keyboard and screen reader users at the top of the new page.
 * Client-side navigation leaves focus on the old link, so this moves it: to the section named in the address, or to the main content.
 */
export function RouteFocus() {
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
    (target ?? document.getElementById("main"))?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
