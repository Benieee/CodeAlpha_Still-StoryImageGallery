const gallery = document.querySelector("#gallery");
const cards = [...gallery.querySelectorAll(".photo-card")];
const filterButtons = [...document.querySelectorAll(".filter-button")];
const photoCount = document.querySelector(".photo-count");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxCount = document.querySelector("#lightbox-count");
const closeButton = document.querySelector(".lightbox-close");
let visiblePhotos = [];
let activeIndex = 0;
let previousFocus = null;

function updateVisiblePhotos() {
  visiblePhotos = cards.filter((card) => !card.hidden);
  photoCount.textContent = `${String(visiblePhotos.length).padStart(2, "0")} frames`;
}

function filterGallery(category) {
  cards.forEach((card) => {
    card.hidden = category !== "all" && card.dataset.category !== category;
  });
  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  });
  updateVisiblePhotos();
}

function showPhoto(index) {
  activeIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  const card = visiblePhotos[activeIndex];
  const image = card.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = card.querySelector("h2").textContent;
  lightboxCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(visiblePhotos.length).padStart(2, "0")}`;
}

function openLightbox(card) {
  updateVisiblePhotos();
  activeIndex = visiblePhotos.indexOf(card);
  previousFocus = document.activeElement;
  showPhoto(activeIndex);
  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  requestAnimationFrame(() => lightbox.classList.add("is-open"));
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  document.body.classList.remove("lightbox-open");
  window.setTimeout(() => {
    lightbox.hidden = true;
    if (previousFocus) previousFocus.focus();
  }, 250);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterGallery(button.dataset.filter));
});

cards.forEach((card) => {
  card.querySelector(".photo-button").addEventListener("click", () => openLightbox(card));
});

lightbox.querySelectorAll("[data-direction]").forEach((button) => {
  button.addEventListener("click", () => showPhoto(activeIndex + Number(button.dataset.direction)));
});

closeButton.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
  if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
});

updateVisiblePhotos();
