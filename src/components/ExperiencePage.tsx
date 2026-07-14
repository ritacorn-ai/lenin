"use client";

import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Loader } from "@/components/layout/Loader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { HeroSection } from "@/components/hero/HeroSection";
import { ReconstructionSection } from "@/components/reconstruction/ReconstructionSection";
import { TransportHubSection } from "@/components/transport/TransportHubSection";
import { FloorsExperience } from "@/components/floors/FloorsExperience";
import { ServicesExperience } from "@/components/services/ServicesExperience";
import { RetailEcosystem } from "@/components/retail/RetailEcosystem";
import { HistoryTimeline } from "@/components/history/HistoryTimeline";
import { MuseumSection } from "@/components/museum/MuseumSection";
import { FaqExperience } from "@/components/faq/FaqExperience";
import { ContactsSection } from "@/components/contacts/ContactsSection";
import { ScrollTrigger, registerGsap } from "@/lib/motion/gsap-setup";

export function ExperiencePage() {
  useEffect(() => {
    registerGsap();
    const refresh = () => ScrollTrigger.refresh();
    const timers = [100, 500, 1200, 2500].map((ms) => window.setTimeout(refresh, ms));
    window.addEventListener("load", refresh);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <>
      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <Header />

      <main className="relative">
        <HeroSection />
        <ReconstructionSection />
        <TransportHubSection />

        {/* Floors → infrastructure → retail: strict document order */}
        <div className="relative" data-story-flow="middle">
          <FloorsExperience />
          <ServicesExperience />
          <RetailEcosystem />
        </div>

        <HistoryTimeline />
        <MuseumSection />
        <FaqExperience />
        <ContactsSection />
      </main>
    </>
  );
}
