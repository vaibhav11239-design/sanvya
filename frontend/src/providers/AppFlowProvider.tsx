"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { AppScreen } from "./app-flow.types";

type Context = {
  screen: AppScreen;
  transitioning: boolean;
  navigate: (screen: AppScreen) => void;
};

const TRANSITION_DURATION = 650;

const AppFlowContext = createContext<Context>({
  screen: "landing",
  transitioning: false,
  navigate: () => {},
});

export function AppFlowProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [screen, setScreen] =
    useState<AppScreen>("landing");

  const [transitioning, setTransitioning] =
    useState(false);

  const navigate = useCallback((next: AppScreen) => {
  console.log("Navigating from", screen, "to", next);

  if (transitioning || next === screen) return;

  setTransitioning(true);

  window.setTimeout(() => {
    console.log("Screen changed to", next);

    window.history.pushState(
  { screen: next },
  "",
  window.location.href
);

setScreen(next);

    window.setTimeout(() => {
      setTransitioning(false);
    }, TRANSITION_DURATION);
  }, TRANSITION_DURATION);
}, [screen, transitioning]);


useEffect(() => {
  window.history.replaceState(
    { screen: "landing" },
    "",
    window.location.href
  );

  const handlePopState = (event: PopStateEvent) => {
    if (event.state?.screen) {
      setScreen(event.state.screen);
    } else {
      setScreen("landing");
    }
  };

  window.addEventListener("popstate", handlePopState);

  return () =>
    window.removeEventListener("popstate", handlePopState);
}, []);

  const value = useMemo(
    () => ({
      screen,
      transitioning,
      navigate,
    }),
    [screen, transitioning, navigate]
  );

  return (
    <AppFlowContext.Provider value={value}>
      {children}
    </AppFlowContext.Provider>
  );
}

export function useAppFlow() {
  return useContext(AppFlowContext);
}