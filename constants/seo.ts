export const SITE_URL = "https://eugenezhang.me";

export const SITE_DESCRIPTION =
  "Eugene Zhang, a software engineer joining OpenAI in San Francisco. Stories from internships at Databricks, Palantir, Faire and more.";

export const PROFILE_LINKS = [
  "https://www.linkedin.com/in/eugene-ezzhang",
  "https://github.com/Ezzhingy",
];

export type Post = {
  slug: string;
  title: string;
  description: string;
  // ISO date the post was published (matches the date shown on the post).
  datePublished: string;
  image: string;
};

// Blog posts, newest first. Used for page metadata, structured data and the sitemap.
export const posts: Post[] = [
  {
    slug: "databricks",
    title: "Cache hits (and misses) at Databricks",
    description:
      "Choosing depth over breadth: a winter on the caching team at Databricks, from stateless services to auto-sharding and Google's LInK store.",
    datePublished: "2026-08-03",
    image: "/databricks/databricks.jpeg",
  },
  {
    slug: "palantir",
    title: "Forward deployed in London",
    description:
      "What a forward deployed software engineer actually does: a summer interning at Palantir in London, building for insurance and retail clients.",
    datePublished: "2025-10-17",
    image: "/palantir/pltr-home.png",
  },
  {
    slug: "ethglobal",
    title: "Travelling the world with ETH",
    description:
      "Four months interning at ETHGlobal, building for one of web3's biggest ecosystems at hackathons in Singapore, San Francisco and Bangkok.",
    datePublished: "2024-12-24",
    image: "/ethglobal/ethglobal-main.jpeg",
  },
  {
    slug: "faire",
    title: "A day in the life at Faire",
    description:
      "A software engineering internship at Faire in Toronto, on the Faire Direct growth team: building an email composer and auto-extending promotions.",
    datePublished: "2024-12-30",
    image: "/faire/faire-home.jpeg",
  },
  {
    slug: "civilia",
    title: "First co-op jitters",
    description:
      "Landing a first co-op in a tough market, then building an internal tool end to end as a software developer at Civilia, a transit technology company.",
    datePublished: "2024-01-10",
    image: "/civilia/logo-civilia.jpeg",
  },
  {
    slug: "hackthenorth",
    title: "Frontend at Canada's biggest hackathon",
    description:
      "Eight months as a frontend developer and organizer at Hack the North, building the 10th anniversary website, a travel tool and more.",
    datePublished: "2024-01-04",
    image: "/hackthenorth/htn-preview-img.jpeg",
  },
  {
    slug: "uwblueprint",
    title: "Helping out the Children's Aid Society",
    description:
      "A year building tech for social good with UW Blueprint's Children's Aid Society team, from first-time developer to technical lead.",
    datePublished: "2024-01-04",
    image: "/uwblueprint/bp-preview.jpeg",
  },
];

// Project pages. They're no longer linked from the home page but are still live.
export const projectSlugs = [
  "pocketdoc",
  "memory",
  "dontleafme",
  "sentiview",
  "journal4me",
];

export function getPost(slug: string): Post {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown post: ${slug}`);
  return post;
}
