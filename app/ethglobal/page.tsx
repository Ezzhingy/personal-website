import { fetchEthglobalData } from "@/functions/fetchPageData";
import Ethglobal from "@/app/ethglobal/ethglobal";
import JsonLd from "@/components/JsonLd";
import { getPost } from "@/constants/seo";
import { postJsonLd, postMetadata } from "@/functions/seo";

const post = getPost("ethglobal");

export const metadata = postMetadata(post);

export default function Page() {
  const exp = fetchEthglobalData();

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <Ethglobal data={exp} />
    </>
  );
}
