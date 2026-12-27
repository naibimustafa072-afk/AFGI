"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const sectors = [
  ["01", "⚡", "ENERGY & POWER", "Global Energy Grid", "Clean solar, hydro and cross-border HVDC power infrastructure."],
  ["02", "🚆", "RAILWAY NETWORK", "Intercontinental Rail", "High-capacity trade corridors across Asia, Europe and the Middle East."],
  ["03", "🛣", "INFRASTRUCTURE", "Smart Infrastructure", "Resilient transit networks, civil engineering and urban development."],
  ["04", "◇", "GLOBAL INVESTMENT", "Capital & Investment", "Institutional project governance and international investment opportunities."]
];

function Earth() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 4.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);

    const globe = new THREE.Group();
    scene.add(globe);

    const geometry = new THREE.SphereGeometry(1.25, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      color: 0x173b58,
      metalness: 0.3,
      roughness: 0.7
    });

    const earth = new THREE.Mesh(geometry, material);
    globe.add(earth);

    const wireGeometry = new THREE.SphereGeometry(1.27, 32, 24);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x76a9ce,
      wireframe: true,
      transparent: true,
      opacity: 0.1
    });

    globe.add(new THREE.Mesh(wireGeometry, wireMaterial));

    const ringGeometry = new THREE.TorusGeometry(1.65, 0.006, 8, 160);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xd7ae5b
    });

    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2.6;
    scene.add(ring);

    const light = new THREE.DirectionalLight(0xffffff, 3);
    light.position.set(4, 3, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x36506b, 1.5));

    const loader = new THREE.TextureLoader();
    let active = true;

    loader.load(
      "https://threejs.org",
      texture => {
        if (!active) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        material.map = texture;
        material.color.set(0xffffff);
        material.needsUpdate = true;
      }
    );

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!reduced) {
        globe.rotation.y += 0.0015;
        ring.rotation.z += 0.0007;
      }
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      geometry.dispose();
      material.map?.dispose();
      material.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className="earthCanvas" aria-hidden="true" />;
}

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("Standby");

  async function ask() {
    if (!prompt.trim() || busy) return;

    setBusy(true);
    setAnswer("");

    try {
      const response = await fetch("/api/multi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          province: "Global Hub",
          prompt: prompt.trim()
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "AI connection failed.");
      }

      setAnswer(data.analysis);
      setStatus("Response received");
    } catch (error) {
      setAnswer(
        error instanceof Error
          ? error.message
          : "Unable to reach AI backend."
      );
      setStatus("Connection failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="titan">
      <style>{`
        .titan{--gold:#e5c27b;--muted:#9aadc5;background:#050a13;color:#eef4ff;min-height:100vh;font-family:Inter,Arial,sans-serif;overflow-x:hidden}
        .titan *{box-sizing:border-box}
        .titan a{text-decoration:none;color:inherit}
        .titan header{height:80px;padding:0 6%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #26364d;background:#080f1c;position:sticky;top:0;z-index:50}
        .titan .logo{font-size:25px;font-weight:900;letter-spacing:3px}
        .titan .gold,.titan .tag{color:var(--gold)}
        .titan .tag{font-size:10px;letter-spacing:2px;font-weight:700}
        .titan nav{display:flex;gap:24px;color:var(--muted);font-size:12px}
        .titan .hero{min-height:680px;padding:60px 7%;display:grid;grid-template-columns:1fr 1fr;align-items:center;background:radial-gradient(ellipse at 75% 45%,#183957,#091525 45%,#050a13 75%)}
        .titan h1{font-size:clamp(40px,5.5vw,74px);line-height:1.15;margin:22px 0;font-weight:800}
        .titan p{color:var(--muted);line-height:1.8}
        .titan .actions{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}
        .titan .btn{display:inline-block;background:var(--gold);color:#101827;padding:15px 24px;border:0;border-radius:6px;font-weight:bold;cursor:pointer}
        .titan .outline{background:transparent;color:var(--gold);border:1px solid #8a744a}
        .earthCanvas{height:520px;width:100%;animation:earthIn 1.5s ease}
        @keyframes earthIn{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}
        .titan section{padding:85px 7%;border-top:1px solid #1d2b40}
        .titan h2{font-size:clamp(28px,4vw,44px);margin:14px 0}
        .titan .grid{display:grid;grid-template-columns:1.5fr 1fr;gap:22px;margin-top:35px}
        .titan .panel,.titan .sector{background:linear-gradient(145deg,#101d30,#0a1422);border:1px solid #263a54;border-radius:14px;padding:24px}
        .titan iframe{width:100%;height:400px;border:0;border-radius:8px;margin-top:15px}
        .titan .row{display:flex;justify-content:space-between;gap:12px;padding:18px 0;border-bottom:1px solid #26364a;font-size:13px}
        .titan .row b{color:var(--gold)}
        .titan .notice{margin-top:20px;padding:15px;background:#17253a;border-left:3px solid var(--gold);color:#aab8ca;font-size:12px;line-height:1.7}
        .titan textarea{width:100%;min-height:140px;padding:15px;background:#070e1b;color:white;border:1px solid #354c69;border-radius:8px;font:inherit;resize:vertical;margin:15px 0}
        .titan button:disabled{opacity:.5;cursor:not-allowed}
        .titan .answer{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8;margin-top:20px}
        .titan .sectors{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:35px}
        .titan .sector{transition:.25s}
        .titan .sector:hover{transform:translateY(-7px);border-color:var(--gold)}
        .titan .symbol{font-size:38px;margin:25px 0}
        .titan footer{padding:35px 7%;display:flex;justify-content:space-between;flex-wrap:wrap;gap:15px;color:var(--muted);font-size:12px;border-top:1px solid #1d2b40}
        @media(max-width:850px){.titan .hero,.titan .grid{grid-template-columns:1fr}.titan .sectors{grid-template-columns:repeat(2,1fr)}.titan nav{display:none}.earthCanvas{height:400px}}
        @media(max-width:500px){.titan section{padding:55px 6%}.titan .sectors{grid-template-columns:1fr}.earthCanvas{height:320px}.titan iframe{height:280px}}
        @media(prefers-reduced-motion:reduce){.earthCanvas,.titan .sector{animation:none;transition:none}}
      `}</style>

      <header>
        <a href="/" className="logo">
          AFGI<span className="gold">GLOBAL</span>
        </a>
        <nav>
          <a href="#command">COMMAND CENTER</a>
          <a href="#ai">AI CENTER</a>
          <a href="#national">GLOBAL SECTORS</a>
        </nav>
        <span className="tag">GLOBAL INFRASTRUCTURE</span>
      </header>

      <div className="hero">
        <div>
          <div className="tag">GLOBAL INFRASTRUCTURE &amp; INTELLIGENCE</div>
          <h1>
            Shaping the Future<br/>
            <span className="gold">Across the World</span>
          </h1>
          <p>
            An intelligent global platform for infrastructure,
            energy, investment and artificial intelligence.
          </p>
          <div className="actions">
            <a className="btn" href="#command">Command Center</a>

AI Intelligence Core



02 / GLOBAL COMMAND CENTER
Global Infrastructure Command Center
WORLDWIDE GEOSPATIAL MAP


Global geospatial view — live telemetry feeds ready for integration.

System Diagnostics
Web InterfaceOperational
AI Core Engine{status}
3D GlobeActive (Three.js)
Global TelemetryStandby

Live infrastructure reports sync automatically with verified global data hubs.


03 / ARTIFICIAL INTELLIGENCE
AFGI Multi-AI Intelligence Center
Strategic Analysis
<textarea
value={prompt}
onChange={e => setPrompt(e.target.value)}
placeholder="Enter your global infrastructure, energy or investment query..."
/>
<button
className="btn"
disabled={busy || !prompt.trim()}
onClick={ask}
>
{busy ? "Processing..." : "Submit to AI Core"}

{answer && {answer}}
AI INFRASTRUCTURE
Ollama · Multi-AI
Configured modelqwen3:4b
API/api/multi-ai
System status{status}

Backend connectivity is confirmed upon receiving a successful response.


04 / GLOBAL & ECONOMIC DEVELOPMENT
Strategic Global Sectors
{sectors.map(([number, icon, en, title, desc]) => (

{number} / AFGI
{icon}
{en}
{title}
{desc}
Active Module

))}
AFGI GLOBAL
Building a smarter, connected future
© {new Date().getFullYear()} AFGI GLOBAL


);
}