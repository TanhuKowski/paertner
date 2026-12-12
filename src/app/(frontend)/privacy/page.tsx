import { withAnalyticsNotice, withoutEffectiveDate } from "@/lib/legal";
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
        <ArticleBody body={withAnalyticsNotice(withoutEffectiveDate(s.privacy))} />
        <div className="blog-body">
          <h2>Website assistant</h2>
          <p>
            The chat assistant on this website writes its answers with an AI model. What you type in the chat is sent to our AI service provider to produce the answer, and the conversation is kept in your browser until you close the tab. Please do not share sensitive details in the chat. If you use
            its details form, we receive your name, email address and message and use them to reply to you, as with our contact form.
          </p>
        </div>
      </article>
    </main>
  );
}
