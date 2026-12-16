"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

type SceneMode = "cinema" | "blueprint";

export default function Afghanistan2040Scene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [mode, setMode] = useState<SceneMode>("cinema");
  const [playing, setPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoUrl = process.env.NEXT_PUBLIC_AFGI_HERO_VIDEO_URL;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void video.play().catch(() => setVideoFailed(true));
    } else {
      video.pause();
    }
  }, [playing, videoUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = sceneRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !scene || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let previousFrame = -1000 / 60;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let sceneTime = 0;
    const resize = () => {
      const bounds = scene.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      paintAfghanistan(context, width, height, sceneTime, pointerRef.current, mode);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(scene);
    resize();

    const render = (time: number) => {
      if (time - previousFrame < 1000 / 60) {
        if (playing && !reducedMotion) frame = requestAnimationFrame(render);
        return;
      }
      previousFrame = time;
      sceneTime = time / 1000;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      paintAfghanistan(context, width, height, sceneTime, pointerRef.current, mode);
      if (playing && !reducedMotion) frame = requestAnimationFrame(render);
    };
    render(0);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [mode, playing]);

  function moveParallax(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (event.clientX - bounds.left) / bounds.width - 0.5,
      y: (event.clientY - bounds.top) / bounds.height - 0.5
    };
  }

  return (
    <>
      <div
        className={`hero-scene${mode === "blueprint" ? " is-blueprint" : ""}`}
        onPointerLeave={() => { pointerRef.current = { x: 0, y: 0 }; }}
        onPointerMove={moveParallax}
        ref={sceneRef}
      >
        {videoUrl && !videoFailed && (
          <video
            aria-hidden="true"
            autoPlay
            className="hero-scene-video"
            loop
            muted
            onError={() => setVideoFailed(true)}
            playsInline
            ref={videoRef}
            src={videoUrl}
          />
        )}
        <canvas aria-hidden="true" className="hero-scene-canvas" ref={canvasRef} />
        <div aria-hidden="true" className="hero-scene-vignette" />
      </div>
      <div className="hero-cinema-controls">
        <div className="hero-mode-switch" role="group" aria-label="Visual mode">
          <button aria-pressed={mode === "cinema"} onClick={() => setMode("cinema")} type="button">Live 2040 Cinema</button>
          <button aria-pressed={mode === "blueprint"} onClick={() => setMode("blueprint")} type="button">Interactive Blueprint View</button>
        </div>
        <button
          aria-label={playing ? "Pause animation" : "Play animation"}
          className="hero-play-toggle"
          onClick={() => setPlaying((current) => !current)}
          type="button"
        >
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>{playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className={`hero-scene-status${playing ? "" : " is-paused"}`} role="status">
        <span className="hero-status-pulse" />
        <span>AFGHANISTAN 2040 · SOVEREIGN TECH &amp; INNOVATION HORIZON</span>
      </div>
    </>
  );
}

