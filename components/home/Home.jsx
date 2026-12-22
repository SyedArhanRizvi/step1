import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S5 from "./sections/S5";
import S6 from "./sections/S6";
import S7 from "./sections/S7";
import S8 from "./sections/S8";
import S9 from "./sections/S9";
import S10 from "./sections/S10";
import S11 from "./sections/S11";
import SeoContent from "./sections/SeoContent";
import CustomerStories from "@/components/customer-stories/CustomerStories";
import BlogCards from "@/components/blogs/BlogCards";
import staticBlogs from "@/public/blogs/blogs";

function Home() {
  return (
    <>
      <S1></S1>
      <S2></S2>
      <S3></S3>
      <S4></S4>
      <S5></S5>
      <S6></S6>
      {/* <S7></S7> */}
      <S8></S8>
      <S9></S9>
      <S10></S10>
      <CustomerStories />
      <SeoContent></SeoContent>
      <BlogCards
        blogs={staticBlogs.slice(0, 2)}
        eyebrow="From Our Blog"
        heading="Latest insights for growing businesses"
        intro="Practical reading on digital marketing, websites and AI from Marketing Potter in Greater Noida, Delhi NCR."
      />
      {/* <S11></S11> */}
    </>
  );
}

export default Home;
