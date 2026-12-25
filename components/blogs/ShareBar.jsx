"use client";

import { useState } from "react";
import { FiLink, FiShare2 } from "react-icons/fi";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";

const enc = encodeURIComponent;
const NETWORKS = [
  { name: "WhatsApp", Icon: FaWhatsapp, url: (u, t) => `https://wa.me/?text=${enc(`${t} ${u}`)}` },
  { name: "LinkedIn", Icon: FaLinkedinIn, url: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(u)}` },
  { name: "Facebook", Icon: FaFacebookF, url: (u) => `https://www.facebook.com/sharer/sharer.php?u=${enc(u)}` },
  { name: "X", Icon: FaXTwitter, url: (u, t) => `https://twitter.com/intent/tweet?url=${enc(u)}&text=${enc(t)}` },
];
const btn = "flex h-8 w-8 items-center justify-center border border-[#011120]/10 text-[#495464] transition hover:border-[#ad459e] hover:text-[#ad459e]";

export default function ShareBar({ title }) {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Link copied");
    } catch {
      setStatus("Copy the link from the address bar");
    }
  };

  const nativeShare = async () => {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title, url: window.location.href });
    } catch {
      // The visitor closed the share sheet.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {NETWORKS.map(({ name, Icon, url }) => (
        <button key={name} type="button" className={btn} aria-label={`Share on ${name}`} title={`Share on ${name}`}
          onClick={() => window.open(url(window.location.href, title), "_blank", "noopener,noreferrer")}>
          <Icon className="h-3.5 w-3.5" />
        </button>
      ))}
      <button type="button" className={btn} aria-label="Copy link" title="Copy link" onClick={copy}>
        <FiLink className="h-3.5 w-3.5" />
      </button>
      <button type="button" className={btn} aria-label="More sharing options" title="More" onClick={nativeShare}>
        <FiShare2 className="h-3.5 w-3.5" />
      </button>
      <span role="status" className="text-xs text-[#495464]">{status}</span>
    </div>
  );
}