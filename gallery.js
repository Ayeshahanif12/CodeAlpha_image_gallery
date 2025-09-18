const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  toggleBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});

// Modal functionality
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const caption = document.getElementById("caption");
const counter = document.getElementById("counter");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

const images = document.querySelectorAll(".gallery-item img");
let currentIndex = 0;

function openModal(index) {
  currentIndex = index;
  modal.style.display = "block";
  modalImg.src = images[currentIndex].src;
  caption.textContent = images[currentIndex].alt;
  counter.textContent = `${currentIndex + 1} / ${images.length}`;
}

images.forEach((img, i) => {
  img.addEventListener("click", () => openModal(i));
});

closeBtn.addEventListener("click", () => modal.style.display = "none");

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  openModal(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  openModal(currentIndex);
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// Keyboard navigation
window.addEventListener("keydown", (e) => {
  if (modal.style.display === "block") {
    if (e.key === "ArrowRight") {
      nextBtn.click();
    } else if (e.key === "ArrowLeft") {
      prevBtn.click();
    } else if (e.key === "Escape") {
      modal.style.display = "none";
    }
  }
});
