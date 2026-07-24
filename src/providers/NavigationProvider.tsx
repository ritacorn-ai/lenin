import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { hashForPage, pageFromHash, type AppPage } from "@/lib/navigation";

type NavigationContextValue = {
  page: AppPage;
  setPage: (page: AppPage) => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [page, setPageState] = useState<AppPage>(() =>
    typeof window === "undefined" ? "home" : pageFromHash(window.location.hash),
  );

  useEffect(() => {
    const onHash = () => setPageState(pageFromHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const setPage = (next: AppPage) => {
    const hash = hashForPage(next);
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      setPageState(next);
    }
    window.scrollTo(0, 0);
  };

  return (
    <NavigationContext.Provider value={{ page, setPage }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error("useNavigation must be used within NavigationProvider");
  return ctx;
}
