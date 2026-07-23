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
    } catch (error) {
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
        px-5
        py-24
        sm:px-8
        lg:px-12
      "
    >
      <div className="mx-auto max-w-5xl">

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
            duration: 0.8,
          }}
          className="text-center"
        >
          <span
            className="
              inline-flex
              rounded-full
              border
              border-cyan-400/30
              bg-cyan-400/10
              px-5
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
              mt-8
              text-4xl
              font-black
              text-white
              sm:text-5xl
              lg:text-6xl
            "
          >
            Help Us Build a Better
            <span className="bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-transparent">
              {" "}
              SĀNVYA
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-lg
              leading-8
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
            Only your anonymous message is
            delivered directly to our team.
          </p>
        </motion.div>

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
            mt-16
            rounded-[2rem]
            border
            border-white/10
            bg-white/5
            p-8
            backdrop-blur-2xl
            shadow-[0_0_60px_rgba(0,255,255,.05)]
            sm:p-12
          "
        >
          <label
            className="
              mb-4
              block
              text-lg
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
            rows={8}
            placeholder="Share your suggestions, report bugs, request features, or tell us how SĀNVYA can become the best platform for Infoscions..."
            className="
              w-full
              rounded-3xl
              border
              border-white/10
              bg-black/20
              p-6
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

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Completely anonymous • Your email is never required
            </p>

            <p className="text-sm text-cyan-300">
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
                mt-6
                rounded-2xl
                border
                border-emerald-400/30
                bg-emerald-400/10
                p-5
                text-center
                text-emerald-300
              "
            >
              🎉 Thank you! Your anonymous feedback has been sent
              successfully.
            </motion.div>
          )}

          <div
            className="
              mt-10
              flex
              flex-col
              gap-4
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <div className="text-sm leading-7 text-slate-400">
              <p>💡 Suggest new features</p>
              <p>🐞 Report bugs or UI issues</p>
              <p>❤️ Help improve the Infoscions experience</p>
            </div>

            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                to-violet-500
                px-10
                py-4
                font-semibold
                text-white
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-[0_0_30px_rgba(34,211,238,.35)]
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

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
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
            mt-16
            max-w-4xl
            rounded-[2rem]
            border
            border-cyan-400/20
            bg-gradient-to-r
            from-cyan-500/10
            via-white/5
            to-violet-500/10
            p-8
            text-center
            backdrop-blur-2xl
            sm:p-10
          "
        >
          <h3 className="text-2xl font-bold text-white">
            Every Suggestion Matters 💙
          </h3>

          <p className="mt-5 leading-8 text-slate-300">
            SĀNVYA is being built for every Infoscion. Whether it's a
            feature request, UI improvement, bug report or a completely
            new idea, your anonymous feedback helps shape the future of
            the platform.
          </p>
        </motion.div>
      </div>
    </section>
  );
}