const btnStart = document.getElementById("btnStart");
const modalOverlay = document.getElementById("modalOverlay");
const btnClose = document.getElementById("btnClose");
const modalAudio = document.getElementById("modalAudio");

function openModal() {
  modalOverlay.classList.add("is-open");
  modalOverlay.setAttribute("aria-hidden", "false");


  if (modalAudio) {
    modalAudio.currentTime = 0;
    const playPromise = modalAudio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }
}

function closeModal() {
  modalOverlay.classList.remove("is-open");
  modalOverlay.setAttribute("aria-hidden", "true");

  if (modalAudio) {
    modalAudio.pause();
    modalAudio.currentTime = 0;
  }
}

btnStart?.addEventListener("click", () => {
  openModal();
});

btnClose?.addEventListener("click", () => {
  closeModal();
});

modalOverlay?.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay?.classList.contains("is-open")) {
    closeModal();
  }
});

