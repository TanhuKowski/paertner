import { withoutEffectiveDate } from "@/lib/legal";
import { getSite } from "@/lib/cms";
import { meta } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import ArticleBody from "@/components/ArticleBody";

export const generateMetadata = () => meta("Terms of use", "The terms for using paertner.com, the website of Paertner LLC.", "/terms");

export default async function Terms() {
  const s = await getSite();
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Terms of use" }]} title="Terms of use" />
      <article className="legal wrap">
        <ArticleBody body={withoutEffectiveDate(s.terms)} />
      </article>
    </main>
  );
}
