"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Page() {
  const heroImage = "/hero-ai.png";

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero heroImage={heroImage} />
        <Features />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
