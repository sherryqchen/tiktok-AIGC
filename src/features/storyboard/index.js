"use strict";

// =====================================================================
// STORYBOARD
// =====================================================================
function renderStoryboard() {
  const vp = getVp();
  const hasShots = vp?.shots?.length > 0;
  document.getElementById("sb-empty").classList.toggle("hidden", hasShots);
  const grid = document.getElementById("sb-grid");
  if (!hasShots) {
    grid.classList.add("hidden");
    return;
  }
  grid.classList.remove("hidden");
  grid.innerHTML = vp.shots.map((s, i) => sbCard(s, i)).join("");
  vp.shots.forEach((s, i) => {
    if (s.imageStatus === "done" && s.imageDataUrl)
      drawSbCanvas(`sb-canvas-${s.id}`, s, i);
  });
}

function sbCard(s, i) {
  const imgArea =
    s.imageStatus === "done"
      ? `<canvas id="sb-canvas-${s.id}" width="270" height="480"></canvas>`
      : s.imageStatus === "generating"
        ? `<div class="sb-gen-indicator"><div class="spinner-ring"></div><p>生成中…</p></div>`
        : `<div class="sb-gen-indicator" style="gap:6px"><svg viewBox="0 0 24 24" width="28" height="28" style="opacity:.3"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2Zm-3-7-2.5-3.5L13 12.5 10 9l-4 5h12Z" fill="currentColor"/></svg><p style="font-size:11px;color:var(--text-3)">未生成</p></div>`;
  const overlay =
    s.imageStatus === "done"
      ? `<div class="sb-img-overlay">
        <button class="btn btn-sm btn-primary" onclick="openEditPrompt('${s.id}')"><svg viewBox="0 0 24 24" width="12" height="12"><path d="m11 4-7 7v3h3l7-7-3-3ZM20.5 4.5l-1-1a1.4 1.4 0 0 0-2 0l-1 1 3 3 1-1a1.4 1.4 0 0 0 0-2Z" fill="currentColor"/></svg>编辑提示词</button>
        <button class="btn btn-sm btn-ghost" onclick="regenShotImage('${s.id}')"><svg viewBox="0 0 24 24" width="12" height="12"><path d="M17.65 6.35A8 8 0 1 0 20 12h-2a6 6 0 1 1-1.76-4.24L13 11h7V4l-2.35 2.35Z" fill="currentColor"/></svg>重新生成</button>
      </div>`
      : "";
  return `<div class="sb-card" id="sbcard-${s.id}">
    <div class="sb-img-wrap" style="max-height:260px">${imgArea}${overlay}</div>
    <div class="sb-info">
      <div class="sb-shot-num">第 ${s.order} 镜 · ${esc(s.typeLabel)}</div>
      <div class="sb-shot-title">${esc(s.title)}</div>
      <div class="sb-shot-actions">
        ${s.imageStatus === "idle" ? `<button class="btn btn-sm btn-primary w-full" onclick="genOneShotImage('${s.id}')">生成图像</button>` : ""}
        ${s.imageStatus === "done" ? `<button class="btn btn-sm btn-ghost w-full" onclick="openEditPrompt('${s.id}')">编辑重生成</button>` : ""}
      </div>
    </div>
  </div>`;
}

function generateAllImages() {
  const vp = getVp();
  if (!vp?.shots) {
    alert("请先生成分镜提示词");
    return;
  }
  vp.shots.forEach((s, i) => {
    if (s.imageStatus !== "done")
      setTimeout(() => genOneShotImage(s.id), i * 800);
  });
}

function genOneShotImage(shotId) {
  const vp = getVp();
  const shot = vp.shots.find((s) => s.id === shotId);
  if (!shot) return;
  shot.imageStatus = "generating";
  saveState();
  updateSbCard(shot);
  const taskId = addTask(
    "image",
    `生成分镜图 · 第${shot.order}镜 ${shot.title}`,
  );
  const dur = 2000 + Math.random() * 2000;
  setTimeout(() => {
    shot.imageDataUrl = "canvas";
    shot.imageStatus = "done";
    saveState();
    completeTask(taskId);
    updateSbCard(shot, vp.shots.indexOf(shot));
    updateNavBadges();
    checkUpdateSbButtons();
  }, dur);
}

function regenShotImage(shotId) {
  const vp = getVp();
  const shot = vp.shots.find((s) => s.id === shotId);
  if (!shot) return;
  shot.imageStatus = "idle";
  shot.imageDataUrl = null;
  saveState();
  genOneShotImage(shotId);
}

function updateSbCard(shot, idx) {
  const vp = getVp();
  const i =
    idx !== undefined ? idx : vp.shots.findIndex((s) => s.id === shot.id);
  const el = document.getElementById(`sbcard-${shot.id}`);
  if (!el) return;
  el.outerHTML = sbCard(shot, i);
  if (shot.imageStatus === "done")
    drawSbCanvas(`sb-canvas-${shot.id}`, shot, i);
}

function checkUpdateSbButtons() {
  const vp = getVp();
  const allDone = vp.shots?.every((s) => s.imageStatus === "done");
  document.getElementById("btn-gen-all-imgs").textContent = allDone
    ? "全部重新生成"
    : "生成全部分镜图";
}
