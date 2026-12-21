"use client";
import React, { useRef, useEffect } from "react";

// Free rich-text editor (no paid service): formatting toolbar + HTML output,
// matching the HTML body format the public blog pages already render.
export default function RichTextEditor({ value, onChange }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== (value || "")) ref.current.innerHTML = value || "";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const exec = (cmd, arg) => {
    document.execCommand(cmd, false, arg);
    ref.current?.focus();
    onChange(ref.current.innerHTML);
  };
  const btn = "px-3 py-1.5 rounded-lg border border-[#0a211f]/15 bg-white text-sm font-semibold hover:bg-[#0a211f] hover:text-white transition";
  return (
    <div className="rounded-2xl border border-[#0a211f]/20 bg-white overflow-hidden">
      <div className="flex flex-wrap gap-2 p-3 border-b border-[#0a211f]/10 bg-[#f7f9f2]">
        <button type="button" className={btn} onClick={() => exec("bold")}>Bold</button>
        <button type="button" className={btn} onClick={() => exec("italic")}>Italic</button>
        <button type="button" className={btn} onClick={() => exec("formatBlock", "h2")}>H2</button>
        <button type="button" className={btn} onClick={() => exec("formatBlock", "h3")}>H3</button>
        <button type="button" className={btn} onClick={() => exec("formatBlock", "p")}>Paragraph</button>
        <button type="button" className={btn} onClick={() => exec("insertUnorderedList")}>• List</button>
        <button type="button" className={btn} onClick={() => exec("insertOrderedList")}>1. List</button>
        <button type="button" className={btn} onClick={() => exec("formatBlock", "blockquote")}>Quote</button>
        <button type="button" className={btn} onClick={() => { const url = prompt("Link URL"); if (url) exec("createLink", url); }}>Link</button>
        <button type="button" className={btn} onClick={() => { const url = prompt("Image URL (upload above and paste the Cloudinary link)"); if (url) exec("insertImage", url); }}>Image</button>
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={() => onChange(ref.current.innerHTML)}
        className="min-h-[320px] p-5 outline-none leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:my-4 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:my-3 [&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic [&_img]:rounded-xl [&_img]:my-4"
        aria-label="Blog content editor"
      />
    </div>
  );
}
