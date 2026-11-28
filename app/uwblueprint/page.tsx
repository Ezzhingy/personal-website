import { fetchUwblueprintData } from "@/functions/fetchPageData";
import UwBlueprint from "@/app/uwblueprint/uwblueprint";
import JsonLd from "@/components/JsonLd";
import { getPost } from "@/constants/seo";
import { postJsonLd, postMetadata } from "@/functions/seo";

const post = getPost("uwblueprint");

export const metadata = postMetadata(post);

export default function Page() {
  const exp = fetchUwblueprintData();

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <UwBlueprint data={exp} />
    </>
  );
}
