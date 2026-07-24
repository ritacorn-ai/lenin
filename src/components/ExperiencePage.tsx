import { useEffect } from "react";
import { SideNav } from "@/components/layout/SideNav";
import { HomePage } from "@/components/home/HomePage";
import { HomeFooter } from "@/components/home/HomeFooter";
import { SchedulePage } from "@/components/pages/SchedulePage";
import { SchemePage } from "@/components/pages/SchemePage";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { FaqPage } from "@/components/pages/FaqPage";
import { useNavigation } from "@/providers/NavigationProvider";
import { ScrollTrigger, registerGsap } from "@/lib/motion/gsap-setup";

export function ExperiencePage() {
  const { page } = useNavigation();

  useEffect(() => {
    registerGsap();
    const refresh = () => ScrollTrigger.refresh();
    const timers = [100, 400, 1000].map((ms) => window.setTimeout(refresh, ms));
    return () => timers.forEach(clearTimeout);
  }, [page]);

  return (
    <>
      <SideNav />
      {/* Content grid inset gives the floating nav clear space on its right */}
      <main className="content-inset min-h-svh">
        {page === "home" && <HomePage />}
        {page === "schedule" && <SchedulePage />}
        {page === "scheme" && <SchemePage />}
        {page === "services" && <ServicesPage />}
        {page === "faq" && <FaqPage />}
        <HomeFooter />
      </main>
    </>
  );
}
