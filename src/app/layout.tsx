import type { Metadata, Viewport } from "next";
import { PORTFOLIO } from "@/data/portfolio";
import { TransitionProvider } from "@/components/CommitTransition";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Figtree:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#ff6a13] focus:text-black focus:font-semibold focus:rounded-full focus:text-xs"
        >
          Skip to content
        </a>
        <TransitionProvider>{children}</TransitionProvider>
      </body>
    </html>
  );
}
