"use strict";

// =====================================================================
// MODALS
// =====================================================================
function openModal(id) {
  document.getElementById("modal-backdrop").classList.remove("hidden");
  document.getElementById(`modal-${id}`).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById("modal-backdrop").classList.add("hidden");
  document.getElementById(`modal-${id}`).classList.add("hidden");
}
