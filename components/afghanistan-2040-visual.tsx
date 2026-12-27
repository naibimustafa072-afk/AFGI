"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import type { Locale } from "@/lib/translations";

type ViewMode = "cinema" | "blueprint";

const controls: Record<Locale, { cinema: string; blueprint: string; pause: string; play: string }> = {
  en: { cinema: "Live 2040 Cinema", blueprint: "Interactive Blueprint View", pause: "Pause", play: "Play" },
  de: { cinema: "Live-Kino 2040", blueprint: "Interaktive Blaupause", pause: "Pausieren", play: "Abspielen" },
  "fa-AF": { cinema: "سینمای زندهٔ ۲۰۴۰", blueprint: "نمای نقشهٔ تعاملی", pause: "توقف", play: "پخش" },
  ps: { cinema: "د ۲۰۴۰ ژوندی سینما", blueprint: "متقابلې نقشې لید", pause: "درول", play: "پیلول" },
  fr: { cinema: "Cinéma 2040 en direct", blueprint: "Vue plan interactif", pause: "Pause", play: "Lecture" },
  ar: { cinema: "سينما ٢٠٤٠ المباشرة", blueprint: "عرض المخطط التفاعلي", pause: "إيقاف مؤقت", play: "تشغيل" },
  zh: { cinema: "2040 实景影院", blueprint: "交互式蓝图视图", pause: "暂停", play: "播放" },
  ru: { cinema: "Кино 2040 в реальном времени", blueprint: "Интерактивный чертёж", pause: "Пауза", play: "Воспроизвести" }
};

