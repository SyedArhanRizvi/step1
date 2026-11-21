"use client"
import AiSolutionPageSlug from "@/components/services/ai-solutions/slug/AiSolutionPageSlug";
import React from "react";
import aiSolutions from "@/services/aiSulutions";
import { notFound } from "next/navigation";

async function page({ params }) {
  const { slug } = await params;

  const data = aiSolutions.find((obj) => obj.slug === slug);

  if (!data) {
    return notFound();
  }
  return <AiSolutionPageSlug data={data} />;
}

export default page;
