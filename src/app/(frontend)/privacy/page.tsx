import { getSite } from "@/lib/cms";
import { meta } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import ArticleBody from "@/components/ArticleBody";

export const generateMetadata = () => meta("Privacy policy", "How Paertner LLC handles personal information on paertner.com.", "/privacy");

export default async function Privacy() {
  const s = await getSite();
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Privacy policy" }]} title="Privacy policy" />
      <article className="legal wrap">
        <ArticleBody body={s.privacy} />
      </article>
    </main>
  );
}
