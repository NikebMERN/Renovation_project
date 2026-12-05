import { testimonials as staticTestimonials } from "../data/testimonials.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function starMarkup(rating) {
  const n = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  const text = "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n);
  return `<p class="stars" aria-label="${n} out of 5 stars">${text}</p>`;
}

function isPlaceholder(url) {
  return !url || String(url).startsWith("PASTE_");
}

function cardMarkup(item) {
  const badge = item.source === "google" ? "Google" : "Verified Client";
  const service = item.service
    ? `<span class="tag">${escapeHtml(item.service)}</span>`
    : "";
  return `<article class="card review-card">
    <div class="quote-mark" aria-hidden="true">“</div>
    ${starMarkup(item.rating)}
    <p>${escapeHtml(item.text)}</p>
    <div class="review-meta">
      <strong>${escapeHtml(item.name)}</strong>
      ${service}
      <span class="badge">${badge}</span>
    </div>
  </article>`;
}

export function initTestimonials() {
  const config = window.SITE_CONFIG || {};
  const carousel = document.querySelector("#testimonial-carousel");
  const track = document.querySelector("#testimonial-track");
  const dots = document.querySelector("#testimonial-dots");
  const skeletons = document.querySelector("#testimonial-skeletons");
  const badge = document.querySelector("#rating-badge");
  const prev = document.querySelector("#testimonial-prev");
  const next = document.querySelector("#testimonial-next");
  if (!carousel || !track) return;

  let items = [];
  let index = 0;
  let timer = 0;
  let pointerStart = 0;
  let pointerId = null;

  function stop() {
    window.clearInterval(timer);
    timer = 0;
  }

  function start() {
    stop();
    if (reducedMotion || items.length < 2) return;
    timer = window.setInterval(() => go(index + 1), 6000);
  }

  function go(nextIndex) {
    if (!items.length) return;
    index = (nextIndex + items.length) % items.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.querySelectorAll(".dot").forEach((dot, dotIndex) => {
      dot.setAttribute("aria-selected", String(dotIndex === index));
    });
  }

  function render(list, overallRating, totalReviews) {
    items = list.slice(0, Number(config.maxTestimonials) || 9);
    index = 0;
    track.innerHTML = items.map(cardMarkup).join("");
    dots.innerHTML = items
      .map(
        (_, dotIndex) =>
          `<button class="dot" type="button" role="tab" aria-label="Show review ${dotIndex + 1}" aria-selected="${dotIndex === 0}"></button>`,
      )
      .join("");
    dots.querySelectorAll(".dot").forEach((dot, dotIndex) => {
      dot.addEventListener("click", () => {
        go(dotIndex);
        start();
      });
    });
    if (skeletons) skeletons.hidden = true;
    const hasRating =
      overallRating !== null &&
      overallRating !== undefined &&
      totalReviews !== null &&
      totalReviews !== undefined &&
      Number(totalReviews) > 0;
    if (hasRating) {
      const shown = Number(overallRating).toFixed(1);
      badge.hidden = false;
      badge.textContent = `${shown} ★ from ${totalReviews} Google reviews`;
    } else {
      badge.hidden = true;
    }
    go(0);
    start();
  }

  async function load() {
    const source = config.testimonialsSource || "static";
    if (source === "static") {
      render(staticTestimonials, null, null);
      return;
    }
    try {
      const response = await fetch(`/api/testimonials?source=${encodeURIComponent(source)}`);
      if (!response.ok) throw new Error("request failed");
      const data = await response.json();
      if (!data || !Array.isArray(data.items) || data.items.length === 0) {
        render(staticTestimonials, null, null);
        return;
      }
      render(data.items, data.overallRating, data.totalReviews);
    } catch {
      render(staticTestimonials, null, null);
    }
  }

  prev.addEventListener("click", () => {
    go(index - 1);
    start();
  });
  next.addEventListener("click", () => {
    go(index + 1);
    start();
  });

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) start();
  });

  const viewport = carousel.querySelector(".carousel-viewport");
  viewport.addEventListener("pointerdown", (event) => {
    pointerId = event.pointerId;
    pointerStart = event.clientX;
  });
  viewport.addEventListener("pointerup", (event) => {
    if (pointerId !== event.pointerId) return;
    const delta = event.clientX - pointerStart;
    if (delta > 40) go(index - 1);
    else if (delta < -40) go(index + 1);
    pointerId = null;
    start();
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
      start();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
      start();
    }
  });

  bindReviewLink(document.querySelector("#google-review-link"), config.googleWriteReviewUrl);
  bindReviewLink(document.querySelector("#share-experience-link"), config.reviewFormUrl);
  load();
}

function bindReviewLink(anchor, url) {
  if (!anchor) return;
  if (isPlaceholder(url)) {
    anchor.href = "#";
    anchor.setAttribute("aria-disabled", "true");
    anchor.addEventListener("click", (event) => event.preventDefault());
    return;
  }
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.removeAttribute("aria-disabled");
}