function getHeroVideoUrl(): string | null {
  const rawUrl = process.env.NEXT_PUBLIC_AFGI_HERO_VIDEO_URL;
  if (!rawUrl) return null;

  try {
    const url = new URL(rawUrl);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function drawScene(
  canvas: HTMLCanvasElement,
  timestamp: number,
  mode: ViewMode,
  parallax: { x: number; y: number }
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  if (!width || !height) return;
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  const blueprint = mode === "blueprint";
  const drift = timestamp * 0.000018;
  const accent = blueprint ? "rgba(120, 221, 231, .75)" : "rgba(178, 232, 198, .78)";
  const line = blueprint ? "rgba(136, 223, 239, .48)" : "rgba(204, 230, 202, .4)";

  const sky = context.createLinearGradient(0, 0, width * 0.8, height);
  sky.addColorStop(0, blueprint ? "rgba(13, 35, 57, .34)" : "rgba(15, 33, 38, .24)");
  sky.addColorStop(0.56, blueprint ? "rgba(31, 82, 105, .17)" : "rgba(206, 154, 104, .16)");
  sky.addColorStop(1, "rgba(12, 27, 28, .3)");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const sunX = width * (0.76 + parallax.x * 0.018);
  const sunY = height * 0.22 + parallax.y * 8;
  const sunGlow = context.createRadialGradient(sunX, sunY, 2, sunX, sunY, height * 0.29);
  sunGlow.addColorStop(0, blueprint ? "rgba(102, 222, 243, .19)" : "rgba(255, 221, 164, .38)");
  sunGlow.addColorStop(1, "rgba(255, 220, 164, 0)");
  context.fillStyle = sunGlow;
  context.fillRect(0, 0, width, height * 0.7);
  context.beginPath();
  context.arc(sunX, sunY, Math.min(width, height) * 0.055, 0, Math.PI * 2);
  context.fillStyle = blueprint ? "rgba(163, 236, 248, .42)" : "rgba(255, 226, 179, .64)";
  context.fill();

  if (blueprint) {
    context.strokeStyle = "rgba(113, 207, 228, .12)";
    context.lineWidth = 1;
    for (let x = 0; x < width; x += 34) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, height);
      context.stroke();
    }
    for (let y = 0; y < height; y += 34) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(width, y);
      context.stroke();
    }
  }

  function mountain(points: Array<[number, number]>, color: string, offset: number, snow = false) {
    const ctx = context;
    if (!ctx) return;
    const shift = parallax.x * width * offset * 0.018;
    ctx.beginPath();
    ctx.moveTo(-width * 0.1, height);
    for (const [x, y] of points) ctx.lineTo(x * width + shift, y * height + parallax.y * height * offset * 0.012);
    ctx.lineTo(width * 1.1, height);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (snow) {
      ctx.beginPath();
      for (let index = 0; index < points.length; index += 2) {
        const [x, y] = points[index];
        const next = points[Math.min(index + 1, points.length - 1)];
        ctx.moveTo(x * width + shift, y * height + 4);
        ctx.lineTo((x + next[0]) * width / 2 + shift, (y + next[1]) * height * 0.5);
        ctx.lineTo(next[0] * width + shift, next[1] * height + 4);
      }
      ctx.strokeStyle = blueprint ? "rgba(136, 223, 239, .7)" : "rgba(244, 241, 220, .88)";
      ctx.lineWidth = Math.max(1, width / 1100);
      ctx.stroke();
    }
  }

  mountain(
    [[0, 0.46], [0.09, 0.29], [0.17, 0.41], [0.28, 0.19], [0.36, 0.39], [0.48, 0.15], [0.57, 0.4], [0.7, 0.25], [0.79, 0.42], [0.9, 0.22], [1, 0.39]],
    blueprint ? "rgba(26, 73, 91, .7)" : "rgba(104, 119, 112, .73)", 1, true
  );
  mountain(
    [[0, 0.55], [0.13, 0.39], [0.24, 0.52], [0.4, 0.31], [0.55, 0.52], [0.69, 0.35], [0.83, 0.53], [1, 0.36]],
    blueprint ? "rgba(15, 53, 69, .8)" : "rgba(58, 83, 74, .82)", 1.8
  );

  const cityBase = height * 0.79;
  const buildingCount = Math.max(13, Math.round(width / 52));
  for (let index = 0; index < buildingCount; index++) {
    const normalized = index / (buildingCount - 1);
    const x = normalized * width - width * 0.015 + parallax.x * width * 0.006;
    const buildingWidth = width / buildingCount * (0.45 + (index % 3) * 0.12);
    const tall = index % 7 === 2 || index % 9 === 4;
    const buildingHeight = height * (tall ? 0.18 + (index % 4) * 0.025 : 0.07 + (index % 5) * 0.018);
    const top = cityBase - buildingHeight;
    const glass = context.createLinearGradient(x, top, x + buildingWidth, cityBase);
    glass.addColorStop(0, blueprint ? "rgba(26, 86, 108, .84)" : "rgba(29, 59, 54, .9)");
    glass.addColorStop(1, blueprint ? "rgba(15, 48, 67, .92)" : "rgba(17, 40, 37, .96)");
    context.fillStyle = glass;
    context.fillRect(x, top, buildingWidth, buildingHeight);

    if (index % 4 === 0) {
      context.fillStyle = blueprint ? "rgba(91, 205, 198, .78)" : "rgba(147, 195, 139, .82)";
      context.fillRect(x - 1, top - 3, buildingWidth + 2, 3);
      for (let tree = 0; tree < 3; tree++) {
        context.beginPath();
        context.arc(x + 4 + tree * Math.max(5, buildingWidth / 4), top - 5, 2.2, 0, Math.PI * 2);
        context.fill();
      }
    }

    if (tall) {
      context.beginPath();
      context.moveTo(x, top);
      context.lineTo(x + buildingWidth * 0.5, top - height * 0.045);
      context.lineTo(x + buildingWidth, top);
      context.strokeStyle = line;
      context.lineWidth = 1.2;
      context.stroke();
      context.fillStyle = blueprint ? "rgba(99, 222, 230, .32)" : "rgba(174, 218, 172, .3)";
      context.fillRect(x + buildingWidth * 0.1, top + buildingHeight * 0.23, buildingWidth * 0.8, 2);
      context.fillRect(x + buildingWidth * 0.1, top + buildingHeight * 0.59, buildingWidth * 0.8, 2);
    }

    const columns = Math.max(1, Math.floor(buildingWidth / 8));
    const rows = Math.max(1, Math.floor(buildingHeight / 13));
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const lit = (index * 7 + row * 3 + column * 5) % 4 !== 0;
        if (!lit) continue;
        context.fillStyle = blueprint ? "rgba(106, 224, 240, .45)" : "rgba(244, 204, 133, .45)";
        context.fillRect(x + 3 + column * 8, top + 8 + row * 13, 2, 4);
      }
    }
    if (index % 4 === 1) {
      context.strokeStyle = accent;
      context.beginPath();
      context.moveTo(x + buildingWidth * 0.5, top - 8);
      context.lineTo(x + buildingWidth * 0.5, top + 1);
      context.stroke();
    }
  }
  context.fillStyle = blueprint ? "rgba(8, 31, 44, .9)" : "rgba(13, 34, 30, .95)";
  context.fillRect(0, cityBase, width, height - cityBase);

  const spireX = width * 0.76;
  const spireBase = height * 0.82;
  const spireTop = height * 0.54;
  context.beginPath();
  context.moveTo(spireX - width * 0.012, spireBase);
  context.lineTo(spireX - width * 0.004, spireTop + height * 0.07);
  context.lineTo(spireX, spireTop);
  context.lineTo(spireX + width * 0.004, spireTop + height * 0.07);
  context.lineTo(spireX + width * 0.012, spireBase);
  context.closePath();
  context.fillStyle = blueprint ? "rgba(67, 166, 185, .54)" : "rgba(130, 193, 176, .48)";
  context.fill();
  context.strokeStyle = accent;
  context.lineWidth = 1;
  context.stroke();
  for (let level = 0; level < 5; level++) {
    const levelY = spireTop + height * (0.09 + level * 0.038);
    context.beginPath();
    context.moveTo(spireX - width * 0.007, levelY);
    context.lineTo(spireX + width * 0.007, levelY);
    context.stroke();
  }
  const water = context.createLinearGradient(0, height * 0.82, width, height * 0.9);
  water.addColorStop(0, "rgba(62, 157, 181, 0)");
  water.addColorStop(0.58, blueprint ? "rgba(90, 211, 235, .3)" : "rgba(109, 189, 195, .23)");
  water.addColorStop(1, "rgba(62, 157, 181, 0)");
  context.fillStyle = water;
  context.beginPath();
  context.moveTo(width * 0.42, height * 0.83);
  context.quadraticCurveTo(width * 0.68, height * 0.87, width * 1.04, height * 0.84);
  context.lineTo(width * 1.04, height * 0.91);
  context.quadraticCurveTo(width * 0.68, height * 0.94, width * 0.42, height * 0.88);
  context.closePath();
  context.fill();

  // Solar fields glint at a slow cadence while the skyline remains steady.
  for (let row = 0; row < 3; row++) {
    const y = height * (0.84 + row * 0.045);
    for (let column = 0; column < 8; column++) {
      const x = width * (0.05 + column * 0.047) + row * 5;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + width * 0.038, y - height * 0.012);
      context.lineTo(x + width * 0.038, y - height * 0.002);
      context.lineTo(x, y + height * 0.01);
      context.closePath();
      context.fillStyle = blueprint ? "rgba(46, 135, 160, .52)" : "rgba(116, 162, 146, .48)";
      context.fill();
      context.strokeStyle = "rgba(188, 222, 205, .32)";
      context.stroke();
      const shimmer = (Math.sin(drift * 2 + row + column) + 1) * 0.5;
      context.fillStyle = `rgba(255, 227, 159, ${shimmer * 0.18})`;
      context.fillRect(x + 2, y + 1, width * 0.03, 1);
    }
  }

  // Elevated maglev route and moving train.
  context.beginPath();
  context.moveTo(width * 0.31 + parallax.x * 1.8, height * 0.69);
  context.bezierCurveTo(width * 0.5, height * 0.61, width * 0.65, height * 0.72, width * 1.04, height * 0.64);
  context.strokeStyle = blueprint ? "rgba(113, 221, 244, .72)" : "rgba(204, 231, 195, .72)";
  context.lineWidth = blueprint ? 1.4 : 2;
  context.stroke();
  context.beginPath();
  context.moveTo(width * 0.31 + parallax.x * 1.8, height * 0.702);
  context.bezierCurveTo(width * 0.5, height * 0.622, width * 0.65, height * 0.732, width * 1.04, height * 0.652);
  context.strokeStyle = "rgba(218, 235, 213, .24)";
  context.lineWidth = 1;
  context.stroke();
  const trainProgress = ((timestamp * 0.000045) % 1);
  const trainX = width * (0.33 + trainProgress * 0.61);
  const trainY = height * (0.686 - Math.sin(trainProgress * Math.PI) * 0.025);
  context.save();
  context.translate(trainX, trainY);
  context.rotate(-0.04);
  context.fillStyle = blueprint ? "rgba(133, 234, 248, .95)" : "rgba(245, 238, 215, .96)";
  context.shadowColor = blueprint ? "#68dff4" : "#b8e4bd";
  context.shadowBlur = 16;
  context.fillRect(-width * 0.04, -height * 0.012, width * 0.09, height * 0.023);
  context.shadowBlur = 0;
  context.fillStyle = "rgba(28, 77, 78, .85)";
  context.fillRect(-width * 0.023, -height * 0.006, width * 0.047, height * 0.006);
  context.restore();

  // Fiber-optic links converge across the city, with luminous nodes.
  const links: Array<[number, number, number, number]> = [
    [0.08, 0.74, 0.46, 0.56], [0.19, 0.78, 0.54, 0.58], [0.38, 0.81, 0.63, 0.57],
    [0.57, 0.78, 0.71, 0.56], [0.81, 0.76, 0.76, 0.54], [0.95, 0.8, 0.82, 0.58]
  ];
  context.setLineDash(blueprint ? [3, 5] : [1, 7]);
  context.lineWidth = 1.2;
  for (const [x1, y1, x2, y2] of links) {
    context.beginPath();
    context.moveTo(x1 * width, y1 * height);
    context.quadraticCurveTo(width * ((x1 + x2) / 2), height * 0.61, x2 * width, y2 * height);
    context.strokeStyle = line;
    context.stroke();
    for (let step = 0; step < 3; step++) {
      const progress = (drift * 0.3 + step / 3) % 1;
      const px = x1 + (x2 - x1) * progress;
      const py = y1 + (y2 - y1) * progress - Math.sin(progress * Math.PI) * 0.13;
      context.beginPath();
      context.arc(px * width, py * height, 1.7, 0, Math.PI * 2);
      context.fillStyle = accent;
      context.fill();
    }
  }
  context.setLineDash([]);

  // Orbital relay and its fine communication beam.
  const satelliteX = width * (0.2 + ((drift * 0.18) % 0.62));
  const satelliteY = height * 0.13 + Math.sin(drift * 4) * 7;
  context.save();
  context.translate(satelliteX, satelliteY);
  context.rotate(0.32);
  context.fillStyle = accent;
  context.fillRect(-5, -2, 10, 4);
  context.strokeStyle = accent;
  context.strokeRect(-15, -3, 8, 6);
  context.strokeRect(8, -3, 8, 6);
  context.restore();
  context.beginPath();
  context.moveTo(satelliteX, satelliteY + 5);
  context.lineTo(width * 0.66, height * 0.59);
  context.strokeStyle = blueprint ? "rgba(114, 221, 243, .26)" : "rgba(222, 230, 190, .24)";
  context.setLineDash([2, 6]);
  context.stroke();
  context.setLineDash([]);
}

