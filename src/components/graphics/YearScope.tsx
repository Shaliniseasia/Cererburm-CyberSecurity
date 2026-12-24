"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { createYearClock, type YearClock } from "@/lib/year-clock";

const YearContext = createContext<YearClock | null>(null);

/** Everything inside shares one year. */
export function YearScope({ children }: { children: ReactNode }) {
  const [clock] = useState(createYearClock);
  return <YearContext value={clock}>{children}</YearContext>;
}

/** The year of the scope around this component, or one of its own. */
export function useYearClock() {
  const shared = useContext(YearContext);
  const [own] = useState(createYearClock);
  return shared ?? own;
}
