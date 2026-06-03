"use strict";

// =====================================================================
// CANVAS IMAGE GENERATION
// =====================================================================
const PALETTES = [
  {
    bg1: "#0a0020",
    bg2: "#1a0040",
    glow: "#a855f7",
    accent: "#c084fc",
    label: "#e879f9",
  },
  {
    bg1: "#200000",
    bg2: "#400010",
    glow: "#ef4444",
    accent: "#f87171",
    label: "#fca5a5",
  },
  {
    bg1: "#000a20",
    bg2: "#001844",
    glow: "#3b82f6",
    accent: "#60a5fa",
    label: "#93c5fd",
  },
  {
    bg1: "#001a10",
    bg2: "#003020",
    glow: "#10b981",
    accent: "#34d399",
    label: "#6ee7b7",
  },
  {
    bg1: "#1a1000",
    bg2: "#342000",
    glow: "#f59e0b",
    accent: "#fbbf24",
    label: "#fde68a",
  },
  {
    bg1: "#200014",
    bg2: "#3c0022",
    glow: "#ec4899",
    accent: "#f472b6",
    label: "#fbcfe8",
  },
  {
    bg1: "#00141a",
    bg2: "#002840",
    glow: "#0ea5e9",
    accent: "#38bdf8",
    label: "#7dd3fc",
  },
  {
    bg1: "#15001a",
    bg2: "#280030",
    glow: "#8b5cf6",
    accent: "#a78bfa",
    label: "#ddd6fe",
  },
];

