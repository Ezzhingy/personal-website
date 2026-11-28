import { fetchCiviliaData } from "@/functions/fetchPageData";
import Civilia from "@/app/civilia/civilia";
import JsonLd from "@/components/JsonLd";
import { getPost } from "@/constants/seo";
import { postJsonLd, postMetadata } from "@/functions/seo";

const post = getPost("civilia");

export const metadata = postMetadata(post);

export default function Page() {
  const exp = fetchCiviliaData();

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <Civilia data={exp} />
    </>
  );
}
