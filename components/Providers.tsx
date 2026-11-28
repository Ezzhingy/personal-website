"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import Nav from "@/components/Nav";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Footer pulls in react-select, so keep it out of the initial bundle.
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider enableSystem={true} attribute="class">
      <Nav />
      {children}
      <Footer />
      <Analytics />
      <SpeedInsights />
    </ThemeProvider>
  );
}
