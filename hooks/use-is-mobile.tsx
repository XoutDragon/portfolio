import { useSyncExternalStore } from "react";

// Matches Tailwind's `md` breakpoint (768px)
const QUERY = "(max-width: 767px)";

const subscribe = (callback: () => void) => {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};

const getSnapshot = () => window.matchMedia(QUERY).matches;

// The screen size is unknown on the server, so return null until hydrated
const getServerSnapshot = () => null;

export const useIsMobile = (): boolean | null =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
