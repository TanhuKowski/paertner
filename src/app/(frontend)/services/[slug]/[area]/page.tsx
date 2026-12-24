import ServiceAreaPage, { serviceAreaMeta } from "@/components/ServiceAreaPage";

/** Every service in every area. Digital marketing and the hand-written local SEO pages have their own routes. */
type Props = { params: Promise<{ slug: string; area: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug, area } = await params;
  return serviceAreaMeta(slug, area);
}

export default async function ServiceInArea({ params }: Props) {
  const { slug, area } = await params;
  return <ServiceAreaPage service={slug} area={area} />;
}
