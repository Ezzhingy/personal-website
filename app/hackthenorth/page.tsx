import { fetchHackthenorthData } from "@/functions/fetchPageData";
import HackTheNorth from "@/app/hackthenorth/hackthenorth";
import JsonLd from "@/components/JsonLd";
import { getPost } from "@/constants/seo";
import { postJsonLd, postMetadata } from "@/functions/seo";

const post = getPost("hackthenorth");

export const metadata = postMetadata(post);

export default function Page() {
  const exp = fetchHackthenorthData();

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <HackTheNorth data={exp} />
    </>
  );
}
