const slides = [...document.querySelectorAll(".slide")];
const dotsRoot = document.querySelector("#slide-dots");
const countLabel = document.querySelector("#slide-count");
const progress = document.querySelector("#progress-fill");
const notePanel = document.querySelector("#speaker-note");
const notesToggle = document.querySelector("#notes-toggle");
let current = 0;
let notesOpen = false;

function buildDots() {
  dotsRoot.innerHTML = slides.map((slide, index) =>
    `<button class="slide-dot ${index === 0 ? "active" : ""}" data-go="${index}" aria-label="${index + 1}번 슬라이드: ${slide.dataset.title}"></button>`,
  ).join("");
}

function showSlide(index, direction = 1) {
  const next = Math.max(0, Math.min(slides.length - 1, index));
  if (next === current && slides[next].classList.contains("is-active")) return;
  slides[current].classList.remove("is-active");
  slides[current].setAttribute("aria-hidden", "true");
  current = next;
  slides[current].style.transform = direction < 0 ? "translateX(-38px) scale(.99)" : "";
  slides[current].classList.add("is-active");
  slides[current].removeAttribute("aria-hidden");
  requestAnimationFrame(() => { slides[current].style.transform = ""; });
  [...dotsRoot.children].forEach((dot, index) => dot.classList.toggle("active", index === current));
  countLabel.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  progress.style.width = `${((current + 1) / slides.length) * 100}%`;
  updateNotes();
}

function next() { showSlide(current + 1, 1); }
function previous() { showSlide(current - 1, -1); }

function updateNotes() {
  const template = slides[current].querySelector(".speaker-notes");
  notePanel.textContent = template?.content.textContent.trim() || "";
  notePanel.hidden = !notesOpen;
  notesToggle.setAttribute("aria-pressed", String(notesOpen));
}

function toggleNotes() {
  notesOpen = !notesOpen;
  updateNotes();
}

buildDots();
slides.forEach((slide, index) => {
  if (index !== 0) slide.setAttribute("aria-hidden", "true");
});

document.addEventListener("click", (event) => {
  const control = event.target.closest("[data-action], [data-go]");
  if (!control) return;
  if (control.dataset.action === "next") next();
  if (control.dataset.action === "previous") previous();
  if (control.dataset.go !== undefined) showSlide(Number(control.dataset.go), Number(control.dataset.go) < current ? -1 : 1);
});

notesToggle.addEventListener("click", toggleNotes);
document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === "n") { toggleNotes(); return; }
  if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") { event.preventDefault(); next(); }
  if (event.key === "ArrowLeft" || event.key === "PageUp") { event.preventDefault(); previous(); }
  if (event.key === "Home") showSlide(0, -1);
  if (event.key === "End") showSlide(slides.length - 1, 1);
});

let touchStartX = null;
document.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
document.addEventListener("touchend", (event) => {
  if (touchStartX === null) return;
  const change = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(change) > 70) change < 0 ? next() : previous();
  touchStartX = null;
}, { passive: true });

let wheelLock = false;
document.addEventListener("wheel", (event) => {
  if (wheelLock || Math.abs(event.deltaY) < 24) return;
  wheelLock = true;
  event.deltaY > 0 ? next() : previous();
  window.setTimeout(() => { wheelLock = false; }, 520);
}, { passive: true });
