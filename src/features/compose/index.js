"use strict";

// =====================================================================
// COMPOSE
// =====================================================================
function renderCompose() {
  const ws = getWs();
  const vp = getVp();
  const seqEl = document.getElementById("shot-seq");
  const progEl = document.getElementById("compose-prog");
  const finalEl = document.getElementById("final-video");
  const cfgEl = document.getElementById("compose-cfg");

  if (vp?.finalVideo?.status === "done") {
    progEl.classList.add("hidden");
    cfgEl.classList.add("hidden");
    finalEl.classList.remove("hidden");
    renderFinalVideo(vp.finalVideo);
  } else {
    progEl.classList.add("hidden");
    finalEl.classList.add("hidden");
    cfgEl.classList.remove("hidden");
  }

  if (!vp?.shots?.length) {
    seqEl.innerHTML =
      '<div style="color:var(--text-3);font-size:13px;padding:16px 0">请先生成分镜提示词</div>';
    return;
  }
  seqEl.innerHTML = `<div class="shot-seq-label">分镜序列 (${vp.shots.length} 个片段)</div>
    <div class="shot-seq-row">
      ${vp.shots
        .map(
          (s, i) => `
        <div style="display:flex;align-items:center">
          <div class="seq-item">
            <div class="seq-thumb" id="seq-thumb-${s.id}">
              ${s.imageStatus === "done" ? `<canvas id="seqc-${s.id}" width="80" height="142"></canvas>` : `<div class="seq-empty-thumb">第${s.order}镜</div>`}
              ${s.videoStatus === "done" ? '<div style="position:absolute;inset:0;background:rgba(16,185,129,.15);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="16" height="16" style="color:#10b981"><path d="M8 5v14l11-7L8 5Z" fill="currentColor"/></svg></div>' : ""}
            </div>
            <div class="seq-num">第${s.order}镜</div>
          </div>
          ${i < vp.shots.length - 1 ? '<div class="seq-connector"></div>' : ""}
        </div>`,
        )
        .join("")}
    </div>`;
  vp.shots.forEach((s, i) => {
    const c = document.getElementById(`seqc-${s.id}`);
    if (c && s.imageStatus === "done") drawSbCanvas(`seqc-${s.id}`, s, i);
  });
  checkComposeReady();
}

function composeVideo() {
  const vp = getVp();
  if (!vp?.shots?.every((s) => s.videoStatus === "done")) {
    alert("请先生成所有分镜视频");
    return;
  }
  const music = document.getElementById("c-music").value;
  const transition = document.getElementById("c-trans").value;
  const ratio = document.getElementById("c-ratio").value;

  document.getElementById("compose-cfg").classList.add("hidden");
  const progEl = document.getElementById("compose-prog");
  progEl.classList.remove("hidden");
  const taskId = addTask("compose", "一键合成成片");
  const compSteps = [
    "下载分镜视频片段…",
    "添加转场效果…",
    "混音背景音乐…",
    "合并视频轨道…",
    "生成最终成片…",
    "上传完成！",
  ];
  let step = 0;
  const progBar = document.getElementById("compose-prog-bar");
  const stepEl = document.getElementById("compose-prog-step");
  const interval = setInterval(() => {
    step++;
    const pct = Math.min(Math.round((step / compSteps.length) * 100), 97);
    progBar.style.width = pct + "%";
    if (compSteps[step]) stepEl.textContent = compSteps[step];
    updateTaskProgress(taskId, pct);
    if (step >= compSteps.length) {
      clearInterval(interval);
      setTimeout(() => {
        progBar.style.width = "100%";
        completeTask(taskId);
        const totalDur = vp.shots.reduce((a, s) => a + (s.duration || 5), 0);
        vp.finalVideo = {
          status: "done",
          dataUrl: "canvas",
          duration: totalDur,
          format: ratio,
          music,
          transition,
        };
        saveState();
        progEl.classList.add("hidden");
        document.getElementById("final-video").classList.remove("hidden");
        renderFinalVideo(vp.finalVideo);
        document.getElementById("btn-preview").disabled = false;
        document.getElementById("btn-export").disabled = false;
        updateNavBadges();
      }, 500);
    }
  }, 700);
}

function renderFinalVideo(fv) {
  const vp = getVp();
  const player = document.getElementById("fv-player");
  const canvas = document.createElement("canvas");
  canvas.width = 270;
  canvas.height = 480;
  player.innerHTML = "";
  player.appendChild(canvas);
  if (vp.shots?.length > 0) {
    const lastDone = vp.shots.filter((s) => s.imageStatus === "done").pop();
    if (lastDone) {
      const id = `fv-${Date.now()}`;
      canvas.id = id;
      setTimeout(
        () => drawSbCanvas(id, lastDone, vp.shots.indexOf(lastDone)),
        50,
      );
    }
  }
  document.getElementById("fv-meta").innerHTML = `
    <div class="fv-meta-item"><div class="fv-meta-label">总时长</div><div class="fv-meta-val">${fv.duration}秒</div></div>
    <div class="fv-meta-item"><div class="fv-meta-label">画幅</div><div class="fv-meta-val">${fv.format}</div></div>
    <div class="fv-meta-item"><div class="fv-meta-label">分镜数</div><div class="fv-meta-val">${vp.shots?.length || 0} 个</div></div>
    <div class="fv-meta-item"><div class="fv-meta-label">背景音乐</div><div class="fv-meta-val">${fv.music === "none" ? "无" : fv.music}</div></div>`;
}
