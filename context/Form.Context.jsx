"use client";

import { createContext, useState } from "react";

export const PopupFormContext = createContext();

export function PopupFProvider({ children }) {
  const [showFPopup, setShowFPopup] = useState(true);

  function handleShow() {
    setShowFPopup((pr) => !pr);
  }

  function openPopup() {
    setShowFPopup(true);
  }

  function closePopup() {
    setShowFPopup(false);
  }

  return (
    <PopupFormContext.Provider
      value={{ showFPopup, handleShow, openPopup, closePopup }}
    >
      {children}
    </PopupFormContext.Provider>
  );
}
