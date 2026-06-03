"use strict";

// =====================================================================
// WORKSPACE
// =====================================================================
function createWorkspace(name, productName, category, platform) {
  const vp = {
    id: uid(),
    name: "视频 1",
    brief: null,
    shots: null,
    finalVideo: null,
  };
  const ws = {
    id: uid(),
    name,
    productName,
    category,
    platform,
    createdAt: Date.now(),
    materials: [],
    videoProjects: [vp],
    currentVideoId: vp.id,
  };
  state.workspaces.unshift(ws);
  state.currentId = ws.id;
  saveState();
  return ws;
}

function deleteWorkspace(id) {
  state.workspaces = state.workspaces.filter((w) => w.id !== id);
  if (state.currentId === id) state.currentId = state.workspaces[0]?.id || null;
  saveState();
}

function switchToWorkspace(id) {
  state.currentId = id;
  saveState();
  enterApp();
}
