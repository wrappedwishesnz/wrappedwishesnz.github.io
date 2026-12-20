"use client";
import { useEffect, useRef, useState } from "react";
import useStickyNav from "@/hooks/useStickyNav";
import styles from "./navs.module.scss";
import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "../SectionLink";
import { Button } from "../button";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const scrolled = useStickyNav(40);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = event => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`${styles.nav} ${
        scrolled || menuOpen ? styles.scrolled : ""
      } ${menuOpen ? styles.menuOpen : ""}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <Image alt="" src="/logo.svg" width={40} height={40} />
          <span>
            Wrapped<span className={styles.wishes}>Wishes</span>
          </span>
        </Link>

        <ul className={styles.links}>
          <li>
            <Link href="/products">Shop</Link>
          </li>
          <li className={styles.priorityLink}>
            <Link href="/cake-toppers">Cake toppers</Link>
          </li>
          <li className={styles.priorityLink}>
            <Link href="/paint-your-own-plaster-kits">Plaster kits</Link>
          </li>
          <li>
            <SectionLink href="/#how">How it works</SectionLink>
          </li>
          <li>
            <SectionLink href="/#about">About</SectionLink>
          </li>
          <li>
            <Link href="/faq">FAQ</Link>
          </li>
        </ul>

        <Button href="/#enquiry" size="small" className={styles.desktopCta}>
          Enquire
        </Button>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.mobileToggle}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className={styles.mobilePanel}
          aria-label="Mobile navigation">
          <Link href="/products" onClick={closeMenu}>
            Shop all products
          </Link>
          <Link href="/cake-toppers" onClick={closeMenu}>
            Cake toppers
          </Link>
          <Link href="/paint-your-own-plaster-kits" onClick={closeMenu}>
            Paint your own plaster kits
          </Link>
          <SectionLink href="/#how" onClick={closeMenu}>
            How it works
          </SectionLink>
          <SectionLink href="/#about" onClick={closeMenu}>
            About
          </SectionLink>
          <Link href="/faq" onClick={closeMenu}>
            FAQ
          </Link>
          <Link href="/contact" onClick={closeMenu}>
            Contact
          </Link>
          <Button
            href="/#enquiry"
            className={styles.mobileCta}
            onClick={closeMenu}>
            Enquire now
          </Button>
        </nav>
      )}
    </header>
  );
}
