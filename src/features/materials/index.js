"use strict";

// =====================================================================
// MATERIALS
// =====================================================================
function renderMaterials() {
  const ws = getWs();
  if (!ws) return;
  const tb = document.getElementById("mat-toolbar");
  const grid = document.getElementById("mat-grid");
  const filter = grid.dataset.filter || "all";
  const items =
    filter === "all"
      ? ws.materials
      : ws.materials.filter((m) => m.type === filter);
  document.getElementById("mat-count").textContent =
    `${ws.materials.length} 个素材`;
  updateStorageInfo();
  if (ws.materials.length > 0) tb.classList.remove("hidden");
  grid.innerHTML = items.map((m) => materialCard(m)).join("");
}

function updateStorageInfo() {
  const el = document.getElementById("mat-storage");
  if (!el) return;
  try {
    const used = new Blob([localStorage.getItem(STORAGE_KEY) || ""]).size;
    const usedKB = (used / 1024).toFixed(0);
    const limit = 5120;
    const pct = Math.round((used / 1024 / limit) * 100);
    el.textContent = `存储：${usedKB} KB / ${limit} KB (${pct}%)`;
    el.style.color =
      pct > 80 ? "var(--error)" : pct > 60 ? "var(--warning)" : "";
  } catch (e) {
    el.textContent = "";
  }
}

function materialCard(m) {
  const icons = { image: "🖼", video: "🎬", document: "📄" };
  const thumb =
    m.type === "image" && m.dataUrl
      ? `<img src="${m.dataUrl}" alt="${esc(m.name)}">`
      : `<div style="font-size:28px;opacity:.5">${icons[m.type] || "📎"}</div>`;
  const storageNote =
    m.type !== "image"
      ? `<div class="mat-note">${m.type === "video" ? "仅存文件信息" : "仅存文件信息"}</div>`
      : "";
  return `<div class="mat-card" data-id="${m.id}">
    <div class="mat-thumb">${thumb}<span class="mat-type-badge">${m.type}</span>
      <button class="mat-del-btn" onclick="deleteMaterial('${m.id}')">×</button>
    </div>
    <div class="mat-info"><div class="mat-name">${esc(m.name)}</div><div class="mat-size">${m.sizeLabel}${storageNote}</div></div>
  </div>`;
}

function deleteMaterial(id) {
  const ws = getWs();
  ws.materials = ws.materials.filter((m) => m.id !== id);
  saveState();
  renderMaterials();
  updateNavBadges();
}

function addMaterial(file) {
  return new Promise((resolve) => {
    const m = {
      id: uid(),
      name: file.name,
      type: getFileType(file),
      size: file.size,
      sizeLabel: formatBytes(file.size),
      dataUrl: null,
      uploadedAt: Date.now(),
    };
    if (m.type === "image") {
      // Compress image before storing to keep localStorage usage low
      const reader = new FileReader();
      reader.onload = (e) => {
        compressImage(e.target.result, 800, 0.75).then((compressed) => {
          m.dataUrl = compressed;
          resolve(m);
        });
      };
      reader.readAsDataURL(file);
    } else {
      // Videos and documents: store metadata only, not binary content
      resolve(m);
    }
  });
}

function compressImage(dataUrl, maxDim, quality) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let w = img.width,
        h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function getFileType(file) {
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  return "document";
}

function formatBytes(b) {
  if (b < 1024) return b + " B";
  if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
  return (b / 1048576).toFixed(1) + " MB";
}

// =====================================================================
