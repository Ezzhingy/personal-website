import { fetchDatabricksData } from "@/functions/fetchPageData";
import Databricks from "@/app/databricks/databricks";
import JsonLd from "@/components/JsonLd";
import { getPost } from "@/constants/seo";
import { postJsonLd, postMetadata } from "@/functions/seo";

const post = getPost("databricks");

export const metadata = postMetadata(post);

export default function Page() {
  const exp = fetchDatabricksData();

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <Databricks data={exp} />
    </>
  );
}
