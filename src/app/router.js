"use strict";

// =====================================================================
// NAVIGATION
// =====================================================================
const SECTIONS = [
  "overview",
  "materials",
  "brief",
  "prompts",
  "storyboard",
  "videos",
  "compose",
  "tasks",
];

function navigateTo(sec) {
  currentSection = sec;
  SECTIONS.forEach((s) => {
    document.getElementById(`sec-${s}`)?.classList.toggle("hidden", s !== sec);
    document
      .querySelector(`.nav-btn[data-sec="${s}"]`)
      ?.classList.toggle("active", s === sec);
  });
  if (sec === "overview") renderOverview();
  if (sec === "materials") renderMaterials();
  if (sec === "brief") renderBrief();
  if (sec === "prompts") renderPrompts();
  if (sec === "storyboard") renderStoryboard();
  if (sec === "videos") renderVideos();
  if (sec === "compose") renderCompose();
  if (sec === "tasks") renderTasks();
  updateNavBadges();
}

function updateNavBadges() {
  const ws = getWs();
  const vp = getVp();
  if (!ws || !vp) return;
  const setB = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val || "";
  };
  setB("nb-materials", ws.materials.length || "");
  setB("nb-brief", vp.brief ? "✓" : "");
  setB("nb-prompts", vp.shots ? vp.shots.length : "");
  const imgDone = vp.shots
    ? vp.shots.filter((s) => s.imageStatus === "done").length
    : 0;
  setB("nb-storyboard", vp.shots && imgDone ? imgDone : "");
  const vidDone = vp.shots
    ? vp.shots.filter((s) => s.videoStatus === "done").length
    : 0;
  setB("nb-videos", vp.shots && vidDone ? vidDone : "");
  setB("nb-compose", vp.finalVideo?.status === "done" ? "✓" : "");
  const running = state.tasks.filter(
    (t) => t.status === "running" || t.status === "pending",
  ).length;
  const nb = document.getElementById("nb-tasks");
  if (nb) {
    nb.textContent = running || "";
    nb.className = "nav-badge" + (running ? " running" : "");
  }
}
