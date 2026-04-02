import type { HomepageSection } from "@/lib/sanity/types";
import { BuildPhilosophySection } from "./BuildPhilosophySection";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { ExperimentsSection } from "./ExperimentsSection";
import { HeroSection } from "./HeroSection";
import { MeaningSection } from "./MeaningSection";
import { SignalsSection } from "./SignalsSection";

export function HomepageSections({ sections }: { sections: HomepageSection[] }) {
  return (
    <>
      {sections.map((block) => {
        switch (block._type) {
          case "heroSection":
            return <HeroSection key={block._key} hero={block.hero} />;
          case "meaningSection":
            return <MeaningSection key={block._key} section={block} />;
          case "capabilitiesSection":
            return <CapabilitiesSection key={block._key} section={block} />;
          case "signalsSection":
            return <SignalsSection key={block._key} section={block} />;
          case "buildPhilosophySection":
            return <BuildPhilosophySection key={block._key} section={block} />;
          case "experimentsSection":
            return <ExperimentsSection key={block._key} section={block} />;
          default:
            return null;
        }
      })}
    </>
  );
}
