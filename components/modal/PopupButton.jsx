"use client";

import React, { useContext } from "react";
import { PopupFormContext } from "@/context/Form.Context";

// Button that opens the enquiry popup form instead of navigating away.
// Use for primary CTAs such as "Contact Us", "Get Started" and "Get a Quote".
export default function PopupButton({
  children,
  className = "",
  onClick,
  ...props
}) {
  const { openPopup } = useContext(PopupFormContext);

  return (
    <button
      type="button"
      className={className}
      onClick={(event) => {
        if (onClick) onClick(event);
        openPopup();
      }}
      {...props}
    >
      {children}
    </button>
  );
}
