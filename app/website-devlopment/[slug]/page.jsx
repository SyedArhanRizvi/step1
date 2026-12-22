import WebDevServicesPage from "@/components/services/website-development/slug/WebDevServicesPage";
import React from "react";
import { notFound } from "next/navigation";
import websiteDevelopmentServices from "@/services/websiteDevelopment";

async function page({ params }) {
  const { slug } = await params;
  const pageData = websiteDevelopmentServices.filter((ob) => ob.slug === slug);
  const data = pageData[0];
  if (!data || data === undefined) {
    return notFound();
  }
  return (
    <>
      <WebDevServicesPage data={data}/>
    </>
  );
}

export default page;