function paintAfghanistan(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointer: { x: number; y: number },
  mode: SceneMode
) {
  if (!width || !height) return;
  const drift = (offset: number, strength: number) => offset + pointer.x * strength;
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#9dc2c7");
  sky.addColorStop(0.52, "#e5cda9");
  sky.addColorStop(1, "#d5a878");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const sunX = width * 0.73 + pointer.x * 11;
  const sunY = height * 0.25 + pointer.y * 8;
  const halo = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, height * 0.4);
  halo.addColorStop(0, "rgba(255,244,208,.88)");
  halo.addColorStop(0.18, "rgba(255,222,168,.36)");
  halo.addColorStop(1, "rgba(255,222,168,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255,244,215,.48)";
  for (let i = 0; i < 5; i += 1) {
    const cloudX = (width * (i * 0.27 + 0.08) + time * (3 + i) + pointer.x * (12 + i * 5)) % (width + 160) - 80;
    const cloudY = height * (0.17 + (i % 3) * 0.075) + pointer.y * 4;
    ctx.beginPath();
    ctx.ellipse(cloudX, cloudY, 53 + i * 8, 8 + i, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawMountainRange(ctx, width, height, drift(0, 10), 0.46, "#d1d1c2", 0.38, true);
  drawMountainRange(ctx, width, height, drift(0, 21), 0.59, "#82968c", 0.5, false);

  const ground = ctx.createLinearGradient(0, height * 0.62, 0, height);
  ground.addColorStop(0, "#829079");
  ground.addColorStop(0.55, "#455f50");
  ground.addColorStop(1, "#172f2a");
  ctx.fillStyle = ground;
  ctx.fillRect(0, height * 0.6, width, height * 0.4);

  drawCity(ctx, width, height, drift(0, 34), time);
  drawSolarFields(ctx, width, height, drift(0, 43), time);
  drawTransit(ctx, width, height, drift(0, 55), time);
  drawConnections(ctx, width, height, drift(0, 22), time);
  drawForeground(ctx, width, height, drift(0, 68), time);

  if (mode === "blueprint") drawBlueprint(ctx, width, height, time);
}

function drawMountainRange(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  offset: number,
  baseline: number,
  color: string,
  opacity: number,
  snow: boolean
) {
  const peaks = [0.02, 0.13, 0.22, 0.34, 0.45, 0.56, 0.68, 0.79, 0.91, 1.03];
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-50, height * baseline);
  peaks.forEach((point, index) => {
    const x = width * point + offset;
    const peak = height * (baseline - (index % 3 === 1 ? 0.25 : index % 3 === 0 ? 0.15 : 0.2));
    ctx.lineTo(x, peak);
    ctx.lineTo(x + width * 0.055, height * (baseline - 0.025));
  });
  ctx.lineTo(width + 60, height);
  ctx.lineTo(-60, height);
  ctx.closePath();
  ctx.fill();
  if (snow) {
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = "#fff8e9";
    peaks.forEach((point, index) => {
      if (index % 2 !== 1) return;
      const x = width * point + offset;
      const peak = height * (baseline - 0.25);
      ctx.beginPath();
      ctx.moveTo(x, peak);
      ctx.lineTo(x + width * 0.035, peak + height * 0.105);
      ctx.lineTo(x + width * 0.016, peak + height * 0.09);
      ctx.lineTo(x - width * 0.01, peak + height * 0.11);
      ctx.closePath();
      ctx.fill();
    });
  }
  ctx.globalAlpha = 1;
}

function drawCity(ctx: CanvasRenderingContext2D, width: number, height: number, offset: number, time: number) {
  const baseY = height * 0.78;
  const count = Math.ceil(width / 38);
  for (let i = 0; i < count; i += 1) {
    const x = i * 38 - 8 + offset;
    const buildingWidth = 19 + (i * 17) % 18;
    const buildingHeight = height * (0.08 + ((i * 29) % 100) / 420);
    const y = baseY - buildingHeight;
    ctx.fillStyle = i % 4 === 0 ? "#426a60" : i % 3 === 0 ? "#52766b" : "#345b52";
    ctx.fillRect(x, y, buildingWidth, buildingHeight);

    if (i % 5 === 1) {
      ctx.fillStyle = "rgba(221,233,200,.55)";
      ctx.fillRect(x + buildingWidth * 0.46, y - height * 0.075, 2, height * 0.075);
      ctx.beginPath();
      ctx.arc(x + buildingWidth * 0.46 + 1, y - height * 0.08, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(239,223,174,.6)";
    const rows = Math.floor(buildingHeight / 13);
    for (let row = 1; row < rows; row += 1) {
      for (let column = 0; column < Math.floor(buildingWidth / 8); column += 1) {
        const flicker = Math.sin(time * 1.7 + i * 2 + row * 7 + column) > 0.7;
        if (flicker) {
          ctx.fillRect(x + 4 + column * 8, y + row * 12, 2, 4);
        }
      }
    }
  }

  const towers = [
    { x: width * 0.47, w: 42, h: 0.26 },
    { x: width * 0.62, w: 54, h: 0.32 },
    { x: width * 0.81, w: 39, h: 0.23 }
  ];
  towers.forEach(({ x, w, h }, index) => {
    const towerX = x + offset * 0.2;
    const towerY = baseY - height * h;
    const gradient = ctx.createLinearGradient(towerX, towerY, towerX + w, baseY);
    gradient.addColorStop(0, "rgba(202,235,222,.78)");
    gradient.addColorStop(1, "rgba(76,132,117,.8)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(towerX + w * 0.2, baseY);
    ctx.lineTo(towerX + w * 0.32, towerY + 13);
    ctx.quadraticCurveTo(towerX + w / 2, towerY - 5, towerX + w * 0.68, towerY + 13);
    ctx.lineTo(towerX + w * 0.8, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(235,247,224,.55)";
    ctx.lineWidth = 1;
    for (let row = 0; row < 7; row += 1) {
      const y = towerY + 24 + row * 14;
      ctx.beginPath();
      ctx.moveTo(towerX + 10, y);
      ctx.lineTo(towerX + w - 10, y);
      ctx.stroke();
    }
    ctx.fillStyle = "#c5e1b4";
    for (let floor = 0; floor < 4; floor += 1) {
      const gardenY = towerY + height * (0.09 + floor * 0.047);
      ctx.fillRect(towerX + 3, gardenY, w - 6, 3);
      ctx.fillStyle = "rgba(201,220,162,.88)";
      ctx.fillRect(towerX - 2, gardenY - 4, w + 4, 2);
      ctx.fillStyle = "#c5e1b4";
    }
    ctx.fillStyle = "rgba(201,220,162,.7)";
    ctx.beginPath();
    ctx.arc(towerX + w / 2, towerY - 7 - Math.sin(time + index) * 2, 3, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawSolarFields(ctx: CanvasRenderingContext2D, width: number, height: number, offset: number, time: number) {
  ctx.save();
  ctx.translate(offset, 0);
  for (let row = 0; row < 3; row += 1) {
    const y = height * (0.81 + row * 0.035);
    const panelWidth = width * 0.12;
    const x = width * (0.08 + row * 0.025);
    ctx.fillStyle = "#183e43";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + panelWidth, y - height * 0.035);
    ctx.lineTo(x + panelWidth + 18, y - height * 0.005);
    ctx.lineTo(x + 18, y + height * 0.03);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(175,223,218,.56)";
    ctx.lineWidth = 1;
    for (let cell = 0; cell < 5; cell += 1) {
      const glint = 0.25 + (Math.sin(time * 1.4 + cell + row) + 1) * 0.2;
      ctx.globalAlpha = glint;
      ctx.beginPath();
      ctx.moveTo(x + cell * panelWidth / 5, y);
      ctx.lineTo(x + cell * panelWidth / 5 + 15, y + height * 0.026);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawTransit(ctx: CanvasRenderingContext2D, width: number, height: number, offset: number, time: number) {
  const y = height * 0.68;
  ctx.save();
  ctx.translate(offset, 0);
  ctx.strokeStyle = "rgba(216,239,204,.7)";
  ctx.lineWidth = 2;
  ctx.shadowColor = "#c7edce";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(-20, y + height * 0.06);
  ctx.bezierCurveTo(width * 0.28, y - height * 0.08, width * 0.6, y + height * 0.11, width + 30, y - height * 0.04);
  ctx.stroke();
  ctx.shadowBlur = 0;
  const trainX = ((time * 90) % (width + 190)) - 150;
  const trainY = y + Math.sin((trainX / width) * Math.PI * 2) * height * 0.045;
  const train = ctx.createLinearGradient(trainX, trainY, trainX + 110, trainY + 18);
  train.addColorStop(0, "#f3ead0");
  train.addColorStop(0.45, "#d4e9dc");
  train.addColorStop(1, "#76aaa2");
  ctx.fillStyle = train;
  ctx.beginPath();
  ctx.moveTo(trainX, trainY + 8);
  ctx.quadraticCurveTo(trainX + 16, trainY - 4, trainX + 37, trainY - 3);
  ctx.lineTo(trainX + 100, trainY + 9);
  ctx.quadraticCurveTo(trainX + 111, trainY + 12, trainX + 113, trainY + 19);
  ctx.lineTo(trainX + 6, trainY + 20);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#274e51";
  for (let i = 0; i < 5; i += 1) ctx.fillRect(trainX + 31 + i * 13, trainY + 4, 8, 6);
  ctx.restore();
}

function drawConnections(ctx: CanvasRenderingContext2D, width: number, height: number, offset: number, time: number) {
  ctx.save();
  ctx.translate(offset, 0);
  for (let i = 0; i < 3; i += 1) {
    const x = width * (0.22 + i * 0.27);
    const top = height * (0.31 + (i % 2) * 0.045);
    const base = height * (0.68 + (i % 2) * 0.045);
    const beam = ctx.createLinearGradient(x, top, x, base);
    beam.addColorStop(0, "rgba(197,245,238,0)");
    beam.addColorStop(0.55, "rgba(197,245,238,.5)");
    beam.addColorStop(1, "rgba(197,245,238,.05)");
    ctx.strokeStyle = beam;
    ctx.lineWidth = i === 1 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x, base);
    ctx.stroke();
    ctx.fillStyle = "rgba(216,251,226,.88)";
    ctx.beginPath();
    ctx.arc(x, top + Math.sin(time * 1.2 + i) * 5, 2.5, 0, Math.PI * 2);
    ctx.fill();
    if (i === 1) {
      ctx.strokeStyle = "rgba(207,239,231,.45)";
      ctx.beginPath();
      ctx.ellipse(x, top - 4, 17, 5, -0.25, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const nodes = [
    [0.12, 0.53], [0.25, 0.61], [0.37, 0.48], [0.51, 0.57], [0.64, 0.43],
    [0.78, 0.56], [0.9, 0.45], [0.31, 0.72], [0.59, 0.69], [0.83, 0.71]
  ];
  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(187,231,211,.31)";
  for (let i = 0; i < nodes.length - 1; i += 1) {
    const [x1, y1] = nodes[i];
    const [x2, y2] = nodes[i + 1];
    ctx.beginPath();
    ctx.moveTo(width * x1, height * y1);
    ctx.quadraticCurveTo(width * ((x1 + x2) / 2), height * (Math.min(y1, y2) - 0.04), width * x2, height * y2);
    ctx.stroke();
    const progress = (time * 0.25 + i * 0.17) % 1;
    const pulseX = width * (x1 + (x2 - x1) * progress);
    const pulseY = height * (y1 + (y2 - y1) * progress) - Math.sin(progress * Math.PI) * height * 0.04;
    ctx.fillStyle = "rgba(207,245,219,.9)";
    ctx.beginPath();
    ctx.arc(pulseX, pulseY, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(205,239,211,.8)";
  nodes.forEach(([x, y], index) => {
    ctx.beginPath();
    ctx.arc(width * x, height * y, index % 3 === 0 ? 2.5 : 1.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawForeground(ctx: CanvasRenderingContext2D, width: number, height: number, offset: number, time: number) {
  ctx.save();
  ctx.translate(offset, 0);
  for (let i = 0; i < 18; i += 1) {
    const x = ((i * 83) % width) + Math.sin(time * 0.4 + i) * 4;
    const y = height * (0.79 + (i % 5) * 0.035);
    const trunkHeight = 12 + (i % 4) * 4;
    ctx.fillStyle = "#29463b";
    ctx.fillRect(x, y, 2, trunkHeight);
    ctx.fillStyle = i % 2 ? "#496d52" : "#62805a";
    ctx.beginPath();
    ctx.arc(x + 1, y - 4, 7 + (i % 3) * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBlueprint(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  ctx.fillStyle = "rgba(13,38,53,.28)";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(178,232,237,.25)";
  ctx.lineWidth = 1;
  const grid = 42;
  for (let x = 0; x < width; x += grid) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += grid) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(199,244,225,.82)";
  ctx.setLineDash([5, 8]);
  ctx.beginPath();
  ctx.moveTo(width * 0.1, height * 0.73);
  ctx.bezierCurveTo(width * 0.35, height * 0.61, width * 0.61, height * 0.79, width * 0.9, height * 0.49);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(225,251,226,.9)";
  ctx.font = "600 10px sans-serif";
  ctx.fillText("34 PROVINCES · CLEAN TRANSIT · RENEWABLE GRID", 22, height - 24);
  ctx.fillStyle = "rgba(206,246,224,.9)";
  ctx.beginPath();
  ctx.arc(width * (0.5 + Math.sin(time * 0.35) * 0.1), height * 0.66, 3, 0, Math.PI * 2);
  ctx.fill();
}
