import type { Metadata } from "next";
import PlanningGuideArticle from "@/app/components/planning-guide/PlanningGuideArticle";
import { guideCopy, guideUI } from "./copy";

const title = "Second Home Design for Family & Guests | Siamo";
const description = "Plan a second home in Riviera Maya around family stays, visiting guests, privacy and everyday comfort, with the whole home considered together.";
const path = "/guides/second-home-design-family-guests/";
const image = "/assets/mayan-sanctuary/main-lounge-3.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path, languages: { en: path, "x-default": path } },
  openGraph: { type: "article", locale: "en_US", siteName: "Siamo Design", title, description, url: path, images: [{ url: image }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function SecondHomeGuidePage() {
  return <PlanningGuideArticle copy={guideCopy} ui={guideUI} locale="en" alternateHref="/es/" />;
}
