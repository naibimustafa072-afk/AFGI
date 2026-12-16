"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { impactCopy, impactUiCopy } from "@/lib/sovereign-suite";

type AllocationKey = "energy" | "rail" | "water" | "minerals";

const allocationLabels: Record<AllocationKey, string> = {
  energy: "sector_energy",
  rail: "sector_rail",
  water: "sector_water",
  minerals: "sector_industry"
};

function boundedNumber(value: string, maximum: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(maximum, Math.max(0, parsed)) : 0;
}

export default function ImpactSimulator() {
  const { locale, t } = useLanguage();
  const copy = impactCopy[locale];
  const units = impactUiCopy[locale];
  const [allocation, setAllocation] = useState<Record<AllocationKey, number>>({
    energy: 0,
    rail: 0,
    water: 0,
    minerals: 0
  });
  const [gdpMultiplier, setGdpMultiplier] = useState(0);
  const [annualRate, setAnnualRate] = useState(0);
  const [jobYearsPerBillion, setJobYearsPerBillion] = useState(0);
  const [tradePerBillion, setTradePerBillion] = useState(0);
  const [mwPerBillion, setMwPerBillion] = useState(0);
  const [peakDemandMw, setPeakDemandMw] = useState(0);
  const [hasRun, setHasRun] = useState(false);

  const totalInvestment = Object.values(allocation).reduce((sum, amount) => sum + amount, 0);
  const yearsTo2040 = Math.max(0, 2040 - new Date().getFullYear());
  const modeledOutput = totalInvestment * gdpMultiplier * Math.pow(1 + annualRate / 100, yearsTo2040);
  const modeledJobYears = totalInvestment * jobYearsPerBillion;
  const modeledTrade = (allocation.rail + allocation.minerals) * tradePerBillion;
  const additionalCapacity = allocation.energy * mwPerBillion;
  const independenceShare = peakDemandMw > 0 ? Math.min(100, (additionalCapacity / peakDemandMw) * 100) : null;
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const billions = (value: number) => `€${number.format(value)}bn`;

  function setAllocationValue(key: AllocationKey, value: string) {
    setAllocation((current) => ({ ...current, [key]: boundedNumber(value, 100000) }));
  }

  return (
    <section aria-labelledby="impact-simulator-title" className="impact-simulator">
      <p className="app-kicker">{copy.horizon}</p>
      <h2 id="impact-simulator-title">{copy.title}</h2>
      <p className="impact-simulator-intro">{copy.intro}</p>
      <p className="app-notice">{copy.disclaimer}</p>
      <form className="app-form impact-inputs" onSubmit={(event) => { event.preventDefault(); setHasRun(true); }}>
        <h3>{copy.assumptions}</h3>
        <div className="app-form-grid">
          {(Object.keys(allocationLabels) as AllocationKey[]).map((key) => (
            <label key={key}>{t(allocationLabels[key])} {units.investmentUnit}
              <input min="0" max="100000" onChange={(event) => setAllocationValue(key, event.target.value)} step="0.1" type="number" value={allocation[key]} />
            </label>
          ))}
          <label>{copy.gdp}
            <input min="0" max="10" onChange={(event) => setGdpMultiplier(boundedNumber(event.target.value, 10))} step="0.1" type="number" value={gdpMultiplier} />
          </label>
          <label>{copy.rate}
            <input min="0" max="50" onChange={(event) => setAnnualRate(boundedNumber(event.target.value, 50))} step="0.1" type="number" value={annualRate} />
          </label>
          <label>{copy.jobs}
            <input min="0" max="1000000" onChange={(event) => setJobYearsPerBillion(boundedNumber(event.target.value, 1000000))} step="1" type="number" value={jobYearsPerBillion} />
          </label>
          <label>{copy.trade}
            <input min="0" max="1000" onChange={(event) => setTradePerBillion(boundedNumber(event.target.value, 1000))} step="0.1" type="number" value={tradePerBillion} />
          </label>
          <label>{copy.capacity}
            <input min="0" max="100000" onChange={(event) => setMwPerBillion(boundedNumber(event.target.value, 100000))} step="1" type="number" value={mwPerBillion} />
          </label>
          <label>{copy.demand}
            <input min="0" max="1000000" onChange={(event) => setPeakDemandMw(boundedNumber(event.target.value, 1000000))} step="1" type="number" value={peakDemandMw} />
          </label>
        </div>
        <button className="app-button" type="submit">{copy.run}</button>
      </form>
      {hasRun && (
        <div aria-live="polite" className="impact-results">
          <p className="app-kicker">{copy.horizon} · {yearsTo2040} {units.years}</p>
          <div className="impact-result-grid">
            <article><span>{copy.output}</span><strong>{billions(modeledOutput)}</strong><small>{billions(totalInvestment)} × {number.format(gdpMultiplier)} × (1 + {number.format(annualRate)}%)^{yearsTo2040}</small></article>
            <article><span>{copy.jobYears}</span><strong>{number.format(modeledJobYears)}</strong><small>{billions(totalInvestment)} × {number.format(jobYearsPerBillion)} {units.jobYearsPerBillion} {units.eurBillion}</small></article>
            <article><span>{copy.tradeVolume}</span><strong>{billions(modeledTrade)} {units.perYear}</strong><small>{billions(allocation.rail + allocation.minerals)} × {number.format(tradePerBillion)}</small></article>
            <article><span>{copy.independence}</span><strong>{independenceShare === null ? "—" : `${number.format(independenceShare)}%`}</strong><small>{number.format(additionalCapacity)} {units.mw} / {peakDemandMw > 0 ? number.format(peakDemandMw) : "—"} {units.mw}</small></article>
          </div>
          <p className="small-note">{units.resultsNote}</p>
        </div>
      )}
    </section>
  );
}
