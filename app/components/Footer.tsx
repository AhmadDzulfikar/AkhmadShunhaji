// components/Footer.tsx
import Link from "next/link";

function IconCircle({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center w-10 h-10 rounded-full transition focus:outline-none focus:ring-2 focus:ring-white/40"
      style={{
        color: "var(--text)",
        border: "1px solid rgba(255,255,255,0.25)",
      }}
    >
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="mt-20" style={{ backgroundColor: "#151414" }}>
      <div className="mx-auto max-w-6xl px-6 py-16 text-center">
        {/* Judul nama penulis */}
        <h2
          className="uppercase tracking-[0.3em] text-xl md:text-2xl"
          style={{ fontFamily: "var(--font-oswald)", color: "var(--text)" }}
        >
          AKHMAD SHUNHAJI
        </h2>

        {/* Copyright */}
        <p className="mt-2 text-sm opacity-80" style={{ color: "var(--text)" }}>
          © 2025 Akhmad Shunhaji | All Right Reserved
        </p>

        {/* Ikon media sosial */}
        <div className="mt-6 flex items-center justify-center gap-5">
          {/* Facebook */}
          <IconCircle
            href="https://www.facebook.com/shunhaji_09/"
            label="Facebook"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M13.5 9H15V6h-1.5C10.91 6 10 7.79 10 9.9V12H8v3h2v6h3v-6h2.1l.4-3H13v-1.9c0-.66.34-1.1 1-1.1Z"/>
            </svg>
          </IconCircle>

          {/* YouTube */}
          <IconCircle
            href="https://www.youtube.com/@AkhmadShunhaji"
            label="YouTube"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M23 12s0-3.5-.45-5a3 3 0 0 0-2.1-2.1C18.95 4.5 12 4.5 12 4.5s-6.95 0-8.45.4A3 3 0 0 0 1.45 7.1C1 8.5 1 12 1 12s0 3.5.45 4.9a3 3 0 0 0 2.1 2.1c1.5.4 8.45.4 8.45.4s6.95 0 8.45-.4a3 3 0 0 0 2.1-2.1c.45-1.4.45-4.9.45-4.9ZM10 15.5v-7l6 3.5-6 3.5Z"/>
            </svg>
          </IconCircle>

          {/* Instagram */}
          <IconCircle
            href="https://www.instagram.com/shunhaji_09/"
            label="Instagram"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.51 5.51 0 0 1 12 7.5Zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5Zm5.75-2.5a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 17.75 7Z"/>
            </svg>
          </IconCircle>
        </div>
      </div>
    </footer>
  );
}
