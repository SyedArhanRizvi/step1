import CSTMSoftwareSlug from "@/components/custom-software/slug/CSTMSoftwareSlug";
import React from "react";
import { notFound } from "next/navigation";
import customSoftwareServices from "@/services/customSoftwares";

export function generateStaticParams() {
  return customSoftwareServices.map((service) => ({ slug: service.slug }));
}

async function page({ params }) {
  const { slug } = await params;
  const data = customSoftwareServices.find((obj) => obj.slug === slug);
  if (!data) {
    notFound();
  }
  // Pass only the slug: service data contains icon components that
  // cannot cross the server/client boundary as props.
  return <CSTMSoftwareSlug slug={slug} />;
}

export default page;
