"use client";

import { createContext, useContext, useState } from "react";

export type PortfolioFocus = "llm" | "data";

interface FocusContextValue {
  focus: PortfolioFocus;
  setFocus: (focus: PortfolioFocus) => void;
}

const FocusContext = createContext<FocusContextValue>({
  focus: "llm",
  setFocus: () => {},
});

export function FocusProvider({ children }: { children: React.ReactNode }) {
  const [focus, setFocus] = useState<PortfolioFocus>("llm");
  return (
    <FocusContext.Provider value={{ focus, setFocus }}>
      {children}
    </FocusContext.Provider>
  );
}

export function usePortfolioFocus() {
  return useContext(FocusContext);
}
