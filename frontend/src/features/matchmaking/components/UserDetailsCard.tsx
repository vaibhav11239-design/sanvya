"use client";

import { useState } from "react";

import Card from "@/components/ui/Card";
import { useMatchmaking } from "../MatchmakingProvider";

export default function UserDetailsCard() {
  const {
    user,
    setStep,
    setUser,
  } = useMatchmaking();

  const [nickname, setNickname] = useState(
    user?.nickname ?? ""
  );

  const [gender, setGender] = useState(
    user?.gender ?? ""
  );

  const [chatType, setChatType] = useState(
    user?.chatType ?? "Text"
  );

  const [thought, setThought] = useState("");

  function handleContinue() {
    if (nickname.trim().length < 3) {
      alert("Nickname must be at least 3 characters.");
      return;
    }

    if (!gender) {
      alert("Please select your gender.");
      return;
    }

    setUser({
      userId: user?.userId ?? crypto.randomUUID(),
      nickname,
      gender,
      chatType,
    });

    setStep("searching");
  }

  return (
    <Card
      className="
        relative
        mx-auto
        w-full
        max-w-2xl
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-10
        backdrop-blur-xl
      "
    >
      <div className="space-y-8">

        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
            Begin
          </p>

          <h2 className="mt-3 text-4xl font-bold text-white">
            Tell us a little about you.
          </h2>

          <p className="mt-3 text-slate-400">
            No accounts. No names. Just enough to begin a conversation.
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-300">
            Nickname
          </label>

          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Choose any nickname"
            className="
              w-full
              rounded-xl
              border
              border-white/10
              bg-white/5
              px-5
              py-4
              text-white
              caret-cyan-300
              outline-none
              transition
              focus:border-cyan-400
              "
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm text-slate-300">
            Gender
          </label>

          <div className="flex flex-wrap gap-3">
            {[
              "Male",
              "Female",
              "Prefer not to say",
            ].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setGender(item)}
                className={`
                  rounded-xl
                  border
                  px-5
                  py-3
                  transition-all
                  ${
                    gender === item
                      ? "border-cyan-400 bg-cyan-400 text-black"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400"
                  }
                `}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm text-slate-300">
            Chat Type
          </label>

          <div className="flex gap-3">
            {[
              "Text",
              "Audio",
              "Video",
            ].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setChatType(item)}
                className={`
                  rounded-xl
                  border
                  px-5
                  py-3
                  transition-all
                  ${
                    chatType === item
                      ? "border-cyan-400 bg-cyan-400 text-black"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400"
                  }
                `}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-300">
            What's on your mind? (optional)
          </label>

          <textarea
            rows={4}
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="Share a thought..."
            className="
              w-full
              resize-none
              rounded-xl
              border
              border-white/10
              bg-white/5
              px-5
              py-4
              text-white
              caret-cyan-300
              outline-none
              transition
              focus:border-cyan-400
              "
          />
        </div>

        <button
          onClick={handleContinue}
          className="
            w-full
            rounded-xl
            bg-cyan-400
            py-4
            text-lg
            font-semibold
            text-black
            transition-all
            hover:scale-[1.02]
          "
        >
          Continue
        </button>

      </div>
    </Card>
  );
}