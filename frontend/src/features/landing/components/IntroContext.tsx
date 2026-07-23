s"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

export type IntroStage =
  | "loading"
  | "words"
  | "hero"
  | "complete";

type IntroContextType = {
  stage: IntroStage;
  setStage: React.Dispatch<React.SetStateAction<IntroStage>>;
};

const IntroContext = createContext<IntroContextType>({
  stage: "loading",
  setStage: () => {},
});

export function IntroProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [stage, setStage] =
    useState<IntroStage>("loading");

  const value = useMemo(
    () => ({
      stage,
      setStage,
    }),
    [stage]
  );

  return (
    <IntroContext.Provider value={value}>
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}