import type { MetadataRoute } from "next";
import { HOME_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // This is a single-page portfolio. Do not list anchor fragments or the PDF download.
  return [{ url: HOME_URL }];
}