function drawSbCanvas(canvasId, shot, idx) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = 270,
    H = 480;
  canvas.width = W;
  canvas.height = H;
  const p = PALETTES[idx % PALETTES.length];

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, p.bg1);
  bg.addColorStop(1, p.bg2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(
    W / 2,
    H * 0.42,
    0,
    W / 2,
    H * 0.42,
    160,
  );
  glow.addColorStop(0, hexAlpha(p.glow, 0.35));
  glow.addColorStop(1, hexAlpha(p.glow, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  drawShotVisual(ctx, shot, idx, p, W, H);

  ctx.fillStyle = hexAlpha("#000000", 0.75);
  ctx.fillRect(0, H - 90, W, 90);

  ctx.fillStyle = p.accent;
  roundRect(ctx, 14, 14, 38, 22, 6);
  ctx.fill();
  ctx.fillStyle = "#000000";
  ctx.font = "bold 11px system-ui,sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`0${shot.order}`, 33, 28);

  ctx.fillStyle = p.label;
  ctx.font = "bold 10px system-ui,sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(shot.typeLabel || "", 14, H - 65);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 15px system-ui,sans-serif";
  ctx.fillText(shot.title || "", 14, H - 46);

  ctx.fillStyle = hexAlpha("#ffffff", 0.45);
  ctx.font = "10px system-ui,sans-serif";
  ctx.fillText(`${shot.duration || 5}秒`, 14, H - 28);

  ctx.fillStyle = hexAlpha("#ffffff", 0.25);
  ctx.font = "9px system-ui,sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("AI 生成", W - 14, H - 28);
}

function drawShotVisual(ctx, shot, idx, p, W, H) {
  const cx = W / 2,
    cy = H * 0.42;
  ctx.strokeStyle = hexAlpha(p.accent, 0.5);
  ctx.fillStyle = hexAlpha(p.accent, 0.12);
  ctx.lineWidth = 1.5;
  const type = shot.type;
  if (type === "hook") {
    [70, 100, 130].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = hexAlpha(p.accent, 0.3 - (r - 70) * 0.01);
      ctx.stroke();
    });
    ctx.fillStyle = p.accent;
    ctx.font = "bold 56px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("！", cx, cy);
    ctx.textBaseline = "alphabetic";
  } else if (type === "pain") {
    ctx.strokeStyle = hexAlpha(p.accent, 0.6);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 55, cy - 60);
    ctx.lineTo(cx + 55, cy + 60);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 55, cy - 60);
    ctx.lineTo(cx - 55, cy + 60);
    ctx.stroke();
    ctx.strokeStyle = hexAlpha(p.accent, 0.25);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 80, 0, Math.PI * 2, false);
    ctx.stroke();
  } else if (type === "product") {
    roundRect(ctx, cx - 55, cy - 75, 110, 150, 18);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 28, 0, Math.PI * 2);
    ctx.fillStyle = hexAlpha(p.accent, 0.2);
    ctx.fill();
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    sparkle(ctx, cx + 40, cy - 55, p.accent, 12);
    sparkle(ctx, cx - 45, cy + 50, p.accent, 8);
  } else if (type === "demo") {
    ctx.beginPath();
    ctx.arc(cx, cy, 55, 0, Math.PI * 2);
    ctx.fillStyle = hexAlpha(p.accent, 0.15);
    ctx.fill();
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    [
      [cx - 70, cy, cx - 60, cy],
      [cx + 60, cy, cx + 70, cy],
      [cx, cy - 70, cx, cy - 60],
      [cx, cy + 60, cx, cy + 70],
    ].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = hexAlpha(p.accent, 0.5);
      ctx.lineWidth = 2;
      ctx.stroke();
    });
    ctx.fillStyle = p.accent;
    ctx.font = "bold 22px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🔍", cx, cy);
    ctx.textBaseline = "alphabetic";
  } else if (type === "proof") {
    ctx.fillStyle = p.accent;
    ctx.font = "28px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("★★★★★", cx, cy - 20);
    ctx.fillStyle = hexAlpha("#ffffff", 0.12);
    roundRect(ctx, cx - 90, cy + 15, 180, 2, 1);
    ctx.fill();
    ctx.fillStyle = hexAlpha("#ffffff", 0.5);
    ctx.font = "12px system-ui";
    ctx.fillText("真实用户评价", cx, cy + 42);
    ctx.textBaseline = "alphabetic";
  } else if (type === "social") {
    ctx.fillStyle = hexAlpha(p.accent, 0.12);
    roundRect(ctx, cx - 90, cy - 65, 180, 130, 14);
    ctx.fill();
    ctx.strokeStyle = hexAlpha(p.accent, 0.4);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = p.accent;
    ctx.font = "bold 36px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText('"', cx - 60, cy - 30);
    ctx.fillStyle = hexAlpha("#ffffff", 0.65);
    ctx.font = "13px system-ui";
    ctx.fillText("真的太好用了！", cx, cy + 5);
    ctx.fillStyle = hexAlpha("#ffffff", 0.35);
    ctx.font = "10px system-ui";
    ctx.fillText("— 来自真实用户", cx, cy + 30);
    ctx.textBaseline = "alphabetic";
  } else if (type === "offer") {
    ctx.fillStyle = hexAlpha(p.accent, 0.18);
    roundRect(ctx, cx - 85, cy - 55, 170, 110, 16);
    ctx.fill();
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = p.accent;
    ctx.font = "bold 28px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("限时特惠", cx, cy - 12);
    ctx.fillStyle = hexAlpha("#ffffff", 0.9);
    ctx.font = "bold 20px system-ui";
    ctx.fillText("立即购买", cx, cy + 22);
    ctx.textBaseline = "alphabetic";
  } else {
    ctx.fillStyle = hexAlpha(p.accent, 0.15);
    roundRect(ctx, cx - 80, cy - 45, 160, 90, 45);
    ctx.fill();
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = p.accent;
    ctx.font = "bold 24px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🛒 立即下单", cx, cy);
    ctx.textBaseline = "alphabetic";
  }
}

function sparkle(ctx, x, y, color, size) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? size : size * 0.4;
    i === 0
      ? ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a))
      : ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
  }
  ctx.closePath();
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function hexAlpha(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// =====================================================================
