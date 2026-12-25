"use client";

import { useEffect, useRef } from "react";

const START_AT = 2; // seconds: every loop begins here

export default function ShowcaseMedia({ src, alt }) {
  const ref = useRef(null);
  const isVideo = /\.(mp4|webm)$/i.test(src);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const play = () => video.play().catch(() => {});
    const seek = () => {
      video.currentTime = video.duration > START_AT ? START_AT : 0;
    };
    const restart = () => {
      seek();
      play();
    };
    video.addEventListener("loadedmetadata", seek);
    video.addEventListener("ended", restart);
    if (video.readyState >= 1) seek();
    // Download and play only when the video is near the screen.
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : video.pause()),
      { rootMargin: "200px" }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("loadedmetadata", seek);
      video.removeEventListener("ended", restart);
    };
  }, []);

  if (!isVideo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={encodeURI(src)} alt={alt} loading="lazy" decoding="async" className="block w-full rounded-3xl shadow-xl" />;
  }

  return (
    <video
      ref={ref}
      src={src.replace("/upload/", "/upload/q_auto/")}
      poster={src.replace("/upload/", `/upload/so_${START_AT},q_auto/`).replace(/\.mp4$/, ".jpg")}
      aria-label={alt}
      muted
      playsInline
      preload="none"
      className="block aspect-video w-full rounded-3xl bg-[#011120] object-contain shadow-xl"
    />
  );
}