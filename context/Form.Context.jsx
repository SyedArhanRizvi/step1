"use client";

import { createContext, useState } from "react";

export const PopupFormContext = createContext();

export function PopupFProvider({ children }) {
  const [showFPopup, setShowFPopup] = useState(true);

  function handleShow() {
    setShowFPopup((pr) => !pr);
  }

  return (
    <PopupFormContext.Provider value={{ showFPopup, handleShow }}>
      {children}
    </PopupFormContext.Provider>
  );
}
