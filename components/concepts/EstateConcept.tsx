import Trust from "@/components/Trust";
import Process from "@/components/Process";
import EstateNav from "./estate/EstateNav";
import EstateHero from "./estate/EstateHero";
import WhatWeBuild from "./estate/WhatWeBuild";
import InstantEstimate from "./estate/InstantEstimate";
import SelectedWork from "./estate/SelectedWork";
import EstateFinalCta from "./estate/EstateFinalCta";
import EstateFooter from "./estate/EstateFooter";

export default function EstateConcept() {
  return (
    <>
      <EstateNav />
      <EstateHero />
      <Trust />
      <WhatWeBuild />
      <InstantEstimate />
      <SelectedWork />
      <Process id="estate-process" heading="Concept to ribbon-cutting" />
      <EstateFinalCta />
      <EstateFooter />
    </>
  );
}
