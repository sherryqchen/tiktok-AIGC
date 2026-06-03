"use strict";

// =====================================================================
// OVERVIEW
// =====================================================================
function renderOverview() {
  const ws = getWs();
  const vp = getVp();
  if (!ws || !vp) return;
  const card = document.getElementById("ov-card");
  const matCount = ws.materials.length;
  const shotCount = vp.shots ? vp.shots.length : 0;
  const imgDone = vp.shots
    ? vp.shots.filter((s) => s.imageStatus === "done").length
    : 0;
  const vidDone = vp.shots
    ? vp.shots.filter((s) => s.videoStatus === "done").length
    : 0;
  card.innerHTML = `
    <div class="ov-main">
      <div class="ov-icon">${ws.name[0]}</div>
      <div>
        <div class="ov-title">${esc(ws.name)} · ${esc(vp.name)}</div>
        <div class="ov-meta">${esc(ws.productName)} · ${esc(ws.platform)} · ${esc(ws.category)}</div>
      </div>
    </div>
    <div class="ov-stats">
      <div class="ov-stat"><div class="ov-stat-val">${matCount}</div><div class="ov-stat-label">素材</div></div>
      <div class="ov-stat"><div class="ov-stat-val">${shotCount}</div><div class="ov-stat-label">分镜</div></div>
      <div class="ov-stat"><div class="ov-stat-val">${imgDone}</div><div class="ov-stat-label">分镜图</div></div>
      <div class="ov-stat"><div class="ov-stat-val">${vidDone}</div><div class="ov-stat-label">分镜视频</div></div>
    </div>`;

  const steps = [
    {
      id: "materials",
      label: "上传素材",
      desc: "上传商品图片、视频、文档",
      done: matCount > 0,
      sec: "materials",
    },
    {
      id: "brief",
      label: "生成 Brief",
      desc: "AI 分析素材，生成营销策略",
      done: !!vp.brief,
      sec: "brief",
    },
    {
      id: "prompts",
      label: "分镜提示词",
      desc: "生成视频分镜脚本",
      done: !!vp.shots,
      sec: "prompts",
    },
    {
      id: "storyboard",
      label: "生成分镜图",
      desc: "AI 生成参考图像",
      done: imgDone > 0 && imgDone === shotCount,
      sec: "storyboard",
    },
    {
      id: "videos",
      label: "生成分镜视频",
      desc: "AI 图转视频片段",
      done: vidDone > 0 && vidDone === shotCount,
      sec: "videos",
    },
    {
      id: "compose",
      label: "一键合成成片",
      desc: "合并所有片段",
      done: vp.finalVideo?.status === "done",
      sec: "compose",
    },
  ];

  const stepsEl = document.getElementById("steps");
  stepsEl.innerHTML = steps
    .map((s, i) => {
      const active = !s.done && (i === 0 || steps[i - 1].done);
      return `
      ${i > 0 ? '<div class="step-connector"></div>' : ""}
      <div class="step-item">
        <div class="step-num ${s.done ? "done" : active ? "active" : ""}">${s.done ? "✓" : i + 1}</div>
        <div class="step-content"><div class="step-title">${s.label}</div><div class="step-desc">${s.desc}</div></div>
        <div class="step-status">
          <span class="status-dot ${s.done ? "done" : active ? "active" : ""}"></span>
          <span class="status-text ${s.done ? "done" : active ? "active" : ""}">${s.done ? "已完成" : active ? "进行中" : "未开始"}</span>
        </div>
        <button class="step-action ${s.done ? "done-action" : ""}" onclick="navigateTo('${s.sec}')">${s.done ? "查看" : "开始"}</button>
      </div>`;
    })
    .join("");

  // Video projects panel
  const allVps = ws.videoProjects || [];
  const vpPanelEl = document.getElementById("ov-vp-panel");
  if (vpPanelEl) {
    vpPanelEl.innerHTML = `
      <div class="ov-vp-head">
        <span class="ov-vp-title">本工作区的视频项目（${allVps.length}）</span>
        <button class="btn btn-sm btn-ghost" onclick="createVideoProject()">+ 新建视频</button>
      </div>
      <div class="ov-vp-list">
        ${allVps
          .map((v) => {
            const active = v.id === ws.currentVideoId;
            const vDone = v.finalVideo?.status === "done";
            const vShots = v.shots?.length || 0;
            const vImgDone =
              v.shots?.filter((s) => s.imageStatus === "done").length || 0;
            const vVidDone =
              v.shots?.filter((s) => s.videoStatus === "done").length || 0;
            const statusLabel = vDone
              ? "已合成"
              : vVidDone > 0
                ? `${vVidDone}/${vShots} 视频`
                : vImgDone > 0
                  ? `${vImgDone}/${vShots} 分镜图`
                  : vShots > 0
                    ? `${vShots} 分镜`
                    : v.brief
                      ? "Brief 已生成"
                      : "未开始";
            const statusClass = vDone
              ? "done"
              : vShots > 0 || v.brief
                ? "active"
                : "";
            return `<div class="ov-vp-item ${active ? "ov-vp-active" : ""}" onclick="switchVideoProject('${v.id}')">
            <div class="ov-vp-item-left">
              <span class="ov-vp-dot ${statusClass}"></span>
              <span class="ov-vp-name">${esc(v.name)}</span>
              ${active ? '<span class="ov-vp-current">当前</span>' : ""}
            </div>
            <div class="ov-vp-item-right">
              <span class="ov-vp-status">${statusLabel}</span>
              <button class="ov-vp-rename" onclick="event.stopPropagation();promptRenameVideo('${v.id}')" title="改名">✏️</button>
              ${allVps.length > 1 ? `<button class="ov-vp-del" onclick="event.stopPropagation();deleteVideoProject('${v.id}')" title="删除">🗑</button>` : ""}
            </div>
          </div>`;
          })
          .join("")}
      </div>`;
  }
}
