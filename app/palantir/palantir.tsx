"use client";

import Image from "next/image";
import Markdown from "react-markdown";
import { useState, useEffect } from "react";
import { monoSans } from "@/functions/fonts";
import { imageAlts } from "@/constants/imageAlts";

export default function Palantir({ data }: { data: string[] }) {
  const [palantirViews, setPalantirViews] = useState(0);

  useEffect(() => {
    const fetchpalantirViews = async () => {
      const res = await fetch("/api/palantir");
      const data = await res.json();
      setPalantirViews(data.count);
    };
    const updatepalantirViews = async () => {
      await fetch("/api/palantir", {
        method: "POST",
      });
    };
    fetchpalantirViews();
    updatepalantirViews();
  }, []);

  const firstImage = data.findIndex((paragraph) => paragraph[0] === "/");

  return (
    <div
      className={`${monoSans.className} max-w-2xl mx-auto pt-10 text-darkBg dark:text-lightBg`}
    >
      <div className="flex flex-col gap-3 mx-10 items-start">
        <div className="divide-y-2 divide-darkBg dark:divide-lightBg">
          <div className="pb-1">
            <div className="flex items-center gap-3">
              <h1 className="font-bold text-2xl">Forward deployed in London</h1>
            </div>
            <div>
              <h2>Internship: May. 2025 - Aug. 2025</h2>
              <h2 className="italic text-sm">
                Oct. 17, 2025 • {palantirViews} views
              </h2>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {data.map((paragraph, i) => {
              if (paragraph[0] === "/") {
                return (
                  <Image
                    key={i}
                    width={600}
                    height={600}
                    src={paragraph}
                    alt={imageAlts[paragraph] ?? ""}
                    className="py-10"
                    sizes="(max-width: 672px) calc(100vw - 80px), 592px"
                    priority={i === firstImage}
                  />
                );
              }
              return (
                <Markdown key={i} className="markdown">
                  {paragraph}
                </Markdown>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
