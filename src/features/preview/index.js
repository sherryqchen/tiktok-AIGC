"use strict";

function openPreviewFinal() {
  const vp = getVp();
  if (!vp?.finalVideo || vp.finalVideo.status !== "done") return;
  const body = document.getElementById("preview-body");
  const canvas = document.createElement("canvas");
  const id = `pf-${Date.now()}`;
  canvas.id = id;
  canvas.width = 270;
  canvas.height = 480;
  canvas.className = "preview-canvas";
  body.innerHTML = "";
  body.appendChild(canvas);
  if (vp.shots?.length) {
    const lastDone = vp.shots.filter((s) => s.imageStatus === "done").pop();
    if (lastDone)
      setTimeout(
        () => drawSbCanvas(id, lastDone, vp.shots.indexOf(lastDone)),
        50,
      );
  }
  document.getElementById("preview-title").textContent = "最终成片预览";
  openModal("preview");
}
