import { AppWindow, ChartLineUp, ChatsCircle, Code, MagnifyingGlass, Megaphone, PenNib, Sparkle, Target} from "@phosphor-icons/react/dist/ssr";

/** One icon per service, found by its web address, so the same picture stands for a service everywhere. */
const ICONS: Record<string, typeof Megaphone> = {
  "digital-marketing": Megaphone,
  "websites-web-apps": Code,
  seo: MagnifyingGlass,
  "social-media": ChatsCircle,
  "paid-media": Target,
  "brand-content": PenNib,
  "business-analysis": ChartLineUp,
  "custom-software": AppWindow,
};

/** Titles as the forms list them, for places that know a service only by its name. */
const BY_TITLE: Record<string, string> = {
  "digital marketing": "digital-marketing",
  "websites & web apps": "websites-web-apps",
  seo: "seo",
  "social media": "social-media",
  "paid media": "paid-media",
  "brand & content": "brand-content",
  "business analysis": "business-analysis",
  "custom software": "custom-software",
};

export function serviceSlug(value: string) {
  const v = value.trim().toLowerCase();
  return BY_TITLE[v] || v.replace(/^.*\/services\//, "");
}

export default function ServiceIcon({ service, size = 22, weight = "regular" }: { service: string; size?: number; weight?: "regular" | "bold" | "fill" | "duotone" }) {
  const Glyph = ICONS[serviceSlug(service)] || Sparkle;
  return <Glyph size={size} weight={weight} aria-hidden />;
}
