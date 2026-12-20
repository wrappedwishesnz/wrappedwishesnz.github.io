"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type SectionLinkProps = ComponentProps<"a"> & { href: string };

export function SectionLink({ href, ...props }: SectionLinkProps) {
  // A fragment-only link keeps the current query (including fbclid) and
  // lets the browser scroll even when the same section is selected again.
  const pathname = usePathname();
  const target =
    pathname === "/" && href.startsWith("/#") ? href.slice(1) : href;

  return <a href={target} {...props} />;
}
