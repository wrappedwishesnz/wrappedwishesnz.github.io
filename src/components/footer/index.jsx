"use client";

import { socialProfiles } from "@/data/social-profiles";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./footer.module.scss";
import { Button } from "../button";
import { Eyebrow, Paragraph, Title } from "../typography";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 0.85, 0.32, 1] }}>
          <div>
            <Eyebrow className={styles.eyebrow}>
              Made especially for you
            </Eyebrow>
            <Title>Planning a celebration?</Title>
            <Paragraph>
              Tell us your idea, colours and date. We’ll help you create
              something personal.
            </Paragraph>
          </div>
          <Button href="/#enquiry" variant="light" className={styles.ctaButton}>
            Start an enquiry
            <span aria-hidden="true">→</span>
          </Button>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}>
          <motion.div className={styles.brand} variants={footerItemVariants}>
            <Link
              href="/"
              className={styles.logo}
              aria-label="WrappedWishes home">
              <span className={styles.logoMark}>
                <Image alt="" src="/logo.svg" width={38} height={38} />
              </span>
              <span>
                Wrapped<span className={styles.wishes}>Wishes</span>
              </span>
            </Link>
            <Paragraph className={styles.tagline}>
              Gifts as unique as your wishes.
            </Paragraph>
            <Paragraph className={styles.location} variant="small">
              Handmade with care in Dunedin and delivered throughout New
              Zealand.
            </Paragraph>
          </motion.div>

          <motion.nav
            className={styles.linkGroup}
            aria-label="Shop"
            variants={footerItemVariants}>
            <Title>Shop</Title>
            <Link href="/cake-toppers">Personalised cake toppers</Link>
            <Link href="/paint-your-own-plaster-kits">
              Paint-your-own plaster kits
            </Link>
            <Link href="/products">All products</Link>
          </motion.nav>

          <motion.nav
            className={styles.linkGroup}
            aria-label="Customer help"
            variants={footerItemVariants}>
            <Title>Here to help</Title>
            <Link href="/faq">Frequently asked questions</Link>
            <Link href="/shipping-returns">Shipping &amp; returns</Link>
            <Link href="/contact">Contact us</Link>
          </motion.nav>

          <motion.div className={styles.connect} variants={footerItemVariants}>
            <Title>Follow along</Title>
            <Paragraph>
              See recent creations, new themes and behind-the-scenes updates.
            </Paragraph>
            <div className={styles.socialLinks}>
              <a href={socialProfiles.facebook}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 22v-9h3l.5-3.5H14V7c0-1.2.4-1.8 1.9-1.8H18V2.2C17.3 2.1 16.3 2 15 2c-3.2 0-5 1.9-5 5v2.5H7V13h3v9z" />
                </svg>
                Facebook
              </a>
              <a href={socialProfiles.instagram}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4.25" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1.2"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                Instagram
              </a>
            </div>
          </motion.div>
        </motion.div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} WrappedWishes</span>
          <div className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <a href="#top" className={styles.backToTop}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

const footerItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 0.85, 0.32, 1] },
  },
};
