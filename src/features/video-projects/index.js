"use strict";

// =====================================================================
// VIDEO PROJECTS
// =====================================================================
function createVideoProject(name) {
  const ws = getWs();
  if (!ws) return;
  const n = name || `视频 ${ws.videoProjects.length + 1}`;
  const vp = { id: uid(), name: n, brief: null, shots: null, finalVideo: null };
  ws.videoProjects.push(vp);
  ws.currentVideoId = vp.id;
  saveState();
  renderVideoTabs();
  navigateTo("overview");
}

function switchVideoProject(id) {
  const ws = getWs();
  if (!ws || ws.currentVideoId === id) return;
  briefEditMode = false;
  ws.currentVideoId = id;
  saveState();
  renderVideoTabs();
  navigateTo(currentSection); // stay on current page
}

function deleteVideoProject(id) {
  const ws = getWs();
  if (!ws || ws.videoProjects.length <= 1) return;
  if (!confirm("确定删除该视频项目？此操作不可撤销。")) return;
  ws.videoProjects = ws.videoProjects.filter((v) => v.id !== id);
  if (ws.currentVideoId === id) ws.currentVideoId = ws.videoProjects[0].id;
  saveState();
  renderVideoTabs();
  navigateTo(currentSection);
}

function renameVideoProject(id, newName) {
  const ws = getWs();
  if (!ws) return;
  const vp = ws.videoProjects.find((v) => v.id === id);
  if (!vp || !newName.trim()) return;
  vp.name = newName.trim();
  saveState();
  renderVideoTabs();
}

function renderVideoTabs() {
  const ws = getWs();
  const el = document.getElementById("video-tabs");
  if (!el || !ws) return;
  const vpList = ws.videoProjects || [];
  el.innerHTML =
    `<span class="vtab-label">视频项目</span>` +
    vpList
      .map((vp) => {
        const active = vp.id === ws.currentVideoId;
        const done = vp.finalVideo?.status === "done";
        const inProgress = vp.shots?.length > 0 || vp.brief;
        const dot = done
          ? "vtab-dot-done"
          : inProgress
            ? "vtab-dot-progress"
            : "";
        return `<button class="vtab ${active ? "active" : ""}" onclick="switchVideoProject('${vp.id}')" ondblclick="promptRenameVideo('${vp.id}')" title="双击改名">
        ${dot ? `<span class="vtab-dot ${dot}"></span>` : ""}
        <span class="vtab-name">${esc(vp.name)}</span>
        ${vpList.length > 1 ? `<span class="vtab-del" onclick="event.stopPropagation();deleteVideoProject('${vp.id}')">&times;</span>` : ""}
      </button>`;
      })
      .join("") +
    `<button class="vtab-add" onclick="createVideoProject()">
      <svg viewBox="0 0 24 24" width="12" height="12"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      新建视频
    </button>`;
}

function promptRenameVideo(id) {
  const ws = getWs();
  const vp = ws?.videoProjects.find((v) => v.id === id);
  if (!vp) return;
  const name = prompt("视频项目名称：", vp.name);
  if (name !== null) renameVideoProject(id, name);
}
