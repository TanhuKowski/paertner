import JsonLd from "@/components/JsonLd";
import { CtaSection, PageHeader, Photo } from "@/components/ui";
import { getPosts, getPage, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, meta, webPageLd } from "@/lib/seo";
import { postPicture } from "@/lib/stock";

const DESCRIPTION = "Practical notes from Paertner on websites, SEO, social media, paid campaigns and brand content for growing businesses.";
export async function generateMetadata() {
  const m = await meta("Blog: marketing and website advice", DESCRIPTION, "/blog");
  return { ...m, alternates: { ...m.alternates, types: { "application/rss+xml": [{ url: abs("/blog/feed.xml"), title: "Paertner blog" }] } } };
}

export default async function Blog() {
  const [posts, page, site] = await Promise.all([getPosts(), getPage("blog"), getSite()]);
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Blog" }]} label="Blog" title={page?.title || "Ideas and insights"} intro={page?.intro || DESCRIPTION} />
      <section className="wrap post-grid post-grid--page" aria-label="Articles">
        {posts.length ? (
          posts.map((post, i) => (
            <a className="post-card card" key={post.id} href={"/blog/" + post.slug}>
              <span className="post-card-photo">
                <Photo picture={postPicture(post)} sizes="(max-width: 760px) 100vw, 33vw" priority={i < 3} />
              </span>
              <span className="post-card-body">
                <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
                <h2>{post.title}</h2>
                <span>{post.excerpt}</span>
              </span>
            </a>
          ))
        ) : (
          <p>New articles are on the way.</p>
        )}
      </section>
      <CtaSection site={site} />
      <JsonLd
        nodes={[
          webPageLd("/blog", "Paertner blog", DESCRIPTION, "CollectionPage"),
          breadcrumbLd([{ label: "Blog", href: "/blog" }]),
          { "@type": "Blog", "@id": abs("/blog") + "#blog", url: abs("/blog"), name: "Paertner blog", blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs("/blog/" + p.slug), datePublished: p.publishedAt })) },
        ]}
      />
    </main>
  );
}
