const galleries = {
  impact: [
    { file: "gathering-01.jpg", description: "The team together at a community meal-prep outing" },
    { file: "gathering-05.jpg", description: "Volunteers preparing food together" },
    { file: "gathering-06.jpg", description: "Fresh ingredients ready for meal prep" },
    { file: "gathering-07.jpg", description: "Team members preparing food at IMPACT" },
    { file: "gathering-08.jpg", description: "A shared meal-prep moment" },
    { file: "gathering-12.jpg", description: "A volunteer preparing food" },
    { file: "gathering-13.jpg", description: "The team working together at IMPACT" }
  ],
  "north-high": [
    { file: "gathering-02.jpg", description: "The team in conversation at North High Brewing" },
    { file: "gathering-03.jpg", description: "Team members together at North High Brewing" },
    { file: "gathering-04.jpg", description: "The team gathered for a workshop" },
    { file: "gathering-09.jpg", description: "Workshop ideas displayed at North High Brewing" },
    { file: "gathering-10.jpg", description: "A workshop in progress" },
    { file: "gathering-11.jpg", description: "The team together after a workshop" }
  ],
  pets: [
    {
      file: "pet-01.jpg",
      description: "Striped tabby cat lying across a desk mousepad inspecting monitors",
      title: "Chief Mousepad Supervisor",
      review: "Prefers to inspect sprint burndown charts while lying directly across the mousepad.",
      accent: "🎅"
    },
    {
      file: "pet-02.jpg",
      description: "Sleek greyhound wearing bright pink bunny pajamas",
      title: "Senior Armpit Nudger",
      review: "Frequently interrupts camera calls by shoving a cold nose into armpits until taken for a walk.",
      accent: "🎀"
    },
    {
      file: "pet-03.jpg",
      description: "Fluffy gray cat armed with bright green Hulk fists",
      title: "The 100-Call Disrupter",
      review: "Vocal participation score: 100/100. Always unmuting at the exact wrong moment.",
      accent: "🥊"
    },
    {
      file: "pet-04.jpg",
      description: "Fluffy cat perched atop a high shelf",
      title: "The High Su-purr-visor",
      review: "Does not do actual work; prefers to look down judgmentally from high pedestals.",
      accent: "🔔"
    },
    {
      file: "pet-05.png",
      description: "Sleek black kitten sitting directly on open laptop keys",
      title: "Hardware Takeover Specialist",
      review: "Ensures no emails are sent without random string approval (asdf;;;jkl;).",
      accent: "🧣"
    },
    {
      file: "pet-06.jpg",
      description: "Tan pup out cold on a sofa cushion with tongue sticking out",
      title: "Tongue-Out Lounger",
      review: "Out cold on the sofa cushion with tongue fully extended throughout all team standups.",
      accent: "🧣"
    },
    {
      file: "pet-07.jpg",
      description: "Fold-eared gray cat curled into a tight ball on a sofa cushion",
      title: "Couch Slump Champion",
      review: "Refuses to participate in camera-on meetings; strictly observes couch ergonomics.",
      accent: "🧶"
    },
    {
      file: "pet-08.jpg",
      description: "Two red golden retrievers on high alert in front of an illuminated tree",
      title: "Holiday Tree Inspecting Duo",
      review: "Security team maintaining active patrol against wrapping paper threats.",
      accent: "🎄"
    },
    {
      file: "pet-09.jpg",
      description: "Blue-eyed Siamese cat making intense eye contact from a wooden staircase",
      title: "Staircase Stare Master",
      review: "Monitors hallway transit and judges project timelines from the steps.",
      accent: "🎀"
    },
    {
      file: "pet-10.jpg",
      description: "Fluffy orange cat peeking from underneath an elevated laptop riser",
      title: "Executive Desk Peeker",
      review: "Provides low-profile supervision from the under-desk wire compartment.",
      accent: "❄️"
    },
    {
      file: "pet-11.jpg",
      description: "Attentive German Shepherd standing watch in an open courtyard",
      title: "The Multi-Continental Guard",
      review: "Stationed in Bhusawal, India. Too far away to disrupt calls, but keeping spirit watch.",
      accent: "⭐"
    },
    {
      file: "pet-12.png",
      description: "Small white fluffy pup sitting quietly beside a keyboard",
      title: "The Show-Stopper",
      review: "Rarely interrupts, but when on screen, causes total derailment of meeting agendas.",
      accent: "🦌"
    },
    {
      file: "pet-13.png",
      description: "Pure white cat curled asleep hugging a soft pink plush toy",
      title: "Plushie Snuggler",
      review: "Assigned to emotional support duties; clocked 0 deliverables, 100% comfort.",
      accent: "🧦"
    },
    {
      file: "pet-14.png",
      description: "Two bonded cats curled up together snoozing on an armchair",
      title: "Double-Deck Nap Partners",
      review: "Conducting parallel asynchronous nap workflows during active sprint hours.",
      accent: "🎁"
    },
    {
      file: "pet-15.jpg",
      description: "Golden-brown dog resting its chin directly on a desk chair armrest",
      title: "Headrest Observer",
      review: "Provides continuous, heavy chin-support during all design critique sessions.",
      accent: "❄️"
    },
    {
      file: "pet-16.jpg",
      description: "Long-haired tuxedo cat sitting behind a dual-monitor setup",
      title: "The Wire Inspector",
      review: "Quality control specialist verifying that power cables remain completely untouched.",
      accent: "🔔"
    },
    {
      file: "pet-17.jpg",
      description: "Black-and-white pup sitting upright on a kitchen rug listening quietly",
      title: "Silent Standup Lurker",
      review: "Maintains perfect attendance on all daily standups with zero audio feedback.",
      accent: "🧣"
    },
    {
      file: "pet-18.jpg",
      description: "Calico cat stretched out basking in afternoon window sunlight",
      title: "Executive Sunbeam Chaser",
      review: "Tracks natural light shifts across the home office with relentless dedication.",
      accent: "🌟"
    }
  ],
  qotd: [
    { file: "qotd-01.png", description: "A screenshot from a funny team chat moment" },
    { file: "qotd-02.png", description: "A screenshot from a team conversation about an outage" },
    { file: "qotd-03.png", description: "Another screenshot from the team's chat" }
  ],
  map: [
    { file: "travel-map.png", description: "The team's global travel map, with work and vacation routes" }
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

  items.forEach((item, index) => {
    const { file, description } = item;
    const button = document.createElement("button");
    const image = document.createElement("img");
    button.className = galleryName === "pets" ? "photo-tile pet-card" : "photo-tile";
    button.type = "button";
    button.dataset.gallery = galleryName;
    button.dataset.index = String(index);
    image.src = `assets/${file}`;
    image.alt = description;
    image.loading = "lazy";
    image.decoding = "async";
    if (galleryName === "pets") {
      const accent = document.createElement("span");
      const details = document.createElement("span");
      const title = document.createElement("span");
      const review = document.createElement("span");
      accent.className = "pet-accent";
      accent.setAttribute("aria-hidden", "true");
      accent.textContent = item.accent;
      details.className = "pet-details";
      title.className = "pet-title";
      title.textContent = item.title;
      review.className = "pet-review";
      review.textContent = item.review;
      details.append(title, review);
      button.setAttribute("aria-label", `View image: ${item.title}. ${item.review}`);
      button.append(image, accent, details);
    } else {
      button.setAttribute("aria-label", `View image: ${description}`);
      button.append(image);
    }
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

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-gallery-grid]");
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  if (!track || !previous || !next) return;

  const move = (direction) => {
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };
  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
});

function showImage(index) {
  activeIndex = (index + activeGallery.length) % activeGallery.length;
  const { file, description } = activeGallery[activeIndex];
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
