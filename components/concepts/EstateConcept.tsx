import Trust from "@/components/Trust";
import Process from "@/components/Process";
import EstateNav from "./estate/EstateNav";
import EstateHero from "./estate/EstateHero";
import WhatWeBuild from "./estate/WhatWeBuild";
import BeforeAfterSection from "./estate/BeforeAfterSection";
import InstantEstimate from "./estate/InstantEstimate";
import SelectedWork from "./estate/SelectedWork";
import EstateFinalCta from "./estate/EstateFinalCta";
import EstateFooter from "./estate/EstateFooter";

export default function EstateConcept({
  cinematic = false,
}: {
  cinematic?: boolean;
}) {
  return (
    <>
      <EstateNav />
      <EstateHero
        cinematic={cinematic}
        kicker={cinematic ? "Custom estates · Rio Grande Valley" : undefined}
      />
      <Trust />
      <WhatWeBuild />
      {cinematic && <BeforeAfterSection />}
      <InstantEstimate />
      <SelectedWork />
      <Process id="estate-process" heading="Concept to ribbon-cutting" />
      <EstateFinalCta cinematic={cinematic} />
      <EstateFooter />
    </>
  );
}
