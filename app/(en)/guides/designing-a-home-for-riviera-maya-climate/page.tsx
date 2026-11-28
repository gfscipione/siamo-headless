import type { Metadata } from "next";
import PlanningGuideArticle from "@/app/components/planning-guide/PlanningGuideArticle";
import { guideCopy, guideUI } from "./copy";

const title = "Designing for Riviera Maya’s Climate | Siamo Design";
const description = "Plan materials, furniture and indoor-outdoor spaces for your Riviera Maya home, with comfort, exposure and everyday care considered together.";
const path = "/guides/designing-a-home-for-riviera-maya-climate/";
const image = "/assets/mayan-sanctuary/main-lounge-3.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path, languages: { en: path, "x-default": path } },
  openGraph: { type: "article", locale: "en_US", siteName: "Siamo Design", title, description, url: path, images: [{ url: image }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function CoastalClimateGuidePage() {
  return <PlanningGuideArticle copy={guideCopy} ui={guideUI} locale="en" alternateHref="/es/" />;
}
