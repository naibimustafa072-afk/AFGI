"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { afghanProvinces, copilotSectorFocus, copilotSectorLabels, copilotSectors, copilotStandardsDisclaimer, digitalTwinUiCopy, sovereignCopy, suiteLabels, twinLines, twinProjects, type TwinCategory, type TwinProject } from "@/lib/sovereign-suite";

type MapFeature = { properties?: Record<string, string> };
type MapInstance = {
  addControl(control: unknown, position?: string): void;
  once(event: string, callback: () => void): void;
  on(event: string, layer: string, callback: (event: { features?: MapFeature[] }) => void): void;
  addSource(id: string, source: Record<string, unknown>): void;
  addLayer(layer: Record<string, unknown>): void;
  setTerrain(terrain: Record<string, unknown>): void;
  setLayoutProperty(layer: string, name: string, value: string): void;
  remove(): void;
};
type MapLibreApi = {
  Map: new (options: Record<string, unknown>) => MapInstance;
  NavigationControl: new () => unknown;
};

let mapLibraryPromise: Promise<MapLibreApi> | undefined;

function loadMapLibre(): Promise<MapLibreApi> {
  if (mapLibraryPromise) return mapLibraryPromise;
  mapLibraryPromise = new Promise((resolve, reject) => {
    const cssId = "afgi-maplibre-css";
    if (!document.getElementById(cssId)) {
      const link = document.createElement("link");
      link.id = cssId;
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.css";
      document.head.appendChild(link);
    }

    const getApi = () => (window as Window & { maplibregl?: MapLibreApi }).maplibregl;
    const existing = document.getElementById("afgi-maplibre-js") as HTMLScriptElement | null;
    if (getApi()) {
      resolve(getApi()!);
      return;
    }
    if (existing) {
      existing.addEventListener("load", () => {
        const api = getApi();
        if (api) resolve(api);
        else reject(new Error("MapLibre did not initialize."));
      }, { once: true });
      existing.addEventListener("error", () => reject(new Error("Could not load MapLibre.")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = "afgi-maplibre-js";
    script.src = "https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.js";
    script.async = true;
    script.onload = () => {
      const api = getApi();
      if (api) resolve(api);
      else reject(new Error("MapLibre did not initialize."));
    };
    script.onerror = () => reject(new Error("Could not load MapLibre."));
    document.head.appendChild(script);
  });
  return mapLibraryPromise;
}

const categoryColors: Record<TwinCategory, string> = {
  rail: "#b36b42",
  energy: "#86a74d",
  minerals: "#a68051",
  water: "#4186a0"
};

const mapCategories: TwinCategory[] = ["rail", "energy", "minerals", "water"];

function pointFeatures() {
  return {
    type: "FeatureCollection",
    features: twinProjects.map((project) => ({
      type: "Feature",
      properties: { projectId: project.id, category: project.category },
      geometry: { type: "Point", coordinates: project.coordinates }
    }))
  };
}

function lineFeatures() {
  return {
    type: "FeatureCollection",
    features: twinLines.map((line, index) => ({
      type: "Feature",
      properties: { id: `route-${index}`, category: line.category },
      geometry: { type: "LineString", coordinates: line.coordinates }
    }))
  };
}

export function DigitalTwin() {
  const { locale, t } = useLanguage();
  const copy = sovereignCopy[locale];
  const labels = suiteLabels[locale];
  const mapUi = digitalTwinUiCopy[locale];
  const mapElement = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<MapInstance | null>(null);
  const [selectedProject, setSelectedProject] = useState<TwinProject | null>(null);
  const [activeCategories, setActiveCategories] = useState<Set<TwinCategory>>(() => new Set(mapCategories));
  const [satellite, setSatellite] = useState(false);
  const [mapStatus, setMapStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    let map: MapInstance | null = null;
    void loadMapLibre().then((api) => {
      if (!active || !mapElement.current) return;
      map = new api.Map({
        container: mapElement.current,
        style: "https://tiles.openfreemap.org/styles/liberty",
        center: [67.71, 33.9391],
        zoom: 5.2,
        pitch: 52,
        bearing: -18,
        maxPitch: 70,
        attributionControl: true
      });
      mapInstance.current = map;
      map.addControl(new api.NavigationControl(), "top-right");
      map.once("load", () => {
        if (!active || !map) return;
        map.addSource("afgi-terrain", {
          type: "raster-dem",
          tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
          tileSize: 256,
          encoding: "terrarium",
          maxzoom: 15,
          attribution: "Elevation tiles © AWS Terrain Tiles"
        });
        map.setTerrain({ source: "afgi-terrain", exaggeration: 1.25 });
        map.addSource("afgi-satellite-source", {
          type: "raster",
          tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
          tileSize: 256,
          maxzoom: 18,
          attribution: "Imagery © Esri and its suppliers"
        });
        map.addLayer({
          id: "afgi-satellite",
          type: "raster",
          source: "afgi-satellite-source",
          layout: { visibility: "none" },
          paint: { "raster-opacity": 0.82 }
        });
        map.addSource("afgi-corridors", { type: "geojson", data: lineFeatures() });
        map.addSource("afgi-sites", { type: "geojson", data: pointFeatures() });
        for (const category of mapCategories) {
          map.addLayer({
            id: `afgi-line-${category}`,
            type: "line",
            source: "afgi-corridors",
            filter: ["==", ["get", "category"], category],
            paint: {
              "line-color": categoryColors[category],
              "line-width": category === "rail" ? 3 : 2,
              "line-opacity": 0.85,
              "line-dasharray": category === "water" ? [2, 1.3] : [1, 0]
            }
          });
          map.addLayer({
            id: `afgi-point-${category}`,
            type: "circle",
            source: "afgi-sites",
            filter: ["==", ["get", "category"], category],
            paint: {
              "circle-color": categoryColors[category],
              "circle-radius": ["interpolate", ["linear"], ["zoom"], 4, 4, 9, 8],
              "circle-stroke-color": "#fffdf7",
              "circle-stroke-width": 1.5
            }
          });
        }
        map.on("click", "afgi-point-rail", (event) => selectMapFeature(event));
        map.on("click", "afgi-point-energy", (event) => selectMapFeature(event));
        map.on("click", "afgi-point-minerals", (event) => selectMapFeature(event));
        map.on("click", "afgi-point-water", (event) => selectMapFeature(event));
        setMapStatus("ready");
      });
    }).catch((error: unknown) => {
      console.error("Could not initialize the AFGI terrain map:", error);
      if (active) setMapStatus("error");
    });

    function selectMapFeature(event: { features?: MapFeature[] }) {
      const projectId = event.features?.[0]?.properties?.projectId;
      const project = twinProjects.find((item) => item.id === projectId);
      if (project) setSelectedProject(project);
    }

    return () => {
      active = false;
      map?.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map || mapStatus !== "ready") return;
    for (const category of mapCategories) {
      const visibility = activeCategories.has(category) ? "visible" : "none";
      map.setLayoutProperty(`afgi-line-${category}`, "visibility", visibility);
      map.setLayoutProperty(`afgi-point-${category}`, "visibility", visibility);
    }
  }, [activeCategories, mapStatus]);

  useEffect(() => {
    const map = mapInstance.current;
    if (map && mapStatus === "ready") map.setLayoutProperty("afgi-satellite", "visibility", satellite ? "visible" : "none");
  }, [satellite, mapStatus]);

  function toggleCategory(category: TwinCategory) {
    setActiveCategories((current) => {
      const next = new Set(current);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  }

  return (
    <section className="app-section app-page">
      <div className="app-shell twin-shell">
        <p className="app-kicker">{copy.twinKicker}</p>
        <h1 className="app-title">{copy.twinTitle}</h1>
        <p className="app-lede">{copy.twinIntro}</p>
        <div className="twin-layout">
          <div className="twin-map-frame">
            <div aria-label={mapUi.mapLabel} className="twin-map" ref={mapElement} role="application" />
            {mapStatus === "loading" && <div className="twin-map-state" role="status">{copy.mapLoading}</div>}
            {mapStatus === "error" && (
              <div className="twin-map-state twin-map-error" role="alert">
                {copy.mapError}
                <button aria-label={mapUi.retry} className="app-button secondary" onClick={() => window.location.reload()} type="button">↻</button>
              </div>
            )}
            <div className="twin-map-controls" aria-label={copy.layers}>
              <button aria-pressed={!satellite} className={!satellite ? "is-selected" : ""} onClick={() => setSatellite(false)} type="button">{copy.terrain}</button>
              <button aria-pressed={satellite} className={satellite ? "is-selected" : ""} onClick={() => setSatellite(true)} type="button">{copy.satellite}</button>
            </div>
          </div>
          <aside className="twin-side-panel">
            <h2>{copy.layers}</h2>
            <fieldset className="twin-layers">
              <legend className="visually-hidden">{copy.layers}</legend>
              {mapCategories.map((category) => {
                const label = category === "rail" ? copy.transport : category === "energy" ? copy.energy : category === "minerals" ? copy.minerals : copy.water;
                return (
                  <label key={category}>
                    <input checked={activeCategories.has(category)} onChange={() => toggleCategory(category)} type="checkbox" />
                    <i aria-hidden="true" style={{ backgroundColor: categoryColors[category] }} />
                    <span>{label}</span>
                  </label>
                );
              })}
            </fieldset>
            {selectedProject ? (
              <article aria-live="polite" className="twin-project-detail">
                <button aria-label={mapUi.closeProject} className="twin-close" onClick={() => setSelectedProject(null)} type="button">×</button>
                <p className="app-kicker">{t(selectedProject.sector)}</p>
                <h3>{selectedProject.name}</h3>
                <p className="twin-project-province">{selectedProject.province}</p>
                <dl>
                  <div><dt>{copy.investment}</dt><dd>{selectedProject.investmentEuro === null ? labels.notAssessed : new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(selectedProject.investmentEuro)}</dd></div>
                  <div><dt>{copy.multiplier}</dt><dd>{selectedProject.multiplier}</dd></div>
                  <div><dt>{copy.status}</dt><dd>{selectedProject.status}</dd></div>
                </dl>
                <h4>{copy.technical}</h4>
                <p>{selectedProject.summary}</p>
                <Link className="app-button" href={`/network/partners?project=${encodeURIComponent(selectedProject.name)}#consortium`}>{copy.join}</Link>
              </article>
            ) : (
              <p className="twin-hint">{labels.selectMarker}</p>
            )}
          </aside>
        </div>
        <p className="small-note twin-disclaimer">{copy.mapDisclaimer}</p>
      </div>
    </section>
  );
}

const budgetShares = [10, 20, 30, 20, 20];

export function EngineeringCopilot() {
  const { locale, t } = useLanguage();
  const copy = sovereignCopy[locale];
  const [province, setProvince] = useState<string>(afghanProvinces[0]);
  const [sectorId, setSectorId] = useState<string>(copilotSectors[0].id);
  const [budgetMillions, setBudgetMillions] = useState(100);
  const [generated, setGenerated] = useState(false);
  const sector = useMemo(() => copilotSectors.find((item) => item.id === sectorId) ?? copilotSectors[0], [sectorId]);
  const sectorTitle = sector.id === "agriculture" ? copilotSectorLabels[locale].precisionAgriculture
    : sector.id === "minerals" ? copilotSectorLabels[locale].criticalMinerals
      : sector.id === "education" ? copilotSectorLabels[locale].educationResearch
        : t(sector.labelKey);
  const currency = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{copy.copilotKicker}</p>
        <h1 className="app-title">{copy.copilotTitle}</h1>
        <p className="app-lede">{copy.copilotIntro}</p>
        <p className="app-notice">{copy.noApi}</p>
        <form className="copilot-config app-form" onSubmit={(event) => { event.preventDefault(); setGenerated(true); }}>
          <div className="app-form-grid">
            <label>{copy.province}
              <select value={province} onChange={(event) => setProvince(event.target.value)}>
                {afghanProvinces.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>{copy.sector}
              <select value={sectorId} onChange={(event) => setSectorId(event.target.value)}>
                {copilotSectors.map((item) => <option key={item.id} value={item.id}>
                  {item.id === "agriculture" ? copilotSectorLabels[locale].precisionAgriculture
                    : item.id === "minerals" ? copilotSectorLabels[locale].criticalMinerals
                      : item.id === "education" ? copilotSectorLabels[locale].educationResearch
                        : t(item.labelKey)}
                </option>)}
              </select>
            </label>
            <label className="wide">{copy.budget}: {currency.format(budgetMillions * 1_000_000)}
              <input aria-valuetext={currency.format(budgetMillions * 1_000_000)} max="10000" min="10" onChange={(event) => setBudgetMillions(Number(event.target.value))} step="10" type="range" value={budgetMillions} />
            </label>
          </div>
          <button className="app-button" type="submit">{copy.generate}</button>
        </form>
        {generated && (
          <section aria-live="polite" className="copilot-output">
            <div className="copilot-output-heading">
              <div><p className="app-kicker">{copy.candidate}</p><h2>{sectorTitle} · {province}</h2></div>
              <span>{currency.format(budgetMillions * 1_000_000)}</span>
            </div>
            <article className="copilot-focus"><h3>{copy.technical}</h3><p>{copilotSectorFocus[locale][sector.id]}</p></article>
            <div className="copilot-grid">
              <article className="directory-card">
                <h3>{copy.phases}</h3>
                <p className="copilot-standards-note">{copy.budgetFramework}</p>
                <ol className="copilot-phases">
                  {copy.phaseNames.map((name, index) => <li key={name}><span>{String(index + 1).padStart(2, "0")}</span><strong>{name}</strong><b>{budgetShares[index]}%</b><small>{currency.format(budgetMillions * 1_000_000 * budgetShares[index] / 100)}</small></li>)}
                </ol>
              </article>
              <article className="directory-card">
                <h3>{copy.checklist}</h3>
                <ul className="copilot-list">{copy.checklistItems.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article className="directory-card">
                <h3>{copy.standards}</h3>
                <p className="copilot-standards-note">{sectorTitle} · {province}</p>
                <ul className="copilot-list">{sector.standards.map((standard) => <li key={standard}>{standard}</li>)}</ul>
              </article>
              <article className="directory-card">
                <h3>{copy.risks}</h3>
                <ul className="copilot-list">{copy.riskItems.map((risk) => <li key={risk}>{risk}</li>)}</ul>
              </article>
            </div>
            <div className="app-notice">{copy.disclaimer} {copilotStandardsDisclaimer[locale]}</div>
          </section>
        )}
      </div>
    </section>
  );
}
