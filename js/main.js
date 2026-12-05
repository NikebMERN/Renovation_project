const reviews = [
  {
    quote: "Samuel showed up when he said he would and left the kitchen looking better than the drawings.",
    name: "Maria L.",
    rating: 5,
  },
  {
    quote: "Our bathroom remodel stayed tidy, and every tile line came out straight. We would hire him again.",
    name: "James P.",
    rating: 5,
  },
  {
    quote: "The floors went from dull to warm in a few days. Clear pricing and no surprises.",
    name: "Aisha K.",
    rating: 5,
  },
  {
    quote: "Reliable from the first call through the last coat of paint. The house feels finished.",
    name: "Robert D.",
    rating: 5,
  },
];

const phonePattern = /^(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}$/;

const menuButton = document.querySelector(".menu-toggle");
const drawer = document.querySelector("#mobile-menu");
const backdrop = document.querySelector(".drawer-backdrop");
const menuIcon = menuButton.querySelector("use");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuIcon.setAttribute("href", open ? "#i-close" : "#i-menu");
  document.body.style.overflow = open ? "hidden" : "";
  if (open) {
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add("is-open"));
    return;
  }
  drawer.classList.remove("is-open");
  backdrop.hidden = true;
  window.setTimeout(() => {
    if (!drawer.classList.contains("is-open")) drawer.hidden = true;
  }, 280);
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
backdrop.addEventListener("click", () => setMenu(false));
drawer.querySelector(".drawer-close").addEventListener("click", () => setMenu(false));
drawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
  }
});

const sections = ["top", "services", "projects", "about", "contact"];

function updateActiveNav() {
  let current = "top";
  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= 160) current = id;
  });
  document.querySelectorAll(".desktop-nav a, .drawer-nav a").forEach((link) => {
    const active = link.getAttribute("href") === `#${current}`;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 640);
}, { passive: true });
backToTop.addEventListener("click", () => {
  document.getElementById("top").scrollIntoView();
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      const show = filter === "All" || card.dataset.category === filter;
      card.hidden = !show;
    });
  });
});

const lightbox = document.querySelector("#lightbox");
const dialog = lightbox.querySelector(".dialog");
const compare = document.querySelector("#compare");
const beforeImage = compare.querySelector(".compare-before");
const afterImage = compare.querySelector(".compare-after");
const compareBar = compare.querySelector(".compare-bar");
let comparePosition = 50;
let lastFocus = null;

function setCompare(position) {
  comparePosition = Math.min(100, Math.max(0, position));
  beforeImage.style.clipPath = `inset(0 ${100 - comparePosition}% 0 0)`;
  compareBar.style.left = `${comparePosition}%`;
  compare.setAttribute("aria-valuenow", String(Math.round(comparePosition)));
  compare.setAttribute("aria-valuetext", `${Math.round(comparePosition)} percent after`);
}

function positionFromEvent(event) {
  const rect = compare.getBoundingClientRect();
  if (!rect.width) return;
  setCompare(((event.clientX - rect.left) / rect.width) * 100);
}

function openProject(card) {
  lastFocus = document.activeElement;
  document.querySelector("#dialog-category").textContent = card.dataset.category;
  document.querySelector("#dialog-title").textContent = card.dataset.title;
  document.querySelector("#dialog-description").textContent = card.dataset.description;
  beforeImage.src = card.dataset.before;
  beforeImage.alt = `${card.dataset.title} before renovation`;
  afterImage.src = card.dataset.after;
  afterImage.alt = `${card.dataset.title} after renovation`;
  compare.style.aspectRatio = card.dataset.ratio;
  compare.style.width = `min(100%, calc(55vh * ${card.dataset.ratio.replace(" / ", " / ")}))`;
  const [width, height] = card.dataset.ratio.split("/").map((value) => Number(value));
  compare.style.width = `min(100%, calc(55vh * ${width} / ${height}))`;
  setCompare(50);
  lightbox.hidden = false;
  lightbox.classList.add("is-open");
  document.body.style.overflow = "hidden";
  document.querySelector("#dialog-close").focus();
}

