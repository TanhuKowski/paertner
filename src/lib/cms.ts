import "server-only";
import { getPayload } from "payload";
import config from "@payload-config";
import { cache } from "react";
import type { Site, Service } from "./content";
export const cms = cache(() => getPayload({ config }));
export const getSite = cache(async () => {
  const data = await (await cms()).findGlobal({ slug: "site" });
  return {
    ...data,
    // The work pages are gone; a menu saved before that may still list them.
    nav: (data.nav || []).filter((item) => !item.href.startsWith("/work")),
    faqs: data.faqs || [],
    methodSteps: data.methodSteps || [],
    principles: data.principles || [],
  } as unknown as Site;
});
export const getServices = cache(async () => {
  const r = await (
    await cms()
  ).find({
    collection: "services",
    sort: "number",
    limit: 100,
    depth: 1,
    overrideAccess: false,
  });
  return r.docs as unknown as (Omit<Service, "deliverables"> & {
    deliverables: { label: string }[];
  })[];
});
export const getPage = cache(async (slug: string) => {
  const r = await (
    await cms()
  ).find({ collection: "pages", where: { slug: { equals: slug } }, limit: 1 });
  return r.docs[0] as unknown as
    | {
        title: string;
        intro: string;
        seoTitle?: string;
        seoDescription?: string;
        image?: import("./content").Media | null;
        seoImage?: import("./content").Media | null;
        canonicalURL?: string;
        noIndex?: boolean;
        updatedAt?: string;
      }
    | undefined;
});

export const getPosts = cache(async () => {
  const result = await (await cms()).find({ collection: "posts", where: { _status: { equals: "published" } }, sort: "-publishedAt", limit: 100, depth: 1, overrideAccess: false });
  return result.docs;
});
export const getPost = cache(async (slug: string) => {
  const result = await (await cms()).find({ collection: "posts", where: { and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }] }, limit: 1, depth: 1, overrideAccess: false });
  return result.docs[0];
});
