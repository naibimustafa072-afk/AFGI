"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { afghanProvinceProfiles, provinceName, provinceProfileCopy, verifiedProvinceFacts, type AfghanProvinceProfile, type ProvinceMetric } from "@/lib/afghan-provinces";
import { afghanProvinces, copilotSectorFocus, copilotSectorLabels, copilotSectors, copilotStandardsDisclaimer, digitalTwinUiCopy, sovereignCopy, suiteLabels, twinLines, twinProjects, type TwinCategory, type TwinProject } from "@/lib/sovereign-suite";

type MapInstance = {
  once(event: string, callback: () => void): void;
  addSource(id: string, source: Record<string, unknown>): void;
  addLayer(layer: Record<string, unknown>): void;
  setLayoutProperty(layer: string, name: string, value: string): void;
  easeTo(options: Record<string, unknown>): void;
  flyTo(options: Record<string, unknown>): void;
  getPitch(): number;
  getZoom(): number;
  getBearing(): number;
  remove(): void;
};
type MapMarker = {
  setLngLat(coordinates: [number, number]): MapMarker;
  addTo(map: MapInstance): MapMarker;
  getElement(): HTMLElement;
  remove(): void;
};
type MapLibreApi = {
  Map: new (options: Record<string, unknown>) => MapInstance;
  Marker: new (options: Record<string, unknown>) => MapMarker;
  supported(): boolean;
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
    script.async = true;
    const sources = [
      "https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.js",
      "https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.js"
    ];
    let sourceIndex = 0;
    const loadNextSource = () => {
      script.src = sources[sourceIndex];
    };
    script.onload = () => {
      const api = getApi();
      if (api) resolve(api);
      else if (sourceIndex < sources.length - 1) {
        sourceIndex += 1;
        loadNextSource();
      } else reject(new Error("MapLibre did not initialize."));
    };
    script.onerror = () => {
      if (sourceIndex < sources.length - 1) {
        sourceIndex += 1;
        loadNextSource();
      } else reject(new Error("Could not load MapLibre."));
    };
    loadNextSource();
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

function fallbackCoordinates(coordinates: [number, number]) {
  return {
    x: ((coordinates[0] - 59) / 13) * 1000,
    y: ((39 - coordinates[1]) / 10) * 680
  };
}

export function DigitalTwin() {
  const { locale, t } = useLanguage();
  const copy = sovereignCopy[locale];
  const labels = suiteLabels[locale];
  const mapUi = digitalTwinUiCopy[locale];
  const mapElement = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<MapInstance | null>(null);
  const mapMarkers = useRef<{ category: TwinCategory; marker: MapMarker }[]>([]);
  const provinceMarkers = useRef<{ profile: AfghanProvinceProfile; marker: MapMarker }[]>([]);
  const [selectedProject, setSelectedProject] = useState<TwinProject | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<AfghanProvinceProfile | null>(null);
  const [activeCategories, setActiveCategories] = useState<Set<TwinCategory>>(() => new Set(mapCategories));
  const [satellite, setSatellite] = useState(false);
  const [provincesVisible, setProvincesVisible] = useState(true);
  const [mapStatus, setMapStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const provinceUi = provinceProfileCopy[locale];
  const renderProvinceMetrics = (profile: AfghanProvinceProfile, metrics: ProvinceMetric[]) => {
    const facts = verifiedProvinceFacts[profile.id];
    const population = Number(facts?.population?.value);
    return (
      <dl className="twin-dossier-metrics">
        {metrics.map((metric) => {
          const fact = facts?.[metric];
          const numericValue = fact ? Number(fact.value) : Number.NaN;
          const share = ["urbanPopulation", "ruralPopulation", "workingAgePopulation"].includes(metric)
            && Number.isFinite(numericValue) && population > 0
            ? new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(numericValue / population)
            : "";
          const value = fact
            ? `${new Intl.NumberFormat(locale).format(numericValue)}${share ? ` (${share})` : ""}`
            : provinceUi.dossier.notVerified;
          return (
            <div key={metric}>
              <dt>{provinceUi.dossier.metrics[metric]}</dt>
              <dd>
                <span>{value}</span>
                {fact ? <a href={fact.sourceUrl} rel="noreferrer" target="_blank">{fact.source} ({fact.year})</a> : null}
              </dd>
            </div>
          );
        })}
      </dl>
    );
  };

  useEffect(() => {
    let active = true;
    let map: MapInstance | null = null;
    void loadMapLibre().then((api) => {
      if (!active || !mapElement.current) return;
      if (!api.supported()) {
        setMapStatus("fallback");
        return;
      }
      map = new api.Map({
        container: mapElement.current,
        style: {
          version: 8,
          sources: {
            "afgi-osm": {
              type: "raster",
              tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
              tileSize: 256,
              maxzoom: 19,
              attribution: "© OpenStreetMap contributors"
            },
            "afgi-topographic": {
              type: "raster",
              tiles: ["https://a.tile.opentopomap.org/{z}/{x}/{y}.png"],
              tileSize: 256,
              maxzoom: 17,
              attribution: "Map data © OpenStreetMap contributors, SRTM | Map style © OpenTopoMap (CC-BY-SA)"
            },
            "afgi-satellite-source": {
              type: "raster",
              tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
              tileSize: 256,
              maxzoom: 18,
              attribution: "Imagery © Esri and its suppliers"
            }
          },
          layers: [
            { id: "afgi-osm", type: "raster", source: "afgi-osm" },
            {
              id: "afgi-topographic",
              type: "raster",
              source: "afgi-topographic",
              paint: { "raster-opacity": 0.88 }
            },
            {
              id: "afgi-satellite",
              type: "raster",
              source: "afgi-satellite-source",
              layout: { visibility: "none" }
            }
          ]
        },
        center: [67.7100, 33.9391],
        zoom: 5.4,
        pitch: 45,
        bearing: -12,
        maxPitch: 70,
        attributionControl: true,
        cooperativeGestures: true
      });
      mapInstance.current = map;
      map.once("style.load", () => {
        if (!active || !map) return;
        const initializedMap = map;
        try {
          map.addSource("afgi-corridors", { type: "geojson", data: lineFeatures() });
          for (const category of mapCategories) {
            map.addLayer({
              id: `afgi-glow-${category}`,
              type: "line",
              source: "afgi-corridors",
              filter: ["==", ["get", "category"], category],
              paint: {
                "line-color": categoryColors[category],
                "line-width": category === "rail" ? 11 : 9,
                "line-opacity": 0.34,
                "line-blur": 6,
                "line-dasharray": category === "water" ? [2, 1.3] : [1, 0]
              }
            });
            map.addLayer({
              id: `afgi-line-${category}`,
              type: "line",
              source: "afgi-corridors",
              filter: ["==", ["get", "category"], category],
              paint: {
                "line-color": categoryColors[category],
                "line-width": category === "rail" ? 3.2 : 2.6,
                "line-opacity": 0.98,
                "line-blur": 0.2,
                "line-dasharray": category === "water" ? [2, 1.3] : [1, 0],
                "line-cap": "round",
                "line-join": "round"
              }
            });
          }
          mapMarkers.current = twinProjects.map((project) => {
            const element = document.createElement("button");
            element.className = `twin-map-pin twin-map-pin-${project.category}`;
            element.type = "button";
            element.setAttribute("aria-label", project.name);
            element.title = project.name;
            element.innerHTML = `<svg viewBox="0 0 32 40" aria-hidden="true"><path d="M16 1.5C7.99 1.5 1.5 7.99 1.5 16c0 10.1 14.5 22.5 14.5 22.5S30.5 26.1 30.5 16C30.5 7.99 24.01 1.5 16 1.5Z" fill="${categoryColors[project.category]}" stroke="#fffdf7" stroke-width="2"/><circle cx="16" cy="16" r="5" fill="#fffdf7"/></svg>`;
            element.addEventListener("click", (event) => {
              event.stopPropagation();
              setSelectedProvince(null);
              setSelectedProject(project);
            });
            const marker = new api.Marker({ element, anchor: "bottom" }).setLngLat(project.coordinates).addTo(initializedMap);
            return { category: project.category, marker };
          });
          provinceMarkers.current = afghanProvinceProfiles.map((profile) => {
            const name = provinceName(profile, locale);
            const element = document.createElement("button");
            element.className = "twin-province-pin";
            element.type = "button";
            element.setAttribute("aria-label", name);
            element.title = name;
            element.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="10" fill="#f1ca66" stroke="#fffdf7" stroke-width="2"/><circle cx="13" cy="13" r="3" fill="#485644"/></svg>';
            element.addEventListener("click", (event) => {
              event.stopPropagation();
              setSelectedProject(null);
              setSelectedProvince(profile);
            });
            const marker = new api.Marker({ element, anchor: "center" }).setLngLat(profile.coordinates).addTo(initializedMap);
            return { profile, marker };
          });
          setMapStatus("ready");
        } catch (error) {
          console.error("Could not finish initializing the AFGI terrain map:", error);
          provinceMarkers.current.forEach(({ marker }) => marker.remove());
          provinceMarkers.current = [];
          mapMarkers.current.forEach(({ marker }) => marker.remove());
          mapMarkers.current = [];
          map.remove();
          map = null;
          mapInstance.current = null;
          if (active) setMapStatus("fallback");
        }
      });
    }).catch((error: unknown) => {
      console.error("Could not initialize the AFGI terrain map:", error);
      if (active) setMapStatus("fallback");
    });

    return () => {
      active = false;
      mapMarkers.current.forEach(({ marker }) => marker.remove());
      mapMarkers.current = [];
      provinceMarkers.current.forEach(({ marker }) => marker.remove());
      provinceMarkers.current = [];
      map?.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    provinceMarkers.current.forEach(({ profile, marker }) => {
      const name = provinceName(profile, locale);
      marker.getElement().setAttribute("aria-label", name);
      marker.getElement().title = name;
    });
  }, [locale, mapStatus]);

  useEffect(() => {
    provinceMarkers.current.forEach(({ marker }) => {
      marker.getElement().style.display = provincesVisible ? "" : "none";
    });
  }, [provincesVisible, mapStatus]);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map || mapStatus !== "ready") return;
    for (const category of mapCategories) {
      const visibility = activeCategories.has(category) ? "visible" : "none";
      mapMarkers.current
        .filter((entry) => entry.category === category)
        .forEach(({ marker }) => { marker.getElement().style.display = activeCategories.has(category) ? "" : "none"; });
      map.setLayoutProperty(`afgi-glow-${category}`, "visibility", visibility);
      map.setLayoutProperty(`afgi-line-${category}`, "visibility", visibility);
    }
  }, [activeCategories, mapStatus]);

  useEffect(() => {
    const map = mapInstance.current;
    if (map && mapStatus === "ready") {
      map.setLayoutProperty("afgi-topographic", "visibility", satellite ? "none" : "visible");
      map.setLayoutProperty("afgi-satellite", "visibility", satellite ? "visible" : "none");
    }
  }, [satellite, mapStatus]);

  function moveMap(options: Record<string, unknown>) {
    mapInstance.current?.easeTo({ ...options, duration: 450 });
  }

  function zoomMap(amount: number) {
    const map = mapInstance.current;
    if (map) moveMap({ zoom: map.getZoom() + amount });
  }

  function rotateMap(amount: number) {
    const map = mapInstance.current;
    if (map) moveMap({ bearing: map.getBearing() + amount });
  }

  function togglePitch() {
    const map = mapInstance.current;
    if (map) moveMap({ pitch: map.getPitch() > 0 ? 0 : 45 });
  }

  function resetView() {
    mapInstance.current?.flyTo({
      center: [67.7100, 33.9391],
      zoom: 5.4,
      pitch: 45,
      bearing: -12,
      duration: 1200
    });
  }

  function toggleCategory(category: TwinCategory) {
    setActiveCategories((current) => {
      const next = new Set(current);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  }

  function jumpToProvince(id: string) {
    const profile = afghanProvinceProfiles.find((item) => item.id === id);
    if (!profile) return;
    setProvincesVisible(true);
    setSelectedProject(null);
    setSelectedProvince(profile);
    mapInstance.current?.flyTo({
      center: profile.coordinates,
      zoom: 7.2,
      pitch: 45,
      bearing: -12,
      duration: 1000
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
            {mapStatus === "loading" && <div className="twin-map-loading" role="status">{copy.mapLoading}</div>}
            {mapStatus === "fallback" && (
              <div aria-label={mapUi.mapLabel} className="twin-map-fallback" role="region">
                <p role="status">{mapUi.fallback}</p>
                <svg aria-hidden="true" className="twin-fallback-routes" viewBox="0 0 1000 680" preserveAspectRatio="none">
                  <path className="twin-fallback-country" d="M120 275 196 168 370 129 497 167 655 116 832 163 902 278 820 403 676 481 525 529 358 488 203 430 114 353Z" />
                  <path className="twin-fallback-province" d="m196 168 160 320m14-359 45 379m82-341-32 362m190-413-15 357m160-318-80 357M120 275l782 3M114 353l706 50" />
                  {twinLines.filter((line) => activeCategories.has(line.category)).map((line, index) => (
                    <polyline
                      className={`twin-fallback-route twin-fallback-route-${line.category}`}
                      key={`${line.category}-${index}`}
                      points={line.coordinates.map(([lng, lat]) => {
                        const point = fallbackCoordinates([lng, lat]);
                        return `${point.x},${point.y}`;
                      }).join(" ")}
                    />
                  ))}
                </svg>
                {provincesVisible && afghanProvinceProfiles.map((profile) => {
                  const point = fallbackCoordinates(profile.coordinates);
                  return (
                    <button
                      aria-label={provinceName(profile, locale)}
                      className="twin-province-pin twin-fallback-province-pin"
                      key={profile.id}
                      onClick={() => { setSelectedProject(null); setSelectedProvince(profile); }}
                      style={{ left: `${point.x / 10}%`, top: `${point.y / 6.8}%` }}
                      title={provinceName(profile, locale)}
                      type="button"
                    >
                      <svg aria-hidden="true" viewBox="0 0 26 26"><circle cx="13" cy="13" r="10" fill="#f1ca66" stroke="#fffdf7" strokeWidth="2" /><circle cx="13" cy="13" r="3" fill="#485644" /></svg>
                    </button>
                  );
                })}
                {twinProjects.filter((project) => activeCategories.has(project.category)).map((project) => {
                  const point = fallbackCoordinates(project.coordinates);
                  return (
                    <button
                      aria-label={project.name}
                      className={`twin-map-pin twin-map-pin-${project.category} twin-fallback-pin`}
                      key={project.id}
                      onClick={() => { setSelectedProvince(null); setSelectedProject(project); }}
                      style={{ left: `${point.x / 10}%`, top: `${point.y / 6.8}%` }}
                      title={project.name}
                      type="button"
                    >
                      <svg aria-hidden="true" viewBox="0 0 32 40"><path d="M16 1.5C7.99 1.5 1.5 7.99 1.5 16c0 10.1 14.5 22.5 14.5 22.5S30.5 26.1 30.5 16C30.5 7.99 24.01 1.5 16 1.5Z" fill={categoryColors[project.category]} stroke="#fffdf7" strokeWidth="2" /><circle cx="16" cy="16" r="5" fill="#fffdf7" /></svg>
                    </button>
                  );
                })}
              </div>
            )}
            <div className="twin-map-controls" aria-label={copy.layers}>
              <button aria-pressed={!satellite} className={!satellite ? "is-selected" : ""} disabled={mapStatus !== "ready"} onClick={() => setSatellite(false)} type="button">{copy.terrain}</button>
              <button aria-pressed={satellite} className={satellite ? "is-selected" : ""} disabled={mapStatus !== "ready"} onClick={() => setSatellite(true)} type="button">{copy.satellite}</button>
            </div>
            <label className="twin-province-jump">
              <span className="visually-hidden">{provinceUi.jumpToProvince}</span>
              <select aria-label={provinceUi.jumpToProvince} disabled={mapStatus === "loading"} onChange={(event) => jumpToProvince(event.target.value)} value={selectedProvince?.id ?? ""}>
                <option value="">{provinceUi.jumpToProvince}</option>
                {afghanProvinceProfiles.map((profile) => (
                  <option key={profile.id} value={profile.id}>{provinceName(profile, locale)}</option>
                ))}
              </select>
            </label>
            <div className="twin-view-controls" aria-label={mapUi.viewControls}>
              <button aria-label={mapUi.zoomIn} disabled={mapStatus !== "ready"} onClick={() => zoomMap(1)} type="button">+</button>
              <button aria-label={mapUi.zoomOut} disabled={mapStatus !== "ready"} onClick={() => zoomMap(-1)} type="button">−</button>
              <button aria-label={mapUi.rotateLeft} disabled={mapStatus !== "ready"} onClick={() => rotateMap(-30)} type="button">↶</button>
              <button aria-label={mapUi.rotateRight} disabled={mapStatus !== "ready"} onClick={() => rotateMap(30)} type="button">↷</button>
              <button aria-label={mapUi.pitch} disabled={mapStatus !== "ready"} onClick={togglePitch} type="button">◇</button>
              <button aria-label={mapUi.resetView} disabled={mapStatus !== "ready"} onClick={resetView} type="button">⌂</button>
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
              <label>
                <input checked={provincesVisible} onChange={() => setProvincesVisible((visible) => !visible)} type="checkbox" />
                <i aria-hidden="true" className="twin-province-key" />
                <span>{provinceUi.provinceLayer}</span>
              </label>
            </fieldset>
            {selectedProvince ? (
              <article aria-live="polite" className="twin-project-detail twin-province-dossier">
                <button aria-label={mapUi.closeProject} className="twin-close" onClick={() => setSelectedProvince(null)} type="button">×</button>
                <p className="app-kicker">{provinceUi.dossier.title}</p>
                <h3>{provinceName(selectedProvince, locale)}</h3>
                <p className="twin-project-province">{provinceUi.regions[selectedProvince.region]}</p>
                <h4>{provinceUi.dossier.people}</h4>
                {renderProvinceMetrics(selectedProvince, [
                  "population", "urbanPopulation", "ruralPopulation", "workingAgePopulation",
                  "youthWorkforce", "povertyFoodSecurity", "housingEmployment", "humanCapital"
                ])}
                <p className="twin-profile-note">{provinceUi.dossier.populationNote}</p>
                <h4>{provinceUi.dossier.assets}</h4>
                <ul className="twin-profile-list">
                  {selectedProvince.strengths.map((strength) => <li key={strength}>{provinceUi.strengths[strength]}</li>)}
                </ul>
                <p className="twin-profile-note">{provinceUi.dossier.assetsNote}</p>
                <h4>{provinceUi.projectsLabel}</h4>
                <ul className="twin-profile-list">
                  {selectedProvince.projects.map((project) => <li key={project}>{provinceUi.projects[project]}</li>)}
                </ul>
                <h4>{provinceUi.dossier.deficits}</h4>
                {renderProvinceMetrics(selectedProvince, [
                  "powerDeficit", "roadsRail", "waterIrrigation", "healthcare", "education", "digitalConnectivity"
                ])}
                <h4>{provinceUi.dossier.rebuild}</h4>
                <ol className="twin-profile-list twin-dossier-phases">
                  {provinceUi.dossier.phases.map((phase) => <li key={phase}>{phase}</li>)}
                </ol>
                <h4>{provinceUi.dossier.vision}</h4>
                <ul className="twin-profile-list">
                  {provinceUi.dossier.targets.map((target) => <li key={target}>{target}</li>)}
                </ul>
                <dl className="twin-dossier-investment">
                  <div><dt>{provinceUi.dossier.investmentLabel}</dt><dd>{provinceUi.dossier.investmentTbd}</dd></div>
                </dl>
                <p className="twin-profile-note">{provinceUi.locationNote}</p>
                <Link className="app-button" href={`/ai-copilot?province=${encodeURIComponent(selectedProvince.id)}`}>{provinceUi.openCopilot}</Link>
              </article>
            ) : selectedProject ? (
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

  useEffect(() => {
    const requestedProvince = new URLSearchParams(window.location.search).get("province");
    const provinceMatch = afghanProvinces.find((item) => item === requestedProvince);
    if (provinceMatch) setProvince(provinceMatch);
  }, []);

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
