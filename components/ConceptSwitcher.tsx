"use client";

import { useState } from "react";
import clsx from "clsx";
import CinematicConcept from "./concepts/CinematicConcept";
import EstateConcept from "./concepts/EstateConcept";

type ConceptId = "a-estate" | "a-cinematic" | "e-cinematic";

const CONCEPTS: { id: ConceptId; label: string; disabled?: boolean }[] = [
  { id: "a-estate", label: "A · Estate" },
  { id: "a-cinematic", label: "A✦ Cinematic" },
  { id: "e-cinematic", label: "★E · Cinematic" },
];

export default function ConceptSwitcher() {
  const [concept, setConcept] = useState<ConceptId>("e-cinematic");

  return (
    <>
      {concept === "a-estate" && <EstateConcept />}
      {concept === "a-cinematic" && <EstateConcept cinematic />}
      {concept === "e-cinematic" && <CinematicConcept />}

      <div className="concept-pill" role="tablist" aria-label="Design concept">
        <span className="concept-pill-label">Concept</span>
        {CONCEPTS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={concept === c.id}
            disabled={c.disabled}
            title={c.disabled ? "Coming soon" : undefined}
            className={clsx(
              "concept-pill-btn",
              concept === c.id && "is-active",
              c.disabled && "is-disabled"
            )}
            onClick={() => !c.disabled && setConcept(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
    </>
  );
}
