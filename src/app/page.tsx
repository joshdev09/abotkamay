import { LandingExperience } from "@/components/LandingExperience";
import { PROGRAMS } from "@/data/programs";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <LandingExperience programs={PROGRAMS} />
    </main>
  );
}
