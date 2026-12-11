import ArrowIcon from "@/components/ArrowIcon";
import { Button } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main id="main" className="error-page wrap">
      <span className="section-label">404</span>
      <h1>This page is not here</h1>
      <p>The page may have moved, or the address may be incomplete.</p>
      <div className="btn-row">
        <Button href="/">
          Back to the home page <ArrowIcon />
        </Button>
        <Button href="/services" tone="outline">
          See our services
        </Button>
      </div>
    </main>
  );
}
