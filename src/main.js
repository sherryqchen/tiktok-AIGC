"use strict";

// =====================================================================
// INIT & EVENT BINDING
// =====================================================================
function esc(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function init() {
  loadState();
  if (
    state.currentId &&
    state.workspaces.find((w) => w.id === state.currentId)
  ) {
    enterApp();
  } else {
    renderWorkspaceScreen();
  }

  // Create workspace form
  document.getElementById("create-ws-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("f-wsname").value.trim();
    const product = document.getElementById("f-product").value.trim();
    const category = document.getElementById("f-category").value;
    const platform = document.getElementById("f-platform").value;
    if (!name || !product) return;
    createWorkspace(name, product, category, platform);
    document.getElementById("create-ws-form").reset();
    enterApp();
  });

  // Switch workspace
  document.getElementById("sb-ws-switch").addEventListener("click", () => {
    renderWorkspaceScreen();
    document.getElementById("workspace-screen").classList.remove("hidden");
    document.getElementById("app").classList.add("hidden");
  });

  // Nav buttons
  document.querySelectorAll(".nav-btn[data-sec]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.sec));
  });

  // File upload
  const fileInput = document.getElementById("file-input");
  document
    .getElementById("btn-upload-trigger")
    .addEventListener("click", () => fileInput.click());
  document
    .getElementById("uz-browse")
    .addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", async (e) => {
    const ws = getWs();
    for (const f of e.target.files) {
      const m = await addMaterial(f);
      ws.materials.push(m);
    }
    saveState();
    renderMaterials();
    updateNavBadges();
    fileInput.value = "";
  });
  const uz = document.getElementById("upload-zone");
  uz.addEventListener("dragover", (e) => {
    e.preventDefault();
    uz.classList.add("drag-over");
  });
  uz.addEventListener("dragleave", () => uz.classList.remove("drag-over"));
  uz.addEventListener("drop", async (e) => {
    e.preventDefault();
    uz.classList.remove("drag-over");
    const ws = getWs();
    for (const f of e.dataTransfer.files) {
      const m = await addMaterial(f);
      ws.materials.push(m);
    }
    saveState();
    renderMaterials();
    updateNavBadges();
  });

  // Material filters
  document.getElementById("mat-grid").addEventListener("click", () => {});
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("mat-grid").dataset.filter = btn.dataset.filter;
      renderMaterials();
    });
  });

  // Brief buttons
  document
    .getElementById("btn-gen-brief")
    .addEventListener("click", generateBrief);
  document
    .getElementById("btn-edit-brief")
    .addEventListener("click", toggleBriefEdit);
  document
    .getElementById("btn-brief-save")
    .addEventListener("click", saveBriefEdits);
  document
    .getElementById("btn-brief-cancel")
    .addEventListener("click", cancelBriefEdit);
  document.getElementById("btn-regen-brief").addEventListener("click", () => {
    const vp = getVp();
    if (!vp) return;
    vp.brief = null;
    saveState();
    renderBrief();
    generateBrief();
  });

  // Prompts buttons
  document
    .getElementById("btn-gen-prompts")
    .addEventListener("click", generatePrompts);
  document.getElementById("btn-prompts-cfg").addEventListener("click", () => {
    document.getElementById("prompts-cfg").classList.toggle("hidden");
  });

  // Storyboard buttons
  document
    .getElementById("btn-gen-all-imgs")
    .addEventListener("click", generateAllImages);
  document
    .getElementById("btn-regen-all-imgs")
    .addEventListener("click", () => {
      const vp = getVp();
      if (!vp?.shots) return;
      vp.shots.forEach((s) => {
        s.imageStatus = "idle";
        s.imageDataUrl = null;
      });
      saveState();
      renderStoryboard();
      generateAllImages();
    });

  // Videos button
  document
    .getElementById("btn-gen-all-vids")
    .addEventListener("click", generateAllVideos);

  // Compose button
  document
    .getElementById("btn-compose")
    .addEventListener("click", composeVideo);

  // Final video preview/export
  document
    .getElementById("btn-fv-preview")
    .addEventListener("click", openPreviewFinal);
  document
    .getElementById("btn-fv-export")
    .addEventListener("click", openExportModal);
  document
    .getElementById("btn-preview")
    .addEventListener("click", openPreviewFinal);
  document
    .getElementById("btn-export")
    .addEventListener("click", openExportModal);

  // Tasks
  document.getElementById("btn-clear-tasks").addEventListener("click", () => {
    state.tasks = state.tasks.filter((t) => t.status !== "done");
    renderTasks();
    updateNavBadges();
  });

  // Modal close buttons
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.getElementById("modal-backdrop").addEventListener("click", () => {
    ["edit-prompt", "preview", "export"].forEach((id) => {
      document.getElementById(`modal-${id}`)?.classList.add("hidden");
    });
    document.getElementById("modal-backdrop").classList.add("hidden");
  });

  // Export format selection
  document.querySelectorAll(".export-fmt").forEach((el) => {
    el.addEventListener("click", () => {
      document
        .querySelectorAll(".export-fmt")
        .forEach((e) => e.classList.remove("active"));
      el.classList.add("active");
    });
  });
  document
    .getElementById("btn-export-confirm")
    .addEventListener("click", doExport);
}

// Expose globals for inline onclick
window.navigateTo = navigateTo;
window.deleteMaterial = deleteMaterial;
window.openEditPrompt = openEditPrompt;
window.regenShotImage = regenShotImage;
window.genOneShotImage = genOneShotImage;
window.genOneVideo = genOneVideo;
window.regenVideo = regenVideo;
window.previewVideo = previewVideo;
window.deleteWsFromList = deleteWsFromList;
window.switchToWorkspace = switchToWorkspace;
window.switchVideoProject = switchVideoProject;
window.deleteVideoProject = deleteVideoProject;
window.createVideoProject = createVideoProject;
window.promptRenameVideo = promptRenameVideo;
window.renameVideoProject = renameVideoProject;
window.addBeListItem = addBeListItem;
window.addSuggestedHook = addSuggestedHook;

document.addEventListener("DOMContentLoaded", init);
