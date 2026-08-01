"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Feedback() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const MAX_LENGTH = 1000;

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!message.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8080/api/feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed");
      }

      setSuccess(true);
      setMessage("");

      setTimeout(() => {
        setSuccess(false);
      }, 3500);
    } catch {
      alert(
        "Unable to send feedback. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="feedback"
      className="
        relative
        overflow-hidden
        px-6
        py-44
        sm:px-10
        lg:px-16
        xl:px-20
      "
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="flex flex-col items-center text-center"
        >
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-cyan-400/30
              bg-cyan-400/10
              px-6
              py-2
              text-sm
              font-medium
              text-cyan-300
            "
          >
            Anonymous Feedback
          </span>

          <h2
            className="
              mt-12
              max-w-4xl
              text-center
              text-4xl
              font-black
              leading-tight
              text-white
              sm:text-5xl
              lg:text-6xl
            "
          >
            Help Us Build a Better

            <span
              className="
                bg-gradient-to-r
                from-cyan-300
                via-white
                to-violet-300
                bg-clip-text
                text-transparent
              "
            >
              {" "}
              SĀNVYA
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-10
              max-w-3xl
              text-center
              text-lg
              leading-9
              text-slate-400
            "
          >
            Every suggestion from our

            <span className="font-semibold text-cyan-300">
              {" "}
              Infoscions{" "}
            </span>

            community helps us improve.
            Your identity is never shared.
            Only your anonymous message
            is delivered directly to our team.
          </p>
        </motion.div>

        {/* ================= FORM ================= */}

        <motion.form
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.15,
            duration: 0.8,
          }}
          onSubmit={handleSubmit}
          className="
            mt-20
            rounded-[40px]
            border
            border-white/10
            bg-white/[0.05]
            p-10
            backdrop-blur-3xl
            shadow-[0_0_60px_rgba(0,255,255,.05)]
            sm:p-14
            lg:p-16
          "
        >
          <label
            className="
              mb-5
              block
              text-xl
              font-semibold
              text-white
            "
          >
            Your Anonymous Message
          </label>

          <textarea
            value={message}
            onChange={(e) =>
              setMessage(
                e.target.value.slice(
                  0,
                  MAX_LENGTH
                )
              )
            }
            rows={9}
            placeholder="Share your suggestions, report bugs, request features, or tell us how SĀNVYA can become the best platform for Infoscions..."
            className="
              w-full
              rounded-[28px]
              border
              border-white/10
              bg-black/20
              p-7
              text-lg
              leading-8
              text-white
              outline-none
              transition-all
              duration-300
              placeholder:text-slate-500
              focus:border-cyan-400
              focus:ring-2
              focus:ring-cyan-400/20
              resize-none
            "
          />

          <div className="mt-5 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Completely anonymous • Your email is never required
            </p>

            <p className="text-sm font-medium text-cyan-300">
              {message.length}/{MAX_LENGTH}
            </p>
          </div>
                    {success && (
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
                mt-8
                rounded-3xl
                border
                border-emerald-400/30
                bg-emerald-400/10
                p-6
                text-center
                text-emerald-300
                backdrop-blur-xl
              "
            >
              🎉 Thank you! Your anonymous feedback has been sent
              successfully.
            </motion.div>
          )}

          <div
            className="
              mt-12
              flex
              flex-col
              gap-10
              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            <div
              className="
                grid
                gap-4
                text-slate-300
              "
            >
              {[
                "💡 Suggest new features",
                "🐞 Report bugs or UI issues",
                "❤️ Help improve the Infoscions experience",
              ].map((item) => (
                <div
                  key={item}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-white/5
                    bg-white/[0.03]
                    px-5
                    py-4
                  "
                >
                  <span className="text-base font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="
                flex
                h-16
                min-w-[280px]
                items-center
                justify-center
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                to-violet-500
                px-10
                text-lg
                font-semibold
                text-white
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-[0_0_35px_rgba(34,211,238,.35)]
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {loading ? (
                <span className="flex items-center gap-3">
                  <motion.span
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      ease: "linear",
                    }}
                    className="
                      h-5
                      w-5
                      rounded-full
                      border-2
                      border-white
                      border-t-transparent
                    "
                  />

                  Sending...
                </span>
              ) : (
                "Send Anonymous Feedback"
              )}
            </button>
          </div>
        </motion.form>

        {/* ================= FOOTER CARD ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.25,
            duration: 0.8,
          }}
          className="
            mx-auto
            mt-24
            max-w-5xl
            rounded-[40px]
            border
            border-cyan-400/20
            bg-gradient-to-r
            from-cyan-500/10
            via-white/[0.05]
            to-violet-500/10
            p-10
            text-center
            backdrop-blur-3xl
            sm:p-14
          "
        >
          <h3
            className="
              text-3xl
              font-bold
              text-white
            "
          >
            Every Suggestion Matters 💙
          </h3>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-lg
              leading-9
              text-slate-300
            "
          >
            SĀNVYA is being built for every Infoscion.
            Whether it's a feature request,
            UI improvement,
            bug report,
            or a completely new idea,
            your anonymous feedback helps shape
            the future of the platform.
          </p>
        </motion.div>
              </div>
    </section>
  );
}