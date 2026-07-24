import { HeroScrollFrames } from "@/components/home/HeroScrollFrames";
import { StackingCards } from "@/components/home/StackingCards";
import { HistoryTimeline } from "@/components/history/HistoryTimeline";

export function HomePage() {
  return (
    <>
      <HeroScrollFrames />
      <StackingCards />
      <HistoryTimeline />
    </>
  );
}
