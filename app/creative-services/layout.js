import { CREATIVE_FAQS } from "@/lib/creative-faqs";
import { serviceMetadata, serviceSchemaGraph, JsonLd } from "@/lib/seo-service";

const TITLE = "Creative Design Services in Greater Noida | Marketing Potter";
const DESCRIPTION =
  "Creative design services in Greater Noida: ad creatives, social media posts, reels and branding supporting Meta Ads and enquiries across Delhi NCR, India.";
const PATH = "/creative-services";

export const metadata = serviceMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "creative design services in Greater Noida",
    "creative agency in Greater Noida",
    "creative agency in Noida",
    "ad creative design services",
    "social media creative design services India",
    "social media design services in Delhi NCR",
    "branding services in Delhi NCR",
    "logo design services in Greater Noida",
    "graphic design services in Noida",
    "reels design and video editing services",
  ],
  ogTitle: "Creative Design Services in Greater Noida | Marketing Potter",
  ogDescription:
    "Ad creatives, social media design, reels and branding from a focused digital tech agency in Greater Noida, Delhi NCR — built to support calls, WhatsApp chats and enquiries.",
});

const schemaGraph = serviceSchemaGraph({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  serviceName: "Creative Design Services in Greater Noida",
  serviceType:
    "Ad creative design, social media design, reels and video editing, logo design and branding",
  faqs: CREATIVE_FAQS,
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Creative Services", path: PATH },
  ],
});

export default function CreativeServiceLayout({ children }) {
  return (
    <>
      <JsonLd graph={schemaGraph} />
      {children}
    </>
  );
}
