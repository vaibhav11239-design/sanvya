"use client";

import { useEffect, useState } from "react";

import CursorDot from "./CursorDot";
import CursorRing from "./CursorRing";

export default function Cursor() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const focus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;

      if (
        el.tagName === "INPUT" ||
        el.tagName === "TEXTAREA" ||
        el.isContentEditable
      ) {
        setHide(true);
      }
    };

    const blur = () => {
      setHide(false);
    };

    document.addEventListener("focusin", focus);
    document.addEventListener("focusout", blur);

    return () => {
      document.removeEventListener("focusin", focus);
      document.removeEventListener("focusout", blur);
    };
  }, []);

  if (hide) return null;

  return (
    <>
      <CursorRing />
      <CursorDot />
    </>
  );
}