export default function Afghanistan2040Visual() {
  const { locale } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef({ x: 0, y: 0 });
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<ViewMode>("cinema");
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const labels = controls[locale];
  const videoUrl = getHeroVideoUrl();

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionPreference.matches);
    if (motionPreference.matches) setPlaying(false);
    const updateMotionPreference = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) setPlaying(false);
    };
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let frameId = 0;
    let lastTimestamp = 0;

    const render = (timestamp: number) => {
      lastTimestamp = timestamp;
      drawScene(canvas, timestamp, mode, parallaxRef.current);
      if (playing && !reducedMotion && !document.hidden) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    const resizeObserver = new ResizeObserver(() => drawScene(canvas, lastTimestamp, mode, parallaxRef.current));
    resizeObserver.observe(canvas);
    const updateParallax = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
        parallaxRef.current = { x: 0, y: 0 };
        if (!playing || reducedMotion) drawScene(canvas, lastTimestamp, mode, parallaxRef.current);
        return;
      }
      parallaxRef.current = {
        x: Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2)),
        y: Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2))
      };
      if (!playing || reducedMotion) drawScene(canvas, lastTimestamp, mode, parallaxRef.current);
    };
    const updateVisibility = () => {
      if (document.hidden) window.cancelAnimationFrame(frameId);
      else if (playing && !reducedMotion) frameId = window.requestAnimationFrame(render);
    };
    window.addEventListener("pointermove", updateParallax, { passive: true });
    document.addEventListener("visibilitychange", updateVisibility);
    drawScene(canvas, 0, mode, parallaxRef.current);
    if (playing && !reducedMotion && !document.hidden) frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", updateParallax);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [mode, playing, reducedMotion]);

  function togglePlayback() {
    const next = !playing;
    setPlaying(next);
    if (videoRef.current) {
      if (next) void videoRef.current.play().catch(() => setVideoFailed(true));
      else videoRef.current.pause();
    }
  }

  return (
    <div className="hero-visual" role="group" aria-label="Illustrative Afghanistan 2040 city panorama">
      {videoUrl && !videoFailed && (
        <video
          aria-hidden="true"
          autoPlay={playing}
          className="hero-video"
          loop
          muted
          onError={() => setVideoFailed(true)}
          playsInline
          ref={videoRef}
          src={videoUrl}
          tabIndex={-1}
        />
      )}
      <canvas aria-hidden="true" className={`hero-canvas${mode === "blueprint" ? " is-blueprint" : ""}`} ref={canvasRef} />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-status" dir="ltr">
        <span className="hero-status-light" />
        <span>AFGHANISTAN 2040 · SOVEREIGN TECH &amp; INNOVATION HORIZON</span>
      </div>
      <div className="hero-visual-controls" dir="ltr" role="group" aria-label="Hero visual controls">
        <button aria-pressed={mode === "cinema"} onClick={() => setMode("cinema")} type="button">{labels.cinema}</button>
        <button aria-pressed={mode === "blueprint"} onClick={() => setMode("blueprint")} type="button">{labels.blueprint}</button>
        <button aria-label={playing ? labels.pause : labels.play} onClick={togglePlayback} type="button">
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
          <span>{playing ? labels.pause : labels.play}</span>
        </button>
      </div>
      <span className="hero-vision-caption" dir="ltr">WORLD #1 CIVILIZATION · ILLUSTRATIVE VISION, NOT A LIVE FORECAST</span>
    </div>
  );
}
