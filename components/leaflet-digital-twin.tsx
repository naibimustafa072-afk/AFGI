"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Layer, Map as LeafletMap, Marker as LeafletMarker, Polyline as LeafletPolyline } from "leaflet";
import { useLanguage } from "@/components/language-provider";
import { getProjectFinancials, provinceName, provinceProfileCopy, verifiedProvinceFacts, type AfghanProvinceProfile, type ProvinceMetric } from "@/lib/afghan-provinces";
import { digitalTwinCopy } from "@/lib/digital-twin-copy";
import { digitalTwinUiCopy, sovereignCopy, suiteLabels, twinLines, twinProjects, type TwinCategory, type TwinProject } from "@/lib/sovereign-suite";

type BaseMap = "satellite" | "terrain" | "streets";
type MapBaseLayers = Record<BaseMap, Layer[]>;

const categories: TwinCategory[] = ["rail", "energy", "minerals", "water"];
const colors: Record<TwinCategory, string> = {
  rail: "#b36b42",
  energy: "#86a74d",
  minerals: "#a68051",
  water: "#4186a0"
};
const stageCategories: Record<number, TwinCategory[]> = {
  0: categories,
  1: categories,
  2: ["rail", "energy", "minerals"]
};

function markerSvg(category: TwinCategory | "province") {
  const color = category === "province" ? "#f1ca66" : colors[category];
  return `<span class="twin-leaflet-marker"><svg viewBox="0 0 32 32" aria-hidden="true"><circle class="twin-marker-pulse" cx="16" cy="16" r="13" fill="${color}"/><circle cx="16" cy="16" r="6.5" fill="${color}" stroke="#fffdf7" stroke-width="2"/><circle cx="16" cy="16" r="2" fill="#26342b"/></svg></span>`;
}

function relatedProvince(project: TwinProject) {
  const namedProvince = project.province.split(" · ").map((name) => name.trim());
  const match = afghanProvinceProfiles.find((profile) => namedProvince.includes(profile.id));
  if (match) return match;

  return afghanProvinceProfiles.reduce((nearest, profile) => {
    const distance = (profile.coordinates[0] - project.coordinates[0]) ** 2 + (profile.coordinates[1] - project.coordinates[1]) ** 2;
    const nearestDistance = (nearest.coordinates[0] - project.coordinates[0]) ** 2 + (nearest.coordinates[1] - project.coordinates[1]) ** 2;
    return distance < nearestDistance ? profile : nearest;
  }, afghanProvinceProfiles[0]);
}

