"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { afghanProvinceProfiles, provinceName, type AfghanProvinceId } from "@/lib/afghan-provinces";
import { digitalTwinCopy } from "@/lib/digital-twin-copy";

export function SmartCityOperatingSystem() {
  const { locale } = useLanguage();
  const twinCopy = digitalTwinCopy[locale];
  const copy = twinCopy.smart;
  const [provinceId, setProvinceId] = useState<AfghanProvinceId>("Kabul");
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const requestedProvince = new URLSearchParams(window.location.search).get("province");
    const match = afghanProvinceProfiles.find((profile) => profile.id === requestedProvince);
    if (match) setProvinceId(match.id);
  }, []);

  const selectedProvince = afghanProvinceProfiles.find((profile) => profile.id === provinceId) ?? afghanProvinceProfiles[0];

  return (
    <section aria-labelledby="smart-city-title" className="smart-city-section" id="readiness">
      <div className="smart-city-heading">
        <p className="app-kicker">{twinCopy.governanceKicker}</p>
        <h1 id="smart-city-title">{copy.title}</h1>
        <p>{copy.intro}</p>
      </div>
      <div className="smart-city-pillars">
        {copy.pillars.map((pillar, index) => (
          <article className="smart-city-pillar" key={pillar.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h2>{pillar.title}</h2><p>{pillar.description}</p></div>
          </article>
        ))}
      </div>
      <section aria-labelledby="smart-roadmap-title" className="smart-city-roadmap">
        <div className="smart-city-roadmap-header">
          <div><p className="app-kicker">{provinceName(selectedProvince, locale)}</p><h2 id="smart-roadmap-title">{copy.roadmapTitle}</h2></div>
          <label>
            <span>{copy.chooseProvince}</span>
            <select
              onChange={(event) => {
                const profile = afghanProvinceProfiles.find((item) => item.id === event.target.value);
                if (profile) setProvinceId(profile.id);
              }}
              value={provinceId}
            >
              {afghanProvinceProfiles.map((profile) => (
                <option key={profile.id} value={profile.id}>{provinceName(profile, locale)}</option>
              ))}
            </select>
          </label>
        </div>
        <div aria-label={copy.roadmapTitle} className="smart-city-phase-tabs" role="tablist">
          {copy.phases.map((name, index) => (
            <button
              aria-selected={phase === index}
              className={phase === index ? "is-active" : ""}
              id={`smart-city-phase-tab-${index}`}
              key={name}
              onClick={() => setPhase(index)}
              role="tab"
              type="button"
            >
              <span>0{index + 1}</span>{name}
            </button>
          ))}
        </div>
        <article aria-labelledby={`smart-city-phase-tab-${phase}`} className="smart-city-phase-detail" role="tabpanel">
          <span>0{phase + 1} / 03</span>
          <div><h3>{copy.phases[phase]}</h3><p>{copy.phaseDescriptions[phase]}</p></div>
        </article>
        <p className="smart-city-disclaimer">{copy.disclaimer}</p>
      </section>
    </section>
  );
}
