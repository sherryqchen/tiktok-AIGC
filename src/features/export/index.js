"use strict";

function openExportModal() {
  const ws = getWs();
  if (ws?.productName)
    document.getElementById("export-name").value = ws.productName + "-带货视频";
  openModal("export");
}

// =====================================================================
// EXPORT
// =====================================================================
function doExport() {
  const fmt =
    document.querySelector(".export-fmt.active")?.dataset.fmt || "mp4-1080p";
  const name = document.getElementById("export-name").value || "带货视频";
  closeModal("export");
  const taskId = addTask(
    "compose",
    `导出视频 · ${name}.${fmt.startsWith("gif") ? "gif" : "mp4"}`,
  );
  let p = 0;
  const iv = setInterval(() => {
    p += Math.floor(Math.random() * 20) + 10;
    if (p >= 100) {
      clearInterval(iv);
      completeTask(taskId);
    } else updateTaskProgress(taskId, p);
  }, 400);
}
