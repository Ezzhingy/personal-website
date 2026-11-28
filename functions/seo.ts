import type { Metadata } from "next";
import {
  PROFILE_LINKS,
  SITE_DESCRIPTION,
  SITE_URL,
  type Post,
} from "@/constants/seo";

const person = {
  "@type": "Person",
  name: "Eugene Zhang",
  url: SITE_URL,
  sameAs: PROFILE_LINKS,
};

export const personJsonLd = {
  "@context": "https://schema.org",
  ...person,
  description: SITE_DESCRIPTION,
  jobTitle: "Software Engineer",
  // A current student; switch to alumniOf after graduating.
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of Waterloo",
  },
};

export function postMetadata(post: Post): Metadata {
  const path = `/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: path,
      publishedTime: post.datePublished,
      authors: [SITE_URL],
      images: [post.image],
    },
  };
}

export function postJsonLd(post: Post) {
  const url = `${SITE_URL}/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    image: `${SITE_URL}${post.image}`,
    url,
    mainEntityOfPage: url,
    author: person,
  };
}
