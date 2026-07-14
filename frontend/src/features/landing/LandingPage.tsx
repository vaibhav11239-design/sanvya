import Background from "./components/Background";
import Navbar from "./components/Navbar";
import MouseGlow from "./components/MouseGlow";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Testimonials from "./components/Testimonials";
import Particles from "./components/Particles";

export default function LandingPage() {
  return (
    <>
      <Background />

      <Particles />

      <MouseGlow />

      <Navbar />

      <main className="relative z-10">

        <HeroSection />

        <About />

        <Timeline />

        <Testimonials />

      </main>
    </>
  );
}