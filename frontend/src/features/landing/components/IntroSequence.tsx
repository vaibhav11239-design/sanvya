"use client";

import { useEffect, useState } from "react";

type Props = {
  children: React.ReactNode;
  delay?: number;
};

export default function IntroSequence({
  children,
  delay = 0,
}: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`
        transition-all
        duration-1000
        ease-out
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }
      `}
    >
      {children}
    </div>
  );
}