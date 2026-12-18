import { DATA } from "@/data/portfolio-data";

export const SITE_URL = new URL(DATA.portfolio).origin;
export const HOME_URL = SITE_URL;
export const SITE_NAME = DATA.name;
export const SITE_TITLE = `${SITE_NAME} | IT Coordination & Backend Engineering in Dubai`;
export const SITE_DESCRIPTION = `${SITE_NAME} is a ${DATA.title} at IPS Energy in Dubai. Explore his backend engineering projects, experience, and CV.`;
export const PUBLIC_GITHUB = "https://github.com/Marwan-Elmallah";
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/portfolio-social.png`,
  width: 1200,
  height: 630,
  alt: "Marwan Elmallah, Customer Delivery & IT Coordination and Backend Engineering in Dubai, UAE",
};

const websiteId = `${HOME_URL}#website`;
const personId = `${HOME_URL}#marwan-elmallah`;

export const PROFILE_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      alternateName: "M.Elmallah",
      url: HOME_URL,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${HOME_URL}#profile`,
      url: HOME_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": personId,
      name: SITE_NAME,
      url: HOME_URL,
      jobTitle: DATA.title,
      worksFor: { "@type": "Organization", name: "IPS Energy" },
      workLocation: { "@type": "Place", name: "Dubai, United Arab Emirates" },
      sameAs: [PUBLIC_GITHUB],
      knowsAbout: ["Customer delivery", "IT coordination", "Backend engineering", "Node.js", "NestJS"],
    },
  ],
};