export function LeafletDigitalTwin() {
  const { locale, t } = useLanguage();
  const copy = digitalTwinCopy[locale];
  const suite = sovereignCopy[locale];
  const mapUi = digitalTwinUiCopy[locale];
  const profileCopy = provinceProfileCopy[locale];
  const labels = suiteLabels[locale];
  const mapElement = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const baseLayersRef = useRef<MapBaseLayers | null>(null);
  const projectMarkersRef = useRef<Array<{ category: TwinCategory; marker: LeafletMarker }>>([]);
  const provinceMarkersRef = useRef<Array<{ profile: AfghanProvinceProfile; marker: LeafletMarker }>>([]);
  const corridorsRef = useRef<Array<{ category: TwinCategory; line: LeafletPolyline }>>([]);
  const [baseMap, setBaseMap] = useState<BaseMap>("satellite");
  const [stage, setStage] = useState(0);
  const [visibleCategories, setVisibleCategories] = useState<TwinCategory[]>(categories);
  const [provincesVisible, setProvincesVisible] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [selectedProvince, setSelectedProvince] = useState<AfghanProvinceProfile | null>(null);
  const [selectedProject, setSelectedProject] = useState<TwinProject | null>(null);
  const [center, setCenter] = useState<[number, number]>([33.9391, 67.7100]);
  const [zoom, setZoom] = useState(6);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const [telemetry, setTelemetry] = useState<{ temp: number; wind: number; solar: number; precip: number } | null>(null);
  useEffect(() => {
    let active = true;
    let map: LeafletMap | null = null;
    void import("leaflet").then((L) => {
      if (!active || !mapElement.current) return;

      map = L.map(mapElement.current, {
        center: [33.9391, 67.7100],
        zoom: 6,
        minZoom: 5,
        maxZoom: 18,
        zoomControl: true,
        attributionControl: true,
        preferCanvas: true,
        scrollWheelZoom: true
      });

      const imagery = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18, attribution: "Imagery © Esri and its suppliers" }
      );
      const placeLabels = L.tileLayer(
        "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18, attribution: "Labels © Esri" }
      );
      const [generatingPdf, setGeneratingPdf] = useState(false);
      const topographic = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
        maxZoom: 17,
        attribution: "Map data © OpenStreetMap contributors, SRTM | Map style © OpenTopoMap (CC-BY-SA)"
      });
      const streets = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "© OpenStreetMap contributors"
      });
      baseLayersRef.current = {
        satellite: [imagery, placeLabels],
        terrain: [topographic],
        streets: [streets]
      };
      imagery.addTo(map);
      placeLabels.addTo(map);

      corridorsRef.current = twinLines.map(({ category, coordinates }) => {
        const line = L.polyline(coordinates.map(([lng, lat]) => [lat, lng]), {
          color: colors[category],
          weight: category === "rail" ? 4 : 3,
          opacity: 0.88,
          lineCap: "round",
          lineJoin: "round",
          className: `twin-leaflet-corridor twin-leaflet-corridor-${category}`
        }).addTo(map!);
        return { category, line };
      });

      projectMarkersRef.current = twinProjects.map((project) => {
        const icon = L.divIcon({
          className: `twin-leaflet-icon twin-leaflet-icon-${project.category}`,
          html: markerSvg(project.category),
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });
        const marker = L.marker([project.coordinates[1], project.coordinates[0]], {
          icon,
          title: project.name,
          alt: project.name,
          keyboard: true
        }).addTo(map!);
        marker.on("click", () => {
          setSelectedProvince(relatedProvince(project));
          setSelectedProject(project);
          map!.flyTo([project.coordinates[1], project.coordinates[0]], 9, { duration: 1.15 });
        });
        return { category: project.category, marker };
      });

      provinceMarkersRef.current = afghanProvinceProfiles.map((profile) => {
        const name = provinceName(profile, locale);
        const icon = L.divIcon({
          className: "twin-leaflet-icon twin-leaflet-icon-province",
          html: markerSvg("province"),
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });
        const marker = L.marker([profile.coordinates[1], profile.coordinates[0]], {
          icon,
          title: name,
          alt: name,
          keyboard: true
        }).addTo(map!);
        marker.on("click", () => {
          setSelectedProject(null);
          setSelectedProvince(profile);
          map!.flyTo([profile.coordinates[1], profile.coordinates[0]], 9, { duration: 1.15 });
        });
        return { profile, marker };
      });

      const updateTelemetry = () => {
        const currentCenter = map!.getCenter();
        setCenter([currentCenter.lat, currentCenter.lng]);
        setZoom(map!.getZoom());
      };
      map.on("moveend zoomend", updateTelemetry);
      mapRef.current = map;
      setMapReady(true);
      updateTelemetry();
    }).catch((error: unknown) => {
      console.error("Could not initialize the Leaflet digital twin:", error);
      if (active) setMapError(true);
    });

    return () => {
      active = false;
      projectMarkersRef.current = [];
      provinceMarkersRef.current = [];
      corridorsRef.current = [];
      baseLayersRef.current = null;
      map?.remove();
      mapRef.current = null;
    };
  }, []);
