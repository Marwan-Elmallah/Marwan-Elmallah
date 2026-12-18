import type { Metadata } from "next";
import { HOME_URL, PROFILE_GRAPH, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SOCIAL_IMAGE } from "@/lib/site";
import Portfolio from "./components/portfolio";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: HOME_URL },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    url: HOME_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_AE",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: SOCIAL_IMAGE.url, alt: SOCIAL_IMAGE.alt }],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_GRAPH).replace(/</g, "\\u003c") }} />
      <Portfolio />
    </>
  );
}
