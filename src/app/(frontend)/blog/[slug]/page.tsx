import ArrowIcon from "@/components/ArrowIcon";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/cms";
import { articleLd, breadcrumbLd, meta } from "@/lib/seo";
import { Breadcrumb, Button, Photo } from "@/components/ui";
import ArticleBody, { articleSections } from "@/components/ArticleBody";
import { postPicture } from "@/lib/stock";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return meta(post.title, post.excerpt, "/blog/" + post.slug, postPicture(post).src, post, post);
}

export default async function Article({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const sections = articleSections(post.body);
  const words = post.body.split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(words / 220));
  const contact = post.body.match(/\]\((\/book\?[^\s)\\]+)\)/)?.[1] || "/book#contact-form";
  const service = post.body.match(/\]\((\/services\/[^\s)\\]+)\)/)?.[1];
  const related = (await getPosts()).filter((item) => item.id !== post.id).slice(0, 3);
  const cover = postPicture(post);
  return (
    <main id="main" className="blog-article">
      <article>
        <header className="page-hero wrap">
          <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
          <h1>{post.title}</h1>
          <p className="page-lede">{post.excerpt}</p>
          <p className="article-meta">
            {post.author} · <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time> · {readingTime} min read
          </p>
        </header>
        <div className="wrap">
          <div className="page-photo">
            <Photo picture={cover} priority sizes="(max-width: 1400px) 100vw, 1320px" />
          </div>
          <div className="article-layout">
            <aside className="article-aside">
              {sections.length > 0 && (
                <nav aria-label="In this article" className="card">
                  <p className="section-label">In this article</p>
                  <ol>
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a href={"#" + section.id}>{section.label}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="card article-aside-contact">
                <p>Thinking about your own project?</p>
                <Button href="/quote" size="md">
                  Get a quote <ArrowIcon />
                </Button>
              </div>
            </aside>
            <ArticleBody body={post.body} />
          </div>
          <section className="article-cta card" aria-labelledby="article-cta-title">
            <div>
              <p className="section-label">From reading to doing</p>
              <h2 id="article-cta-title">What would you like to move forward?</h2>
              <p>Share your website, your challenge, or the idea you are working through. We will find a useful place to start.</p>
            </div>
            <div className="btn-row">
              <Button href="/quote">
                Get a quote <ArrowIcon />
              </Button>
              <Button href={contact} tone="outline">
                Send a message
              </Button>
              {service && (
                <Button href={service} tone="ghost">
                  See the service <ArrowIcon />
                </Button>
              )}
            </div>
          </section>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section wrap" aria-labelledby="related-posts-title">
          <div className="section-head">
            <h2 id="related-posts-title">Keep reading</h2>
          </div>
          <div className="post-grid">
            {related.map((item) => (
              <a className="post-card card" href={"/blog/" + item.slug} key={item.id}>
                <span className="post-card-photo">
                  <Photo picture={postPicture(item)} sizes="(max-width: 760px) 100vw, 33vw" />
                </span>
                <span className="post-card-body">
                  <h3>{item.title}</h3>
                  <span>{item.excerpt}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
      <JsonLd nodes={[articleLd(post, cover.src, words), breadcrumbLd([{ label: "Blog", href: "/blog" }, { label: post.title, href: "/blog/" + post.slug }])]} />
    </main>
  );
}
