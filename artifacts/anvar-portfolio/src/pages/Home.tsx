import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import Portfolio from "@/components/sections/Portfolio";
import Partners from "@/components/sections/Partners";
import Articles from "@/components/sections/Articles";
import Videos from "@/components/sections/Videos";
import Endorsements from "@/components/sections/Endorsements";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  // Enforce dark mode on the whole page since it's a dark-only design
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Journey />
        <Portfolio />
        <Partners />
        <Articles />
        <Videos />
        <Endorsements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
