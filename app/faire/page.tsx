import { fetchFaireData } from "@/functions/fetchPageData";
import Faire from "@/app/faire/faire";
import JsonLd from "@/components/JsonLd";
import { getPost } from "@/constants/seo";
import { postJsonLd, postMetadata } from "@/functions/seo";

const post = getPost("faire");

export const metadata = postMetadata(post);

export default function Page() {
  const exp = fetchFaireData();

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <Faire data={exp} />
    </>
  );
}
