"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
  useRef,
} from "react";
import type { MatchmakingStep } from "./matchmaking.types";

export type MatchmakingUser = {
  userId: string;
  nickname: string;
  gender: string;
  chatType: string;
};

type Context = {
  step: MatchmakingStep;
  setStep: React.Dispatch<
    React.SetStateAction<MatchmakingStep>
  >;

  user: MatchmakingUser | null;
  setUser: React.Dispatch<
    React.SetStateAction<MatchmakingUser | null>
  >;

  roomId: string | null;
  setRoomId: React.Dispatch<
    React.SetStateAction<string | null>
  >;
};

const MatchmakingContext = createContext<Context>({
  step: "details",
  setStep: () => {},

  user: null,
  setUser: () => {},

  roomId: null,
  setRoomId: () => {},
});

export function MatchmakingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [step, setStep] =
    useState<MatchmakingStep>("details");

  const [user, setUser] =
    useState<MatchmakingUser | null>(null);

  const [roomId, setRoomId] =
    useState<string | null>(null);

  const initialized = useRef(false);

  useEffect(() => {
    console.log("STEP:", step, "ROOM:", roomId);
  }, [step, roomId]);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      return;
    }

    window.history.pushState(
      { step },
      "",
      window.location.href
    );
  }, [step]);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state?.step) {
        setStep(event.state.step);
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener(
        "popstate",
        handlePopState
      );
    };
  }, []);

  const value = useMemo(
    () => ({
      step,
      setStep,

      user,
      setUser,

      roomId,
      setRoomId,
    }),
    [step, user, roomId]
  );

  return (
    <MatchmakingContext.Provider value={value}>
      {children}
    </MatchmakingContext.Provider>
  );
}

export function useMatchmaking() {
  return useContext(MatchmakingContext);
}