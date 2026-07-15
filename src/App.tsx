import { AppProviders } from "@/providers/AppProviders";
import { ExperiencePage } from "@/components/ExperiencePage";

export function App() {
  return (
    <AppProviders>
      <ExperiencePage />
    </AppProviders>
  );
}
