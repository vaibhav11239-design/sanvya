"use client";

import Cursor from "@/components/cursor/Cursor";

import {
  AppFlowProvider,
  useAppFlow,
} from "@/providers/AppFlowProvider";

import MatchmakingPage from "@/features/matchmaking/MatchmakingPage";

import { IntroProvider } from "./components/IntroContext";

import Background from "./components/Background";
import BackgroundOverlay from "./components/BackgroundOverlay";
import MouseGlow from "./components/MouseGlow";
import Particles from "./components/Particles";
import EngineeringWords from "./components/EngineeringWords";
import IntroTimeline from "./components/IntroTimeline";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";

import About from "./components/About";
import Timeline from "./components/Timeline";
import Testimonials from "./components/Testimonials";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";

function LandingContent() {
  const { screen } = useAppFlow();

  const isLanding = screen === "landing";

  return (
    <>
      {/* Shared Background */}
      <Background />
      <Particles />
      <BackgroundOverlay />
      <MouseGlow />

      {/* Shared Cursor */}
      <Cursor />

      {isLanding ? (
        <>
          <IntroTimeline />

          <EngineeringWords />

          <Navbar />

          <main className="relative z-10">
            <HeroSection />

            <About />

            <Timeline />

            <Testimonials />

            <Feedback />

            <Footer />
          </main>
        </>
      ) : (
        <MatchmakingPage />
      )}
    </>
  );
}

export default function LandingPage() {
  return (
    <AppFlowProvider>
      <IntroProvider>
        <LandingContent />
      </IntroProvider>
    </AppFlowProvider>
  );
}