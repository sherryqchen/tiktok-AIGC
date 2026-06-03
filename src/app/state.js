"use strict";

// =====================================================================
// STATE
// =====================================================================
const STORAGE_KEY = "aigc-video-studio-v1";
let state = { workspaces: [], currentId: null, tasks: [], taskCounter: 0 };
let currentSection = "overview";
let briefEditMode = false;

function getWs() {
  return state.workspaces.find((w) => w.id === state.currentId) || null;
}

function getVp() {
  const ws = getWs();
  if (!ws) return null;
  return (
    ws.videoProjects.find((v) => v.id === ws.currentVideoId) ||
    ws.videoProjects[0] ||
    null
  );
}
