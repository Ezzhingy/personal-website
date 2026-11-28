import type { ReactNode } from "react";
import React from "react";
import Providers from "@/components/Providers";
import "./globals.css";
import { Metadata } from "next";
import { hubotSans } from "@/functions/fonts";
import { SITE_DESCRIPTION, SITE_URL } from "@/constants/seo";

export const metadata: Metadata = {
  title: {
    template: "%s | Eugene Zhang",
    default: "Eugene Zhang",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Eugene Zhang",
    "University of Waterloo",
    "computer science",
    "software engineering",
  ],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    siteName: "Eugene Zhang",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`bg-lightBg dark:bg-darkBg ${hubotSans.className} relative z-10`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
