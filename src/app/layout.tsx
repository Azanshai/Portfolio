import type { Metadata, Viewport } from "next";
import { site } from "@/content";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} · ${site.role}`,
  description: `${site.name}, ${site.role.toLowerCase()}. ${site.intro} ${site.education.diploma} (${site.education.short}), ${site.education.institute}.`,
};

export const viewport: Viewport = { themeColor: "#07080c" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
