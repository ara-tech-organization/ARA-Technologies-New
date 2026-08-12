import { PageHero } from "../components/sections/PageHero";
import { PageMeta } from "../components/layout/PageMeta";

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page Not Found | ARA Technologies" description="The page you're looking for doesn't exist." />
      <PageHero
        eyebrow="404"
        h1="This Page Wandered Off"
        body="The page you're looking for doesn't exist. Head back home or reach out if you think this is a mistake."
        primaryCta={{ label: "Back to Home", to: "/" }}
      />
    </>
  );
}
