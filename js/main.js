import { services } from "../data/services.js";
import { projects } from "../data/projects.js";
import { initTestimonials } from "./testimonials.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px 40px 0px" },
);

let lightboxOpen = false;
let menuOpen = false;
let lastFocus = null;
let setLightboxCompare = () => {};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function syncScrollLock() {
  document.body.classList.toggle("scroll-lock", menuOpen || lightboxOpen);
}

function observeReveals(root = document) {
  root.querySelectorAll(".reveal").forEach((node) => {
    if (reducedMotion) node.classList.add("visible");
    else if (!node.classList.contains("visible")) revealObserver.observe(node);
  });
}

function initNav() {
  const toggle = document.querySelector("#menu-toggle");
  const drawer = document.querySelector("#mobile-menu");
  const backdrop = document.querySelector("#nav-backdrop");

  function setMenu(open, restoreFocus = true) {
    menuOpen = open;
    drawer.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    syncScrollLock();
    if (open) drawer.querySelector("a")?.focus();
    else if (restoreFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => setMenu(!menuOpen));
  backdrop.addEventListener("click", () => setMenu(false));
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false, false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) {
      event.preventDefault();
      setMenu(false);
    }
  });
}

function initScrollSpy() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll("[data-nav]")];
  function setCurrent(id) {
    links.forEach((link) => {
      if (link.dataset.nav === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }
  function update() {
    const line = 120;
    let current = sections[0]?.id || "home";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top - line <= 0) current = section.id;
    });
    setCurrent(current);
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function renderServices() {
  const grid = document.querySelector("#services-grid");
  grid.innerHTML = services
    .map((service, index) => {
      const inner = `<span class="icon">${service.icon}</span><h3>${escapeHtml(service.name)}</h3><p>${escapeHtml(service.description)}</p>`;
      const delay = `style="transition-delay:${(index % 4) * 70}ms"`;
      if (service.href) {
        return `<a class="card service-card service-more reveal" href="${service.href}" ${delay}>${inner}<span class="more-label">Get a Free Quote</span></a>`;
      }
      return `<article class="card service-card reveal" ${delay}>${inner}</article>`;
    })
    .join("");
  observeReveals(grid);
}

function renderProjects() {
  const filters = document.querySelector("#project-filters");
  const grid = document.querySelector("#projects-grid");
  const categories = ["All", "Kitchen", "Bathroom", "Flooring", "Painting", "Outdoor", "Other"];
  let active = "All";

  function paint() {
    filters.innerHTML = categories
      .map(
        (category) =>
          `<button class="filter-btn" type="button" data-category="${category}" aria-pressed="${category === active}">${category}</button>`,
      )
      .join("");
    filters.querySelectorAll(".filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        active = button.dataset.category;
        paint();
      });
    });
    const list = active === "All" ? projects : projects.filter((project) => project.category === active);
    grid.innerHTML = list
      .map(
        (project, index) => `<button class="project-card reveal" type="button" data-index="${projects.indexOf(project)}" style="transition-delay:${(index % 3) * 80}ms" aria-label="${escapeHtml(project.title)}, ${escapeHtml(project.category)}">
          <img src="${project.afterImage}" alt="${escapeHtml(project.title)} after renovation" width="${project.width}" height="${project.height}" loading="eager" decoding="async">
          <span class="overlay"><strong>${escapeHtml(project.title)}</strong><span>${escapeHtml(project.category)}</span></span>
        </button>`,
      )
      .join("");
    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openLightbox(projects[Number(card.dataset.index)], card));
    });
    observeReveals(grid);
  }

  paint();
}

