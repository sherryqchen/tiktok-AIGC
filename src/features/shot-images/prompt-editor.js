"use strict";

// EDIT PROMPT MODAL
// =====================================================================
let editingPromptId = null;

function openEditPrompt(shotId) {
  const vp = getVp();
  const shot = vp.shots.find((s) => s.id === shotId);
  if (!shot) return;
  editingPromptId = shotId;
  document.getElementById("ep-shot-title").textContent =
    `第 ${shot.order} 镜 · ${shot.title}`;
  document.getElementById("ep-prompt").value = shot.imagePrompt;
  document.getElementById("ep-style").value = "";
  openModal("edit-prompt");
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btn-ep-confirm").addEventListener("click", () => {
    if (!editingPromptId) return;
    const vp = getVp();
    const shot = vp.shots.find((s) => s.id === editingPromptId);
    if (!shot) return;
    shot.imagePrompt =
      document.getElementById("ep-prompt").value.trim() || shot.imagePrompt;
    const style = document.getElementById("ep-style").value.trim();
    if (style) shot.imagePrompt += `, ${style}`;
    saveState();
    closeModal("edit-prompt");
    regenShotImage(editingPromptId);
    editingPromptId = null;
  });
});
