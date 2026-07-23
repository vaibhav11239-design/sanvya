"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { useAppFlow } from "@/providers/AppFlowProvider";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Features", id: "features" },
  { label: "Feedback", id: "feedback" },
];

export default function Navbar() {
  const { navigate } = useAppFlow();

  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:px-6 md:pt-6"
      >
        <nav
          className="
            flex
            w-full
            max-w-7xl
            items-center
            justify-between
            rounded-2xl
            border
            border-white/10
            bg-black/20
            px-5
            py-4
            backdrop-blur-2xl
            shadow-[0_10px_50px_rgba(0,0,0,.35)]
            md:rounded-full
            md:px-8
          "
        >
          {/* Logo */}

          <button
            onClick={() => scrollToSection("hero")}
            className="text-left"
          >
            <h1 className="bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-2xl font-black tracking-[0.18em] text-transparent">
              SĀNVYA
            </h1>

            <p className="mt-1 text-xs tracking-[0.28em] text-cyan-300/80">
              WELCOME INFOSCIONS
            </p>
          </button>

          {/* Desktop Navigation */}

          <div className="hidden items-center gap-10 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="
                  text-sm
                  font-medium
                  text-slate-300
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:text-cyan-300
                "
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}

          <div className="hidden lg:block">
            <Button
              className="px-6 py-3"
              onClick={() => navigate("details")}
            >
              Find Batchmates
            </Button>
          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-white/5
              text-white
              transition
              hover:border-cyan-300
              lg:hidden
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="
            fixed
            left-4
            right-4
            top-24
            z-40
            rounded-3xl
            border
            border-white/10
            bg-[#09090B]/95
            p-6
            backdrop-blur-2xl
            lg:hidden
          "
        >
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="
                  rounded-xl
                  border
                  border-white/5
                  bg-white/5
                  py-4
                  text-left
                  text-white
                  transition
                  hover:border-cyan-400/40
                  hover:bg-cyan-400/10
                  hover:text-cyan-300
                "
              >
                {item.label}
              </button>
            ))}

            <Button
              className="mt-2 w-full"
              onClick={() => {
                setMobileOpen(false);
                navigate("details");
              }}
            >
              Find Nearby Infoscions
            </Button>
          </div>
        </motion.div>
      )}
    </>
  );
}