import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ConstellationBackground from "@/components/ConstellationBackground";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio-Baraaprtm.",
  description: "Website Portfolio Baraa Pratama",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* PENTING: class-nya harus ada */}
      <body
        className={`${inter.className} font-body bg-[#050505] text-white antialiased selection:bg-primary-500/30`}
      >
        <Navbar />

        <ConstellationBackground />

        {children}
      </body>
    </html>
  );
}
