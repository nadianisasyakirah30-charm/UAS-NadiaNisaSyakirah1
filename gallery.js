function openModal(src, title, desc) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");

  if (!modal || !modalImg || !modalTitle || !modalDesc) return;

  modalImg.src = src;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;

  modal.classList.add("active");
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (modal) modal.classList.remove("active");
}

// Tutup modal dengan tombol ESC
window.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeModal();
});
