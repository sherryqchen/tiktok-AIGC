"use strict";

// =====================================================================
// TASKS
// =====================================================================
function addTask(type, desc) {
  const id = `t-${++state.taskCounter}`;
  state.tasks.unshift({
    id,
    type,
    desc,
    status: "running",
    progress: 0,
    createdAt: Date.now(),
  });
  renderTasks();
  updateNavBadges();
  return id;
}

function updateTaskProgress(id, pct) {
  const t = state.tasks.find((t) => t.id === id);
  if (t) {
    t.progress = pct;
    renderTaskItem(t);
  }
}

function completeTask(id) {
  const t = state.tasks.find((t) => t.id === id);
  if (t) {
    t.status = "done";
    t.progress = 100;
    t.completedAt = Date.now();
    renderTaskItem(t);
    updateNavBadges();
  }
}

function renderTaskItem(task) {
  const el = document.getElementById(`task-${task.id}`);
  if (el) el.outerHTML = taskItemHTML(task);
}

function renderTasks() {
  const tasks = state.tasks;
  document
    .getElementById("tasks-empty")
    .classList.toggle("hidden", tasks.length > 0);
  const list = document.getElementById("tasks-list");
  list.style.display = tasks.length ? "flex" : "none";
  list.innerHTML = tasks.map(taskItemHTML).join("");
}

function taskItemHTML(t) {
  const typeIcons = {
    brief: "📄",
    prompts: "💡",
    image: "🖼",
    video: "🎬",
    compose: "🎞",
  };
  const statusLabel = {
    pending: "等待中",
    running: "进行中",
    done: "已完成",
    error: "失败",
  };
  const elapsed = t.completedAt
    ? ((t.completedAt - t.createdAt) / 1000).toFixed(1) + "s"
    : timeSince(t.createdAt);
  return `<div class="task-item" id="task-${t.id}">
    <div class="task-icon ${t.status}">${typeIcons[t.type] || "⚙️"}</div>
    <div class="task-info"><div class="task-name">${esc(t.desc)}</div><div class="task-desc">类型: ${t.type}</div></div>
    <div class="task-prog-wrap">
      <div class="task-prog-bar-wrap"><div class="task-prog-bar" style="width:${t.progress}%"></div></div>
      <div class="task-prog-txt">${t.progress}%</div>
    </div>
    <div class="task-status-txt ${t.status}">${statusLabel[t.status] || t.status}</div>
    <div class="task-time">${elapsed}</div>
  </div>`;
}

function timeSince(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return s + "s 前";
  return Math.floor(s / 60) + "m 前";
}
