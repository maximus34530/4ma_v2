"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import Reveal from "@/components/Reveal";
import { FINISHES, estimateRange, type FinishLevel, type ProjectType } from "@/lib/estimator";

export default function InstantEstimate() {
  const [type, setType] = useState<ProjectType>("new_home");
  const [sqft, setSqft] = useState(2500);
  const [finish, setFinish] = useState<FinishLevel>("standard");

  const range = useMemo(() => estimateRange(type, sqft, finish), [type, sqft, finish]);

  return (
    <section className="estate-estimate" id="estate-estimate">
      <Reveal className="estate-estimate-copy">
        <div className="kicker">
          <span className="kicker-line" />
          Instant estimate
        </div>
        <h2>
          Know your ballpark
          <br />
          before you call.
        </h2>
        <p className="estate-estimate-lede">
          Move the sliders for a rough range. Then send it over — we&apos;ll
          refine it into a real, itemized quote within one business day.
        </p>
      </Reveal>

      <Reveal className="estate-estimate-panel">
        <label className="est-label" htmlFor="estate-est-type">
          Project type
        </label>
        <select
          className="est-select"
          id="estate-est-type"
          value={type}
          onChange={(e) => setType(e.target.value as ProjectType)}
        >
          <option value="new_home">New custom home</option>
          <option value="remodel">Remodel</option>
          <option value="addition">Addition</option>
          <option value="commercial">Commercial build</option>
        </select>

        <div className="est-row">
          <span className="est-label">Square footage</span>
          <span className="est-sqft">{sqft.toLocaleString("en-US")} sq ft</span>
        </div>
        <input
          className="est-range"
          type="range"
          min={400}
          max={8000}
          step={100}
          value={sqft}
          aria-label="Square footage"
          onChange={(e) => setSqft(Number(e.target.value))}
        />

        <div className="est-label">Finish level</div>
        <div className="est-finishes" role="group" aria-label="Finish level">
          {FINISHES.map((f) => (
            <button
              key={f.key}
              type="button"
              className={clsx("fin-btn", finish === f.key && "is-active")}
              onClick={() => setFinish(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="est-result">
          <div className="est-result-label">Estimated range*</div>
          <div className="est-result-value">{range}</div>
          <div className="est-result-note">
            *Placeholder range for illustration. Final quote after
            consultation.
          </div>
        </div>
        <a className="btn-solid est-lock" href="#estate-contact">
          Lock in this estimate →
        </a>
      </Reveal>
    </section>
  );
}
