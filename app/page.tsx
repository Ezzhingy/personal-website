import type { Metadata } from "next";
import Home from "@/app/home";
import JsonLd from "@/components/JsonLd";
import { personJsonLd } from "@/functions/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <Home />
    </>
  );
}
