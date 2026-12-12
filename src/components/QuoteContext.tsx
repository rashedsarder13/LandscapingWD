"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type QuoteContextValue = {
  service: string;
  setService: (service: string) => void;
  /** Pre-selects a service (optional) and takes the visitor to the enquiry form. */
  requestQuote: (service?: string) => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState("");

  const requestQuote = useCallback((next?: string) => {
    if (next) setService(next);
    const target = document.getElementById("contact");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#contact");
    window.setTimeout(() => {
      document.getElementById("enquiry-name")?.focus({ preventScroll: true });
    }, 650);
  }, []);

  const value = useMemo(() => ({ service, setService, requestQuote }), [service, requestQuote]);
  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}
