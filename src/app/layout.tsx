import type { Metadata, Viewport } from "next";
import { Anton, Figtree } from "next/font/google";
import { PORTFOLIO } from "@/data/portfolio";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: PORTFOLIO.pageTitle,
  description: PORTFOLIO.pageDescription,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${figtree.variable}`}>
      <body>
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#ff6a13] focus:text-black focus:font-semibold focus:rounded-full focus:text-xs"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
