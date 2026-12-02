import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { addRecent, removeRecent } from "../lib/recentSearches";
import { loadRecent, saveRecent } from "./recentStore";

type ContextType = { recent: string[]; add: (city: string) => void; remove: (city: string) => void; };
const Ctx = createContext<ContextType | undefined>(undefined);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => { loadRecent().then(setRecent); }, []);

  const add = (city: string) => { setRecent((prev) => { const next = addRecent(prev, city); saveRecent(next); return next; }); };
  const remove = (city: string) => { setRecent((prev) => { const next = removeRecent(prev, city); saveRecent(next); return next; }); };

  return <Ctx.Provider value={{ recent, add, remove }}>{children}</Ctx.Provider>;
}

export function useRecentSearches() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useRecentSearches must be inside RecentSearchesProvider");
  return ctx;
}