// components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/books", label: "BOOKS" },
  { href: "/blog", label: "BLOG" },
  { href: "/contact", label: "CONTACT" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      className="sticky top-0 z-50"
      style={{ backgroundColor: "#262727" }}
      aria-label="Main Navigation"
    >
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        {/* Branding kiri */}
        <Link
          href="/"
          className="tracking-[0.25em] uppercase"
          style={{ color: "#E7E2D9", fontFamily: "var(--font-oswald)" }}
        >
          Akhmad Shunhaji
        </Link>

        {/* Menu kanan */}
        <ul className="flex items-center gap-8">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  className="uppercase tracking-[0.2em]"
                  style={{ color: "#E7E2D9" }}
                >
                  {item.label}
                </Link>
                {active && (
                  <span
                    className="absolute left-1/2 -translate-x-1/2 -bottom-2 block"
                    style={{
                      width: "24px",
                      height: "2px",
                      backgroundColor: "#D22630", // merah indikator
                    }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
