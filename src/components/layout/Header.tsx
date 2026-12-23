"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { notice } from "@/content/home";
import { links, navigation, routes, site } from "@/content/site";
import styles from "./Header.module.css";

/** "page" for the page itself, "true" for its section, so a service page still marks Services. */
const current = (pathname: string, href: string) => (pathname === href ? "page" : pathname.startsWith(href) ? "true" : undefined);

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <div className={`container ${styles.barInner}`}>
          <p>{notice}</p>
          <ul className={styles.direct}>
            <li>
              <a href={links.phone}>{site.phone}</a>
            </li>
            <li>
              <a href={links.email}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <nav ref={navRef} className={styles.nav} aria-label="Main">
        <Link href={routes.home} className={styles.logo}>
          <Image src="/brand/cerebrum-logo.svg" alt={site.name} width={152} height={44} unoptimized loading="eager" />
        </Link>

        <ul id="main-menu" className={styles.menu} data-open={open}>
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href} aria-current={current(pathname, item.href)} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Button href={routes.contact} aria-current={current(pathname, routes.contact)} tone="violet" arrow={false} className={styles.cta} onClick={() => setOpen(false)}>
          Contact us
        </Button>

        <button ref={toggleRef} type="button" className={styles.toggle} aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen((value) => !value)}>
          <span className="sr-only">Menu</span>
          <PixelIcon name={open ? "close" : "menu"} />
        </button>
      </nav>
    </header>
  );
}
