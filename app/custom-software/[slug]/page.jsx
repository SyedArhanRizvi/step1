"use client";
import CSTMSoftwareSlug from "@/components/custom-software/slug/CSTMSoftwareSlug";
import React from "react";
import customSoftwareServices from "@/services/customSoftwares";

async function page({ params }) {
  const { slug } = await params;
  const pageData = customSoftwareServices.filter((obj) => obj.slug.match(slug));
  const data = pageData[0];
  if (!data || data === undefined) {
    return notFound();
  }
  return <CSTMSoftwareSlug data={data} />;
}

export default page;
