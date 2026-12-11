const galleries = {
  impact: [
    ["gathering-01.jpg", "The team together at a community meal-prep outing"],
    ["gathering-05.jpg", "Volunteers preparing food together"],
    ["gathering-06.jpg", "Fresh ingredients ready for meal prep"],
    ["gathering-07.jpg", "Team members preparing food at IMPACT"],
    ["gathering-08.jpg", "A shared meal-prep moment"],
    ["gathering-12.jpg", "A volunteer preparing food"],
    ["gathering-13.jpg", "The team working together at IMPACT"]
  ],
  "north-high": [
    ["gathering-02.jpg", "The team in conversation at North High Brewing"],
    ["gathering-03.jpg", "Team members together at North High Brewing"],
    ["gathering-04.jpg", "The team gathered for a workshop"],
    ["gathering-09.jpg", "Workshop ideas displayed at North High Brewing"],
    ["gathering-10.jpg", "A workshop in progress"],
    ["gathering-11.jpg", "The team together after a workshop"]
  ],
  pets: [
    ["pet-01.jpg", "A pet coworker at home"],
    ["pet-02.jpg", "A pet coworker at home"],
    ["pet-03.jpg", "A pet coworker at home"],
    ["pet-04.jpg", "A pet coworker at home"],
    ["pet-05.png", "A pet coworker at home"],
    ["pet-06.jpg", "A pet coworker at home"],
    ["pet-07.jpg", "A pet coworker at home"],
    ["pet-08.jpg", "A pet coworker at home"],
    ["pet-09.jpg", "A pet coworker at home"],
    ["pet-10.jpg", "A pet coworker at home"],
    ["pet-11.jpg", "A pet coworker at home"],
    ["pet-12.png", "A pet coworker at home"],
    ["pet-13.png", "A pet coworker at home"],
    ["pet-14.png", "A pet coworker at home"],
    ["pet-15.jpg", "A pet coworker at home"],
    ["pet-16.jpg", "A pet coworker at home"],
    ["pet-17.jpg", "A pet coworker at home"],
    ["pet-18.jpg", "A pet coworker at home"],
    ["pet-19.jpg", "A pet coworker at home"]
  ],
  qotd: [
    ["qotd-01.png", "A screenshot from a funny team chat moment"],
    ["qotd-02.png", "A screenshot from a team conversation about an outage"],
    ["qotd-03.png", "Another screenshot from the team's chat"]
  ],
  map: [
    ["travel-map.png", "The team's global travel map, with work and vacation routes"]
  ]
};

const imageButtons = new Map();
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");
const closeButton = lightbox.querySelector(".lightbox-close");
const previousButton = lightbox.querySelector(".lightbox-prev");
const nextButton = lightbox.querySelector(".lightbox-next");
let activeGallery = [];
let activeIndex = 0;
let returnFocus = null;

function addGallery(gridName, galleryName) {
  const grid = document.querySelector(`[data-gallery-grid="${gridName}"]`);
  const items = galleries[galleryName];
  if (!grid || !items) return;

  items.forEach(([file, description], index) => {
    const button = document.createElement("button");
    const image = document.createElement("img");
    button.className = "photo-tile";
    button.type = "button";
    button.dataset.gallery = galleryName;
    button.dataset.index = String(index);
    button.setAttribute("aria-label", `View image: ${description}`);
    image.src = `assets/${file}`;
    image.alt = description;
    image.loading = "lazy";
    image.decoding = "async";
    button.append(image);
    grid.append(button);
    imageButtons.set(button, { gallery: items, index });
  });
}

addGallery("impact", "impact");
addGallery("north-high", "north-high");
addGallery("pets", "pets");
addGallery("qotd", "qotd");

document.querySelectorAll(".map-button").forEach((button) => {
  imageButtons.set(button, { gallery: galleries.map, index: 0 });
});

function showImage(index) {
  activeIndex = (index + activeGallery.length) % activeGallery.length;
  const [file, description] = activeGallery[activeIndex];
  lightboxImage.src = `assets/${file}`;
  lightboxImage.alt = description;
  lightboxCaption.textContent = description;
  const isGallery = activeGallery.length > 1;
  previousButton.hidden = !isGallery;
  nextButton.hidden = !isGallery;
}

function openLightbox(button) {
  const selected = imageButtons.get(button);
  if (!selected) return;
  returnFocus = button;
  activeGallery = selected.gallery;
  showImage(selected.index);
  lightbox.showModal();
  closeButton.focus();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".photo-button, .photo-tile");
  if (button) openLightbox(button);
});

closeButton.addEventListener("click", () => lightbox.close());
previousButton.addEventListener("click", () => showImage(activeIndex - 1));
nextButton.addEventListener("click", () => showImage(activeIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
  if (returnFocus?.isConnected) returnFocus.focus();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" && activeGallery.length > 1) {
    event.preventDefault();
    showImage(activeIndex - 1);
  } else if (event.key === "ArrowRight" && activeGallery.length > 1) {
    event.preventDefault();
    showImage(activeIndex + 1);
  }
});

const progress = document.querySelector(".scroll-progress span");
const updateProgress = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const amount = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progress.style.width = `${amount}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

const navigationLinks = [...document.querySelectorAll(".main-nav a")];
const sections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const sectionObserver = new IntersectionObserver((entries) => {
  const current = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!current) return;
  navigationLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current.target.id}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}, { rootMargin: "-25% 0px -65% 0px", threshold: [0, .15, .4, .75] });
sections.forEach((section) => sectionObserver.observe(section));
