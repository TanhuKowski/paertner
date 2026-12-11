import { graph } from "@/lib/seo";

/** Structured data for search engines and AI assistants. */
export default function JsonLd({ nodes }: { nodes: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(...nodes) }} />;
}