function bindCompare(root) {
  const before = root.querySelector("[data-compare-before]");
  const handle = root.querySelector("[data-compare-handle]");
  let ratio = 0.5;
  let dragging = false;

  function setRatio(next) {
    ratio = Math.min(1, Math.max(0, next));
    before.style.clipPath = `inset(0 ${(1 - ratio) * 100}% 0 0)`;
    handle.style.left = `${ratio * 100}%`;
    handle.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
  }

  function ratioFromEvent(event) {
    const rect = root.getBoundingClientRect();
    if (!rect.width) return ratio;
    return (event.clientX - rect.left) / rect.width;
  }

  root.addEventListener("pointerdown", (event) => {
    dragging = true;
    root.setPointerCapture(event.pointerId);
    setRatio(ratioFromEvent(event));
  });
  root.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    setRatio(ratioFromEvent(event));
  });
  const stopDrag = () => {
    dragging = false;
  };
  root.addEventListener("pointerup", stopDrag);
  root.addEventListener("pointercancel", stopDrag);
  handle.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setRatio(ratio - 0.02);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setRatio(ratio + 0.02);
    }
  });
  setRatio(0.5);
  return setRatio;
}

function renderBeforeAfter() {
  const grid = document.querySelector("#before-after-grid");
  grid.innerHTML = projects
    .map(
      (project, index) => `<article class="card before-card reveal" style="transition-delay:${(index % 2) * 80}ms">
        <p class="eyebrow">${escapeHtml(project.category)}</p>
        <h3>${escapeHtml(project.title)}</h3>
        <div class="compare">
          <img class="compare-after" src="${project.afterImage}" alt="${escapeHtml(project.title)} after renovation" width="${project.width}" height="${project.height}" loading="${index < 2 ? "eager" : "lazy"}" decoding="async" draggable="false">
          <img class="compare-before" data-compare-before src="${project.beforeImage}" alt="${escapeHtml(project.title)} before renovation" width="${project.width}" height="${project.height}" loading="${index < 2 ? "eager" : "lazy"}" decoding="async" draggable="false">
          <span class="compare-label before">Before</span>
          <span class="compare-label after">After</span>
          <button class="compare-handle" data-compare-handle type="button" role="slider" aria-label="Reveal the before photo for ${escapeHtml(project.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></button>
        </div>
        <p>${escapeHtml(project.description)}</p>
      </article>`,
    )
    .join("");
  grid.querySelectorAll(".compare").forEach((compare) => bindCompare(compare));
  observeReveals(grid);
}

function openLightbox(project, trigger) {
  const dialog = document.querySelector("#lightbox");
  lastFocus = trigger;
  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-description").textContent = project.description;
  const before = document.querySelector("#compare-before");
  const after = document.querySelector("#compare-after");
  before.src = project.beforeImage;
  after.src = project.afterImage;
  before.alt = `${project.title} before renovation`;
  after.alt = `${project.title} after renovation`;
  before.width = project.width;
  before.height = project.height;
  after.width = project.width;
  after.height = project.height;
  setLightboxCompare(0.5);
  lightboxOpen = true;
  dialog.classList.add("is-open");
  dialog.setAttribute("aria-hidden", "false");
  syncScrollLock();
  document.querySelector("#dialog-close").focus();
}

function closeLightbox() {
  const dialog = document.querySelector("#lightbox");
  lightboxOpen = false;
  dialog.classList.remove("is-open");
  dialog.setAttribute("aria-hidden", "true");
  syncScrollLock();
  lastFocus?.focus();
}

function initLightbox() {
  const dialog = document.querySelector("#lightbox");
  const before = document.querySelector("#compare-before");
  const handle = document.querySelector("#compare-handle");
  before.setAttribute("data-compare-before", "");
  handle.setAttribute("data-compare-handle", "");
  setLightboxCompare = bindCompare(document.querySelector("#compare"));
  document.querySelector("#dialog-close").addEventListener("click", closeLightbox);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightboxOpen) {
      event.preventDefault();
      closeLightbox();
    }
  });
}

