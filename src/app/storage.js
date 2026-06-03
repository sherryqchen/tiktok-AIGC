"use strict";

// =====================================================================
// STORAGE
// =====================================================================
function saveState() {
  const clean = { workspaces: state.workspaces, currentId: state.currentId };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.workspaces = parsed.workspaces || [];
      state.currentId = parsed.currentId || null;
      // Migrate old single-video format to multi-video format
      state.workspaces.forEach((ws) => {
        if (!ws.videoProjects) {
          const vp = {
            id: uid(),
            name: "视频 1",
            brief: ws.brief || null,
            shots: ws.shots || null,
            finalVideo: ws.finalVideo || null,
          };
          ws.videoProjects = [vp];
          ws.currentVideoId = vp.id;
          delete ws.brief;
          delete ws.shots;
          delete ws.finalVideo;
        }
        if (!ws.currentVideoId && ws.videoProjects.length > 0) {
          ws.currentVideoId = ws.videoProjects[0].id;
        }
      });
    }
  } catch (e) {
    /* ignore */
  }
}
