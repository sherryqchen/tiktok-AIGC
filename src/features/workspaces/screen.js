"use strict";

// =====================================================================
// WORKSPACE SCREEN
// =====================================================================
function renderWorkspaceScreen() {
  document.getElementById("workspace-screen").classList.remove("hidden");
  document.getElementById("app").classList.add("hidden");
  const list = document.getElementById("recent-list");
  if (!state.workspaces.length) {
    list.innerHTML = `<div class="recent-empty"><svg viewBox="0 0 24 24" width="32" height="32"><path d="M3 7v13h18V7H3Zm0-2h18a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm8-3h2v3h-2V2Z" fill="currentColor"/></svg><p>暂无工作区</p><span>在左侧创建第一个工作区</span></div>`;
    return;
  }
  list.innerHTML = state.workspaces
    .map(
      (w) => `
    <div class="recent-item" onclick="switchToWorkspace('${w.id}')">
      <div class="ri-icon">${w.name[0]}</div>
      <div class="ri-info">
        <div class="ri-name">${esc(w.name)}</div>
        <div class="ri-meta">${esc(w.productName)} · ${esc(w.platform)} · ${new Date(w.createdAt).toLocaleDateString("zh-CN")}
          <span style="margin-left:6px;color:var(--primary)">${w.videoProjects?.length || 1} 个视频</span>
        </div>
      </div>
      <button class="ri-del" onclick="event.stopPropagation();deleteWsFromList('${w.id}')" title="删除">
        <svg viewBox="0 0 24 24" width="13" height="13"><path d="M3 6h18l-1.5 15h-15L3 6Zm5-3h8M10 11v6M14 11v6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
      </button>
    </div>`,
    )
    .join("");
}

function deleteWsFromList(id) {
  if (!confirm("确定删除该工作区？此操作不可撤销。")) return;
  deleteWorkspace(id);
  renderWorkspaceScreen();
}

function enterApp() {
  const ws = getWs();
  if (!ws) {
    renderWorkspaceScreen();
    return;
  }
  document.getElementById("workspace-screen").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  document.getElementById("sb-ws-icon").textContent = ws.name[0];
  document.getElementById("sb-ws-name").textContent = ws.name;
  document.getElementById("sb-ws-prod").textContent = ws.productName;
  renderVideoTabs();
  navigateTo("overview");
  updateNavBadges();
}