useEffect(() => {
  const lat = selectedProject?.lat ?? (selectedProvince ? provinceCenters[selectedProvince]?.[0] : null);
  const lng = selectedProject?.lng ?? (selectedProvince ? provinceCenters[selectedProvince]?.[1] : null);
  if (!lat || !lng) {
    setTelemetry(null);
    return;
  }
 const base = ["https:/", "api.open-meteo.com", "v1", "forecast"].join("/");
const apiUrl = `${base}?latitude=${lat}&longitude=${lng}&current=temperature_2m,wind_speed_10m,shortwave_radiation,precipitation`;
  fetch(apiUrl)
    .then((r) => r.json())
    .then((d) => {
      if (d?.current) {
        setTelemetry({
          temp: d.current.temperature_2m,
          wind: d.current.wind_speed_10m,
          solar: d.current.shortwave_radiation,
          precip: d.current.precipitation,
        });
      }
    })
    .catch(() => setTelemetry(null));
}, [selectedProject, selectedProvince]);
  useEffect(() => {
    
    provinceMarkersRef.current.forEach(({ profile, marker }) => {
      const name = provinceName(profile, locale);
      marker.options.title = name;
      marker.getElement()?.setAttribute("aria-label", name);
    });
  }, [locale, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    const layers = baseLayersRef.current;
    if (!map || !layers) return;
    (Object.keys(layers) as BaseMap[]).forEach((key) => {
      layers[key].forEach((layer) => {
        if (map.hasLayer(layer)) map.removeLayer(layer);
      });
    });
    layers[baseMap].forEach((layer) => layer.addTo(map));
  }, [baseMap, mapReady]);

  useEffect(() => {
    const enabled = new Set(visibleCategories);
    projectMarkersRef.current.forEach(({ category, marker }) => {
      const element = marker.getElement();
      if (element) element.style.display = enabled.has(category) ? "" : "none";
    });
    corridorsRef.current.forEach(({ category, line }) => {
      line.setStyle({ opacity: enabled.has(category) ? 0.88 : 0 });
    });
  }, [visibleCategories, mapReady]);

  useEffect(() => {
    provinceMarkersRef.current.forEach(({ marker }) => {
      const element = marker.getElement();
      if (element) element.style.display = provincesVisible ? "" : "none";
    });
  }, [provincesVisible, mapReady]);

  function chooseStage(nextStage: number) {
    setStage(nextStage);
    setVisibleCategories(stageCategories[nextStage]);
  }

  function jumpToProvince(id: string) {
    const profile = afghanProvinceProfiles.find((item) => item.id === id);
    if (!profile) return;
    setProvincesVisible(true);
    setSelectedProject(null);
    setSelectedProvince(profile);
    mapRef.current?.flyTo([profile.coordinates[1], profile.coordinates[0]], 9, { duration: 1.15 });
  }

  function renderProvinceMetrics(profile: AfghanProvinceProfile, metrics: ProvinceMetric[]) {
    const facts = verifiedProvinceFacts[profile.id];
    const population = Number(facts?.population?.value);
    return (
      <dl className="twin-dossier-metrics">
        {metrics.map((metric) => {
          const fact = facts?.[metric];
          const valueNumber = fact ? Number(fact.value) : Number.NaN;
          const share = ["urbanPopulation", "ruralPopulation", "workingAgePopulation"].includes(metric)
            && Number.isFinite(valueNumber) && population > 0
            ? new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(valueNumber / population)
            : "";
          return (
            <div key={metric}>
              <dt>{profileCopy.dossier.metrics[metric]}</dt>
              <dd>
                <span>{fact ? `${new Intl.NumberFormat(locale).format(valueNumber)}${share ? ` (${share})` : ""}` : profileCopy.dossier.notVerified}</span>
                {fact ? <a href={fact.sourceUrl} rel="noreferrer" target="_blank">{fact.source} ({fact.year})</a> : null}
              </dd>
            </div>
          );
        })}
      </dl>
    );
  }

  return (
    <section className="app-section app-page">
      <div className="app-shell twin-shell">
        <p className="app-kicker">{suite.twinKicker}</p>
        <h1 className="app-title">{suite.twinTitle}</h1>
        <p className="app-lede">{suite.twinIntro}</p>
        <div className="twin-layout">
          <div className="twin-map-column">
            <div className="twin-temporal-panel">
              <p>{copy.timeline}</p>
              <div aria-label={copy.timeline} className="twin-temporal-tabs" role="tablist">
                {[copy.present, copy.solution, copy.future].map((label, index) => (
                  <button
                    aria-selected={stage === index}
                    className={stage === index ? "is-active" : ""}
                    key={label}
                    onClick={() => chooseStage(index)}
                    role="tab"
                    type="button"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p aria-live="polite">{copy.stageNotes[stage]}</p>
            </div>
            <div className="twin-map-frame">
              <div aria-label={mapUi.mapLabel} className="twin-map" ref={mapElement} role="application" />
              {!mapReady && !mapError && <div className="twin-map-loading" role="status">{suite.mapLoading}</div>}
              {mapError && <div className="twin-map-loading" role="alert">{suite.mapError}</div>}
              <div aria-label={copy.layers} className="twin-map-controls">
                {([
                  ["satellite", copy.satellite],
                  ["terrain", copy.terrain],
                  ["streets", copy.streets]
                ] as const).map(([key, name]) => (
                  <button aria-pressed={baseMap === key} className={baseMap === key ? "is-selected" : ""} key={key} onClick={() => setBaseMap(key)} type="button">
                    {name}
                  </button>
                ))}
              </div>
              <label className="twin-province-jump">
                <span className="visually-hidden">{copy.selectProvince}</span>
                <select aria-label={copy.selectProvince} onChange={(event) => jumpToProvince(event.target.value)} value={selectedProvince?.id ?? ""}>
                  <option value="">{copy.selectProvince}</option>
                  {afghanProvinceProfiles.map((profile) => (
                    <option key={profile.id} value={profile.id}>{provinceName(profile, locale)}</option>
                  ))}
                </select>
              </label>
              <button
                aria-label={copy.reset}
                className="twin-reset-view"
                onClick={() => mapRef.current?.flyTo([33.9391, 67.7100], 6, { duration: 1.15 })}
                type="button"
              >
                ⌂
              </button>
              <div aria-live="polite" className="twin-telemetry">
                <span>{copy.mapCenter} {center[0].toFixed(4)}, {center[1].toFixed(4)}</span>
                <span>{copy.zoom} {zoom.toFixed(1)}</span>
              </div>
            </div>
          </div>
          <aside className="twin-side-panel">
            <h2>{copy.layers}</h2>
            <fieldset className="twin-layers">
              <legend className="visually-hidden">{copy.layers}</legend>
              {categories.map((category) => {
                const title = category === "rail" ? suite.transport : category === "energy" ? suite.energy : category === "minerals" ? suite.minerals : suite.water;
                return (
                  <label key={category}>
                    <input
                      checked={visibleCategories.includes(category)}
                      onChange={() => setVisibleCategories((current) => current.includes(category) ? current.filter((item) => item !== category) : [...current, category])}
                      type="checkbox"
                    />
                    <i aria-hidden="true" className={`twin-layer-key twin-layer-key-${category}`} />
                    <span>{title}</span>
                  </label>
                );
              })}
              <label>
                <input checked={provincesVisible} onChange={() => setProvincesVisible((visible) => !visible)} type="checkbox" />
                <i aria-hidden="true" className="twin-province-key" />
                <span>{copy.provinces}</span>
              </label>
            </fieldset>
            {selectedProvince ? (
              <article aria-live="polite" className="twin-project-detail twin-province-dossier">
                <button aria-label={mapUi.closeProject} className="twin-close" onClick={() => setSelectedProvince(null)} type="button">×</button>
                <p className="app-kicker">{copy.dossier}</p>
                <h3>{provinceName(selectedProvince, locale)}</h3>
                <p className="twin-project-province">{profileCopy.regions[selectedProvince.region]}</p>
                <h4>{copy.exists}</h4>
                {renderProvinceMetrics(selectedProvince, ["population", "urbanPopulation", "ruralPopulation", "workingAgePopulation", "youthWorkforce", "povertyFoodSecurity", "housingEmployment", "humanCapital"])}
                <p className="twin-profile-note">{profileCopy.dossier.populationNote}</p>
                <h4>{profileCopy.dossier.assets}</h4>
                <ul className="twin-profile-list">{selectedProvince.strengths.map((strength) => <li key={strength}>{profileCopy.strengths[strength]}</li>)}</ul>
                <p className="twin-profile-note">{profileCopy.dossier.assetsNote}</p>
                <h4>{profileCopy.projectsLabel}</h4>
                <ul className="twin-profile-list">{selectedProvince.projects.map((project) => <li key={project}>{profileCopy.projects[project]}</li>)}</ul>
                <h4>{copy.deficits}</h4>
                {renderProvinceMetrics(selectedProvince, ["powerDeficit", "roadsRail", "waterIrrigation", "healthcare", "education", "digitalConnectivity"])}
                <h4>{copy.engineering}</h4>
                <ol className="twin-profile-list twin-dossier-phases">{profileCopy.dossier.phases.map((phase) => <li key={phase}>{phase}</li>)}</ol>
                <h4>{copy.futureVision}</h4>
                <ul className="twin-profile-list">{profileCopy.dossier.targets.map((target) => <li key={target}>{target}</li>)}</ul>
                {selectedProject ? (
                  <div className="twin-selected-project">
                    <h4>{selectedProject.name}</h4>
                    <p>{selectedProject.summary}</p>
                    <span>{selectedProject.status}</span>
                  </div>
                ) : null}
                <p className="twin-profile-note">{profileCopy.locationNote}</p>
                <Link className="app-button" href={`/ai-copilot?province=${encodeURIComponent(selectedProvince.id)}`}>{copy.copilot}</Link>
                <Link className="twin-governance-link" href={`/master-plan?province=${encodeURIComponent(selectedProvince.id)}#readiness`}>{copy.smartCityLink} <span aria-hidden="true">→</span></Link>
              </article>
            ) : selectedProject ? (
              <article aria-live="polite" className="twin-project-detail">
                <button aria-label={mapUi.closeProject} className="twin-close" onClick={() => setSelectedProject(null)} type="button">×</button>
                <p className="app-kicker">{t(selectedProject.sector)}</p>
                <h3>{selectedProject.name}</h3>
                <p className="twin-project-province">{selectedProject.province}</p>
                <p>{selectedProject.summary}</p>
                <dl>
                  <div><dt>{suite.investment}</dt><dd>{selectedProject.investmentEuro === null ? labels.notAssessed : new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(selectedProject.investmentEuro)}</dd></div>
                  <div><dt>{suite.multiplier}</dt><dd>{selectedProject.multiplier}</dd></div>
                  <div><dt>{suite.status}</dt><dd>{selectedProject.status}</dd></div>
                </dl>
                {(() => {
              const fin = getProjectFinancials(selectedProject.category, selectedProject.status);
  return (<>
    <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: "rgba(212, 175, 55, 0.08)", border: "1px solid rgba(212, 175, 55, 0.35)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#d4af37", fontWeight: 700, marginBottom: 6 }}> 
        <span>INVESTMENT & CAPEX DESK</span>
        <>
{telemetry ? (
  <div style={{ marginTop: 10, padding: 10, borderRadius: 10, background: "rgba(16, 185, 129, 0.08)", border: "1px solid rgba(16, 185, 129, 0.35)", fontSize: 12 }}>
    <div style={{ color: "#34d399", fontWeight: 700, marginBottom: 6 }}>
      🛰️ LIVE SATELLITE & CLIMATE TELEMETRY
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
      <div><b>Temp:</b> {telemetry.temp} °C</div>
      <div><b>Wind:</b> {telemetry.wind} km/h</div>
      <div><b>Solar Flux:</b> {telemetry.solar} W/m²</div>
      <div><b>Precip:</b> {telemetry.precip} mm</div>
    </div>
  </div>
) : null}
        <span>{fin.securedPercent}% SECURED</span>
      </div>
      <div style={{ width: "100%", height: 6, background: "rgba(255,255,255,0.12)", borderRadius: 99, overflow: "hidden", marginBottom: 10 }}>
        <div style={{ width: `${fin.securedPercent}%`, height: "100%", background: "#d4af37" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, fontSize: 12 }}>
        <div><b>CAPEX:</b> {fin.capex}</div>
        <div><b>Est. IRR:</b> {fin.irr}</div>
        <div style={{ gridColumn: "1 / -1" }}><b>Structure:</b> {fin.fundingModel}</div>
        <div style={{ gridColumn: "1 / -1" }}><b>Horizon:</b> {fin.timeline}</div>
      </div>
    </div>
  );
})()}
                <button
  type="button"
  disabled={generatingPdf}
  onClick={async () => {
    setGeneratingPdf(true);
    try {
      const prompt = `Generate a formal, bankable Pre-Feasibility Dossier in English for the infrastructure project "${selectedProject.name}" (Category: ${selectedProject.category}, Status: ${selectedProject.status}, CAPEX: ${fin.capex}, Est. IRR: ${fin.irr}, Structure: ${fin.fundingModel}). Include 4 concise executive sections: 1. Executive Summary & Strategic Rationale, 2. Engineering & Technical Scope, 3. Financial & PPP Architecture, 4. ESG & Risk Mitigation.`;
      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt, module: "Investor Desk & Master Plan" }),
      });
      const data = await res.json();
      const reportText = (data.reply || data.text || "Report generated.").replace(/\*\*/g, "");
      const docId = `AFGI-2040-${Math.floor(100000 + Math.random() * 900000)}`;
      const win = window.open("", "_blank");
      if (win) {
        win.document.write(`
          <html>
            <head>
              <title>${selectedProject.name} — Bankable Dossier (${docId})</title>
              <style>
                body { font-family: Arial, sans-serif; color: #111; padding: 40px; line-height: 1.65; max-width: 820px; margin: auto; }
                .header { border-bottom: 3px solid #071a12; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; }
                .brand { font-size: 20px; font-weight: bold; color: #071a12; }
                .sub { font-size: 12px; color: #555; }
                .meta { background: #f5f6f4; border-left: 4px solid #d4af37; padding: 14px; margin-bottom: 24px; font-size: 13px; }
                .content { white-space: pre-wrap; font-size: 14px; }
                .footer { margin-top: 40px; padding-top: 12px; border-top: 1px solid #ccc; font-size: 11px; color: #666; }
              </style>
            </head>
            <body>
              <div class="header">
                <div>
                  <div class="brand">AFGI GLOBAL — VISION 2040</div>
                  <div class="sub">Autonomous Infrastructure & Bankability Dossier · Munich, Germany</div>
                </div>
                <div style="text-align:right; font-size:12px;">
                  <b>Doc ID:</b> ${docId}<br/>
                  <b>Date:</b> ${new Date().toISOString().split("T")[0]}
                </div>
              </div>
              <h1 style="font-size:22px; color:#071a12; margin-bottom:12px;">${selectedProject.name}</h1>
              <div class="meta">
                <b>Sector:</b> ${selectedProject.category.toUpperCase(</>)} &nbsp;|&nbsp;
                <b>CAPEX:</b> ${fin.capex} &nbsp;|&nbsp;
                <b>Est. IRR:</b> ${fin.irr} &nbsp;|&nbsp;
                <b>Funding Secured:</b> ${fin.securedPercent}%<br/>
                <b>Structure:</b> ${fin.fundingModel} &nbsp;|&nbsp;
                <b>Horizon:</b> ${fin.timeline}
              </div>
              <div class="content">${reportText}</div>
              <div class="footer">
                Generated via AFGI Global Autonomous Intelligence (afgiglobal.org) · Coordinated from Munich, Germany. Illustrative pre-feasibility concept subject to independent engineering & regulatory approvals.
              </div>
              <script>window.onload = () => { window.print(); };</script>
            </body>
          </html>
        `);
        win.document.close();
      }
    } catch {
      alert("Error generating AI dossier. Please try again.");
    } finally {
      setGeneratingPdf(false);
    }
  }}
  style={{
    marginTop: 10,
    width: "100%",
    padding: "9px 12px",
    borderRadius: 8,
    border: "none",
    background: "#d4af37",
    color: "#05140e",
    fontWeight: 700,
    fontSize: 12,
    cursor: "pointer",
  }}
>
  {generatingPdf ? "Generating AI Bankable Dossier..." : "📄 Generate Bankable PDF Dossier (AI)"}
</button>
                <p className="twin-profile-note">{copy.mapDisclaimer}</p>
      </>
              </article>
            ) : (
              <p className="twin-hint">{copy.noSelection}</p>
            )}
          </aside>
        </div>
        <p className="small-note twin-disclaimer">{copy.mapDisclaimer}</p>
      </div>
    </section>
  );
}
