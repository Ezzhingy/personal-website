import { fetchPalantirData } from "@/functions/fetchPageData";
import Palantir from "@/app/palantir/palantir";
import JsonLd from "@/components/JsonLd";
import { getPost } from "@/constants/seo";
import { postJsonLd, postMetadata } from "@/functions/seo";

const post = getPost("palantir");

export const metadata = postMetadata(post);

export default function Page() {
  const exp = fetchPalantirData();

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <Palantir data={exp} />
    </>
  );
}
