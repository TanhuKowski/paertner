import { getSite } from "@/lib/cms";
import { llmsText } from "@/lib/llms";

export const dynamic = "force-dynamic";

export async function GET() {
  const site = await getSite();
  if (!site.allowIndexing) return new Response("Not found", { status: 404 });
  return new Response(await llmsText(false), { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
