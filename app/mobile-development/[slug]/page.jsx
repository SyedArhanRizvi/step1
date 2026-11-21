"use client"
import MobileDevSlugPage from "@/components/mobile-development/slug/MobileDevSlugPage";
import React from "react";
import mobileDevelopmentServices from "@/services/mobileDevelopment";

async function page({ params }) {
  const { slug } = await params;
  const pageData = mobileDevelopmentServices.filter((ob) => ob.slug === slug);
  const data = pageData[0];
  if (!data || data === undefined) {
    return notFound();
  }
  return (
    <>
      <MobileDevSlugPage data={data}/>
    </>
  );
}

export default page;
