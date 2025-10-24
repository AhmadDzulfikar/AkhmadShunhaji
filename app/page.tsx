// app/page.tsx
import Image from "next/image";
import Link from "next/link";
import BooksPreview from "./components/BooksPreview";
import ThemeToggle from "./components/ThemeToggle";

export default function HomePage() {
  return (
    <main>
      {/* Section About (dibuka tepat di bawah navbar) */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Kolom kiri: foto potret */}
          <div className="relative">
            <div className="p-4 bg-[#2E2F2F] rounded-lg">
              <Image
                src="/portrait.jpg"
                alt="Akhmad Shunhaji portrait"
                width={800}
                height={1000}
                className="w-full h-auto object-cover rounded"
                priority
              />
            </div>
          </div>

          {/* Kolom kanan: paragraf panjang */}
          <div>
            {/* Tanpa heading besar; fokus ke isi biografi */}
            <p className="text-lg leading-8 text-[#DCD6CC]">
              Akhmad Shunhaji adalah penulis yang berfokus pada ...
              {/* ganti dengan biografi nyata */}
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
              dictum, nibh nec congue consequat, tortor mi lacinia mauris, vitae
              feugiat nunc arcu id lectus. Pellentesque habitant morbi tristique
              senectus et netus et malesuada fames ac turpis egestas. Integer
              congue justo sed libero ultrices, non condimentum sem hendrerit.
            </p>

            {/* CTA READ MORE berbentuk pil/outline hijau kebiruan */}
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-block rounded-full border px-6 py-2 transition"
                style={{
                  borderColor: "#39AEA9",
                  color: "#CFEAE9",
                }}
              >
                READ MORE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKS preview */}
      <BooksPreview />

      {/* Toggle tema pojok kiri bawah */}
      <ThemeToggle />

      {/* Section lain untuk HOME bisa menyusul (Featured Books, Latest Blog, dst.) */}
    </main>
  );
}
