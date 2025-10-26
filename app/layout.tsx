// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Oswald } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400","600","700"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "Akhmad Shunhaji",
  description: "Writer portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${oswald.variable} bg-[#262727] text-[#E7E2D9]`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}