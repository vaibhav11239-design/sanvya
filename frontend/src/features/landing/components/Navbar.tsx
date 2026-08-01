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
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="
          fixed
          inset-x-0
          top-0
          z-50
          flex
          justify-center
          px-4
          pt-5
          lg:px-8
        "
      >
        <nav
          className="
            relative
            flex
            h-[78px]
            w-full
            max-w-[1380px]
            items-center
            justify-between
            rounded-full
            border
            border-white/10
            bg-white/[0.05]
            px-6
            lg:px-10
            backdrop-blur-3xl
            shadow-[0_20px_80px_rgba(0,0,0,.35)]
            before:absolute
            before:inset-0
            before:rounded-full
            before:bg-gradient-to-r
            before:from-cyan-400/[0.05]
            before:via-transparent
            before:to-violet-400/[0.05]
            before:pointer-events-none
          "
        >
          {/* Logo */}

          <button
            onClick={() => scrollToSection("hero")}
            className="
              relative
              z-10
              flex
              flex-col
              items-start
              transition-transform
              duration-300
              hover:scale-[1.03]
            "
          >
            <h1
              className="
                bg-gradient-to-r
                from-cyan-300
                via-white
                to-violet-300
                bg-clip-text
                text-3xl
                font-black
                tracking-[0.22em]
                text-transparent
                drop-shadow-[0_0_25px_rgba(34,211,238,.30)]
              "
            >
              SĀNVYA
            </h1>

            <span
              className="
                mt-1
                text-[10px]
                font-medium
                uppercase
                tracking-[0.42em]
                text-cyan-300/75
              "
            >
              Built for Infoscions
            </span>
          </button>

          {/* Desktop Navigation */}

          <div
            className="
              absolute
              left-1/2
              hidden
              -translate-x-1/2
              items-center
              gap-10
              lg:flex
            "
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="
                  relative
                  text-[15px]
                  font-medium
                  tracking-wide
                  text-slate-300
                  transition-all
                  duration-300
                  hover:text-cyan-300
                  after:absolute
                  after:left-0
                  after:-bottom-2
                  after:h-[2px]
                  after:w-0
                  after:rounded-full
                  after:bg-cyan-300
                  after:transition-all
                  after:duration-300
                  hover:after:w-full
                "
              >
                {item.label}
              </button>
            ))}
          </div>
                    {/* Desktop CTA */}

          <div className="relative z-10 hidden lg:block">
            <Button
              onClick={() => navigate("details")}
              className="
                min-w-[210px]
                px-9
                py-4
                text-[15px]
                font-semibold
                tracking-wide
                shadow-[0_0_40px_rgba(34,211,238,.35)]
              "
            >
              Find Batchmates
            </Button>
          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="
              relative
              z-10
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              border
              border-white/10
              bg-white/5
              text-white
              transition-all
              duration-300
              hover:border-cyan-300/40
              hover:bg-cyan-400/10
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

      <motion.div
        initial={false}
        animate={{
          opacity: mobileOpen ? 1 : 0,
          y: mobileOpen ? 0 : -20,
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
        transition={{
          duration: 0.25,
        }}
        className="
          fixed
          left-4
          right-4
          top-24
          z-40
          lg:hidden
        "
      >
        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-[#09090B]/95
            p-6
            backdrop-blur-3xl
            shadow-[0_20px_60px_rgba(0,0,0,.45)]
          "
        >
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="
                  rounded-2xl
                  border
                  border-white/5
                  bg-white/[0.04]
                  px-5
                  py-4
                  text-left
                  text-[15px]
                  font-medium
                  text-white
                  transition-all
                  duration-300
                  hover:border-cyan-400/40
                  hover:bg-cyan-400/10
                  hover:text-cyan-300
                "
              >
                {item.label}
              </button>
            ))}

            <Button
              className="
                mt-4
                w-full
                py-4
                text-[15px]
                font-semibold
              "
              onClick={() => {
                setMobileOpen(false);
                navigate("details");
              }}
            >
              Find Batchmates
            </Button>
          </div>
        </div>
      </motion.div>
    </>
  );
}