function closeProject() {
  lightbox.classList.remove("is-open");
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => openProject(card));
});

document.querySelector("#dialog-close").addEventListener("click", closeProject);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeProject();
});

let dragging = false;
compare.addEventListener("pointerdown", (event) => {
  dragging = true;
  compare.setPointerCapture(event.pointerId);
  positionFromEvent(event);
});
compare.addEventListener("pointermove", (event) => {
  if (dragging) positionFromEvent(event);
});
compare.addEventListener("pointerup", () => {
  dragging = false;
});
compare.addEventListener("pointercancel", () => {
  dragging = false;
});
compare.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    setCompare(comparePosition - 5);
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    setCompare(comparePosition + 5);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("is-open")) closeProject();
});

dialog.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const focusable = [...dialog.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])")];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

let reviewIndex = 0;
const quote = document.querySelector("#review-quote");
const name = document.querySelector("#review-name");
const stars = document.querySelector("#review-stars");
const dots = document.querySelector("#review-dots");

function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  const review = reviews[reviewIndex];
  quote.textContent = review.quote;
  name.textContent = review.name;
  stars.textContent = "★★★★★".slice(0, review.rating) + "☆☆☆☆☆".slice(review.rating);
  stars.setAttribute("aria-label", `${review.rating} out of 5 stars`);
  dots.querySelectorAll(".dot").forEach((dot, dotIndex) => {
    dot.setAttribute("aria-selected", String(dotIndex === reviewIndex));
  });
}

reviews.forEach((review, index) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.type = "button";
  dot.setAttribute("role", "tab");
  dot.setAttribute("aria-label", `Show review from ${review.name}`);
  dot.addEventListener("click", () => showReview(index));
  dots.appendChild(dot);
});
document.querySelector("#review-prev").addEventListener("click", () => showReview(reviewIndex - 1));
document.querySelector("#review-next").addEventListener("click", () => showReview(reviewIndex + 1));
showReview(0);

const about = document.querySelector("#about");
const counters = document.querySelectorAll("[data-count]");
let counted = false;

function runCounters() {
  if (counted) return;
  counted = true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  counters.forEach((node) => {
    const target = Number(node.dataset.count);
    if (reduce) {
      node.textContent = String(target);
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / 1100);
      const eased = 1 - (1 - progress) ** 3;
      node.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) runCounters();
  }, { threshold: 0.35 });
  observer.observe(about);
} else {
  runCounters();
}

const form = document.querySelector("#quote-form");
const status = document.querySelector("#form-status");

function setError(field, message) {
  const input = form.elements[field];
  const slot = form.querySelector(`[data-error-for="${field}"]`);
  slot.textContent = message;
  if (message) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
  if (message) input.setAttribute("aria-describedby", slot.id || (slot.id = `${field}-error`));
}

form.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => setError(field.name, ""));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const values = {
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    email: String(data.get("email") || "").trim(),
    service: String(data.get("service") || "").trim(),
    message: String(data.get("message") || "").trim(),
  };
  const errors = {
    name: values.name.length < 2 ? "Enter your name." : values.name.length > 80 ? "Name must be 80 characters or fewer." : "",
    phone: phonePattern.test(values.phone) ? "" : "Enter a valid phone number.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? "" : "Enter a valid email.",
    service: values.service ? "" : "Choose a service.",
    message: values.message.length < 10 ? "Tell us a bit more about the job." : values.message.length > 1000 ? "Message must be 1000 characters or fewer." : "",
  };

  Object.entries(errors).forEach(([field, message]) => setError(field, message));
  const firstInvalid = Object.entries(errors).find(([, message]) => message);
  if (firstInvalid) {
    status.hidden = true;
    form.elements[firstInvalid[0]].focus();
    return;
  }

  form.reset();
  status.hidden = false;
  status.classList.remove("is-error");
  status.textContent = "Thanks. Your request was received. Email delivery is not connected yet.";
  status.focus();
  status.scrollIntoView({ block: "center" });
});
