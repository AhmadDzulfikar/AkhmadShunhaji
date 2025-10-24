// components/BooksPreview.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

type Book = {
  id: string;
  slug: string;            // untuk link detail (mis. /books/[slug])
  title: string;
  author: string;
  coverUrl: string;        // /public/... atau URL penuh
  description: string;     // untuk potongan singkat di overlay
  buyUrl?: string;         // opsional
};

const books: Book[] = [
  {
    id: "1",
    slug: "half-of-a-yellow-sun",
    title: "Half of a Yellow Sun",
    author: "Chimamanda Ngozi Adichie",
    coverUrl: "/covers/book1.jpg",
    description:
      "A sweeping story of love and war set during the Biafran War in Nigeria.",
    buyUrl: "https://example.com/book1",
  },
  {
    id: "2",
    slug: "americanah",
    title: "Americanah",
    author: "Chimamanda Ngozi Adichie",
    coverUrl: "/covers/book2.jpg",
    description:
      "A powerful exploration of identity, migration, and belonging across continents.",
  },
  {
    id: "3",
    slug: "purple-hibiscus",
    title: "Purple Hibiscus",
    author: "Chimamanda Ngozi Adichie",
    coverUrl: "/covers/book3.jpg",
    description:
      "A coming-of-age tale about family, faith, and freedom in postcolonial Nigeria.",
    buyUrl: "https://example.com/book3",
  },
  {
    id: "4",
    slug: "dear-ijeawele",
    title: "Dear Ijeawele",
    author: "Chimamanda Ngozi Adichie",
    coverUrl: "/covers/book4.jpg",
    description:
      "A concise manifesto on raising a feminist, written as a heartfelt letter.",
  },
];

export default function BooksPreview() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      {/* Judul tengah, uppercase, condensed (pakai Oswald dari layout) */}
      <h2
        className="text-center text-3xl md:text-4xl mb-10 tracking-[0.25em] uppercase"
        style={{ fontFamily: "var(--font-oswald)" }}
      >
        Books
      </h2>

      {/* Grid 4 kolom (responsif: 1/2/4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {books.map((b) => (
          <article
            key={b.id}
            className="group relative rounded-lg overflow-hidden"
            style={{ background: "var(--card)" }}
          >
            {/* Cover full-bleed */}
            <div className="relative aspect-[3/4]">
              <Image
                src={b.coverUrl}
                alt={`${b.title} cover`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                priority
              />
            </div>

            {/* Caption di bawah cover */}
            <div className="p-3">
              <p className="text-center text-sm md:text-base" style={{ color: "var(--text)" }}>
                {b.title}
              </p>
            </div>

            {/* Hover overlay hanya di kartu yang di-hover */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: "var(--overlay)" }}
            >
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="max-w-[90%] text-center text-white space-y-3">
                  <p className="text-sm line-clamp-3">{b.description}</p>
                  <p className="text-xs opacity-90 italic">
                    Author: {b.author}
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <Link
                      href={`/books?highlight=${encodeURIComponent(b.slug)}`}
                      className="underline italic pointer-events-auto"
                    >
                      Book Details
                    </Link>
                    {b.buyUrl && (
                      <a
                        href={b.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline pointer-events-auto"
                      >
                        Buy
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Border/kontras sedikit naik saat hover */}
            <div className="absolute inset-0 ring-0 group-hover:ring-1 group-hover:ring-white/30 rounded-lg pointer-events-none" />
          </article>
        ))}
      </div>

      {/* CTA Explore More */}
      <div className="mt-12 text-center">
        <Link
          href="/books"
          className="inline-block rounded-full border px-6 py-2 transition"
          style={{ borderColor: "var(--accent)", color: "var(--text)" }}
        >
          EXPLORE MORE
        </Link>
      </div>
    </section>
  );
}
