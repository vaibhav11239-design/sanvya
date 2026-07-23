"use client";

export default function BackgroundEffects() {
  return (
    <>
      <div className="absolute inset-0 -z-20 bg-[#030712]" />

      <div className="absolute left-1/2 top-1/2 -z-10 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="absolute -right-40 -top-40 -z-10 h-[650px] w-[650px] rounded-full bg-blue-500/10 blur-[170px]" />

      <div className="absolute -bottom-40 -left-40 -z-10 h-[650px] w-[650px] rounded-full bg-violet-500/10 blur-[170px]" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />

      <div className="absolute inset-0 -z-10 opacity-5 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:45px_45px]" />

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_20%,#030712_85%)]" />

      <div className="absolute left-[10%] top-[12%] h-44 w-44 rounded-full bg-cyan-400/10 blur-[90px]" />

      <div className="absolute bottom-[10%] right-[12%] h-52 w-52 rounded-full bg-sky-500/10 blur-[100px]" />

      <div className="absolute right-[25%] top-[35%] h-36 w-36 rounded-full bg-violet-500/10 blur-[80px]" />

      <div className="absolute left-0 right-0 top-0 h-64 bg-gradient-to-b from-white/5 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/40 to-transparent" />
    </>
  );
}