function initAbout() {
  const nodes = document.querySelectorAll(".about-reveal");
  if (reducedMotion) {
    nodes.forEach((node) => node.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px 48px 0px" },
  );
  nodes.forEach((node) => observer.observe(node));
}

function initStats() {
  const bar = document.querySelector("#stats-bar");
  const years = new Date().getFullYear() - (window.SITE_CONFIG?.startYear || 2002);
  const badge = document.querySelector("#years-badge");
  if (badge) badge.textContent = `${years}+ Years of Craftsmanship`;
  const yearsStat = document.querySelector("#years-stat");
  if (yearsStat) yearsStat.dataset.target = String(years);
  const numbers = [...bar.querySelectorAll("[data-target]")];
  function writeFinal() {
    numbers.forEach((node) => {
      node.textContent = node.dataset.target;
    });
  }
  if (reducedMotion) {
    writeFinal();
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      numbers.forEach((node) => {
        const target = Number(node.dataset.target);
        const started = performance.now();
        const duration = 2000;
        function frame(now) {
          const progress = Math.min(1, (now - started) / duration);
          const eased = 1 - (1 - progress) ** 3;
          node.textContent = String(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      });
    },
    { threshold: 0.4 },
  );
  observer.observe(bar);
}

function initParallax() {
  const node = document.querySelector("[data-parallax]");
  if (!node || reducedMotion) return;
  function onScroll() {
    const rect = node.getBoundingClientRect();
    const center = rect.top + rect.height / 2 - window.innerHeight / 2;
    const shift = Math.max(-24, Math.min(24, -center * 0.04));
    node.style.transform = `translateY(${shift}px)`;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initForm() {
  const form = document.querySelector("#quote-form");
  const select = document.querySelector("#quote-service");
  services.forEach((service) => {
    if (service.href) return;
    const option = document.createElement("option");
    option.value = service.name;
    option.textContent = service.name;
    select.append(option);
  });
  const other = document.createElement("option");
  other.value = "Other";
  other.textContent = "Other";
  select.append(other);

  const status = document.querySelector("#form-status");
  const fields = {
    name: form.querySelector("#quote-name"),
    phone: form.querySelector("#quote-phone"),
    email: form.querySelector("#quote-email"),
    service: select,
    message: form.querySelector("#quote-message"),
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = fields.name.value.trim();
    const phone = fields.phone.value.trim();
    const email = fields.email.value.trim();
    const service = fields.service.value;
    const message = fields.message.value.trim();
    const phoneOk = /^(?:\+1[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}$/.test(phone);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const rules = [
      ["name", name.length >= 2 && name.length <= 80, "Enter a name between 2 and 80 characters."],
      ["phone", phoneOk, "Enter a valid US phone number."],
      ["email", emailOk, "Enter a valid email address."],
      ["service", Boolean(service), "Choose a service."],
      ["message", message.length >= 10 && message.length <= 1000, "Enter a message between 10 and 1000 characters."],
    ];
    let firstInvalid = null;
    rules.forEach(([key, ok, text]) => {
      const input = fields[key];
      const error = document.querySelector(`#${input.id}-error`);
      error.textContent = ok ? "" : text;
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !firstInvalid) firstInvalid = input;
    });
    status.className = "form-status";
    status.textContent = "";
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    let endpoint = window.SITE_CONFIG?.quoteEndpoint || "quote.php";
    if (!endpoint || /PASTE_|formspree\.io/i.test(endpoint)) endpoint = "quote.php";
    const honeypot = form.querySelector("#quote-company");
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          service,
          message,
          company_website: honeypot ? honeypot.value : "",
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok === false) throw new Error("request failed");
      form.reset();
      rules.forEach(([key]) => fields[key].setAttribute("aria-invalid", "false"));
      status.classList.add("success");
      status.textContent = "Thanks. Your project details were emailed to The Samuel Solution. We will reply soon.";
    } catch {
      status.classList.add("error");
      status.textContent = "We could not email your request. Please call (415) 940-1598.";
    } finally {
      button.disabled = false;
      status.focus();
      status.scrollIntoView({ block: "center", behavior: reducedMotion ? "auto" : "smooth" });
    }
  });
}

function initBackToTop() {
  const button = document.querySelector("#back-to-top");
  const home = document.querySelector("#home");
  window.addEventListener(
    "scroll",
    () => {
      button.classList.toggle("is-visible", window.scrollY > 480);
    },
    { passive: true },
  );
  button.addEventListener("click", () => {
    home.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    home.focus({ preventScroll: true });
  });
}

initNav();
initScrollSpy();
observeReveals();
renderServices();
renderProjects();
renderBeforeAfter();
initLightbox();
initTestimonials();
initAbout();
initStats();
initParallax();
initForm();
initBackToTop();
