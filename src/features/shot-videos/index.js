"use strict";

// =====================================================================
// VIDEOS
// =====================================================================
function renderVideos() {
  const vp = getVp();
  const hasShots = vp?.shots?.length > 0;
  const anyImg = vp?.shots?.some((s) => s.imageStatus === "done");
  document
    .getElementById("vids-empty")
    .classList.toggle("hidden", hasShots && anyImg);
  const list = document.getElementById("vids-list");
  if (!hasShots || !anyImg) {
    list.classList.add("hidden");
    return;
  }
  list.classList.remove("hidden");
  list.innerHTML = vp.shots.map((s, i) => vidCard(s, i)).join("");
  vp.shots.forEach((s, i) => {
    if (s.imageStatus === "done") {
      const c = document.getElementById(`vid-canvas-${s.id}`);
      if (c) drawSbCanvas(`vid-canvas-${s.id}`, s, i);
    }
  });
}

function vidCard(s, i) {
  const preview =
    s.imageStatus === "done"
      ? `<canvas id="vid-canvas-${s.id}" width="120" height="213" style="width:100%;height:100%;object-fit:cover"></canvas>`
      : `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-3);font-size:10px;padding:8px;text-align:center">先生成分镜图</div>`;
  const statusMap = {
    idle: "未生成",
    generating: "生成中",
    done: "已完成",
    error: "失败",
  };
  const statusClass = s.videoStatus;
  return `<div class="vid-card" id="vidcard-${s.id}">
    <div class="vid-card-inner">
      <div class="vid-preview" style="width:100px;max-height:178px">${preview}
        ${s.videoStatus === "done" ? `<div class="vid-play-icon"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7L8 5Z" fill="currentColor"/></svg></div>` : ""}
      </div>
      <div class="vid-details">
        <div class="vid-head">
          <div><div class="vid-title">第 ${s.order} 镜 · ${esc(s.title)}</div><div style="font-size:11px;color:var(--text-3);margin-top:3px">${esc(s.typeLabel)} · ${s.duration}秒</div></div>
          <span class="vid-status-badge ${statusClass}">${statusMap[s.videoStatus] || "未生成"}</span>
        </div>
        ${
          s.videoStatus === "generating"
            ? `
        <div class="vid-prog-area">
          <div class="vid-prog-info"><span>${s.videoProgress || 0}%</span><span>AI 生成中…</span></div>
          <div class="vid-prog-bar-wrap"><div class="vid-prog-bar" id="vpb-${s.id}" style="width:${s.videoProgress}%"></div></div>
        </div>`
            : ""
        }
        <div class="vid-actions" style="margin-top:8px">
          ${
            s.imageStatus !== "done"
              ? '<span style="font-size:12px;color:var(--text-3)">请先生成分镜图</span>'
              : s.videoStatus === "idle" || s.videoStatus === "error"
                ? `<button class="btn btn-sm btn-primary" onclick="genOneVideo('${s.id}')">生成视频</button>`
                : s.videoStatus === "generating"
                  ? `<button class="btn btn-sm btn-ghost" disabled>生成中…</button>`
                  : `<button class="btn btn-sm btn-ghost" onclick="previewVideo('${s.id}')">预览</button><button class="btn btn-sm btn-ghost" onclick="regenVideo('${s.id}')">重新生成</button>`
          }
        </div>
      </div>
    </div>
  </div>`;
}

function generateAllVideos() {
  const vp = getVp();
  if (!vp?.shots?.some((s) => s.imageStatus === "done")) {
    alert("请先生成分镜图");
    return;
  }
  vp.shots
    .filter((s) => s.imageStatus === "done" && s.videoStatus !== "done")
    .forEach((s, i) => {
      setTimeout(() => genOneVideo(s.id), i * 1200);
    });
}

function genOneVideo(shotId) {
  const vp = getVp();
  const shot = vp.shots.find((s) => s.id === shotId);
  if (!shot) return;
  shot.videoStatus = "generating";
  shot.videoProgress = 0;
  saveState();
  updateVidCard(shot);
  const taskId = addTask(
    "video",
    `生成分镜视频 · 第${shot.order}镜 ${shot.title}`,
  );
  const totalDur = 4000 + Math.random() * 3000;
  const start = Date.now();
  const tick = setInterval(() => {
    const elapsed = Date.now() - start;
    const pct = Math.min(Math.round((elapsed / totalDur) * 100), 95);
    shot.videoProgress = pct;
    updateTaskProgress(taskId, pct);
    const pb = document.getElementById(`vpb-${shot.id}`);
    if (pb) pb.style.width = pct + "%";
    if (elapsed >= totalDur) {
      clearInterval(tick);
      shot.videoStatus = "done";
      shot.videoProgress = 100;
      shot.videoDataUrl = "canvas";
      saveState();
      completeTask(taskId);
      updateVidCard(shot, vp.shots.indexOf(shot));
      updateNavBadges();
      checkComposeReady();
    }
  }, 200);
}

function regenVideo(shotId) {
  const vp = getVp();
  const shot = vp.shots.find((s) => s.id === shotId);
  if (!shot) return;
  shot.videoStatus = "idle";
  shot.videoProgress = 0;
  shot.videoDataUrl = null;
  saveState();
  genOneVideo(shotId);
}

function updateVidCard(shot, idx) {
  const vp = getVp();
  const i =
    idx !== undefined ? idx : vp.shots.findIndex((s) => s.id === shot.id);
  const el = document.getElementById(`vidcard-${shot.id}`);
  if (!el) return;
  el.outerHTML = vidCard(shot, i);
  const c = document.getElementById(`vid-canvas-${shot.id}`);
  if (c && shot.imageStatus === "done")
    drawSbCanvas(`vid-canvas-${shot.id}`, shot, i);
}

function previewVideo(shotId) {
  const vp = getVp();
  const shot = vp.shots.find((s) => s.id === shotId);
  if (!shot) return;
  const idx = vp.shots.indexOf(shot);
  const body = document.getElementById("preview-body");
  const canvas = document.createElement("canvas");
  const id = `pv-${Date.now()}`;
  canvas.id = id;
  canvas.width = 270;
  canvas.height = 480;
  canvas.className = "preview-canvas";
  body.innerHTML = "";
  body.appendChild(canvas);
  setTimeout(() => drawSbCanvas(id, shot, idx), 50);
  document.getElementById("preview-title").textContent =
    `预览 · 第${shot.order}镜 ${shot.title}`;
  openModal("preview");
}

function checkComposeReady() {
  const vp = getVp();
  if (!vp?.shots) return;
  const allVidDone = vp.shots.every((s) => s.videoStatus === "done");
  document.getElementById("btn-compose").disabled = !allVidDone;
}
