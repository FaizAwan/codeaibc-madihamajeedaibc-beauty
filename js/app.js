/* ============================================================
   Glow & Glam Beauty Studio — app.js
   Renders services, gallery, team, testimonials, lightbox,
   nav behaviour and booking form. Prices in Pakistani Rupees.
   ============================================================ */

/* ---------- helpers ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* escape user text before inserting into HTML (XSS safety) */
const esc = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

/* ---------- data: services (prices in PK Rs) ---------- */
const SERVICES = [
  { name: "Hair Styling & Haircuts",  price: "Rs 2,500",   img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=70", desc: "Precision cuts and styling tailored to your face shape and lifestyle." },
  { name: "Makeup & Bridal Makeup",   price: "Rs 15,000",  img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=70", desc: "Flawless party and full bridal makeup by certified artists." },
  { name: "Facial & Skincare",        price: "Rs 4,000",   img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=70", desc: "Deep-cleansing, hydrating and anti-ageing facials for glowing skin." },
  { name: "Manicure & Pedicure",      price: "Rs 3,000",   img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=70", desc: "Luxury hand and foot care with premium polishes and spa finish." },
  { name: "Hair Coloring",            price: "Rs 6,500",   img: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=70", desc: "Global colour, balayage and highlights using ammonia-free products." },
  { name: "Spa & Massage",            price: "Rs 5,500",   img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=70", desc: "Relaxing body therapies and aromatherapy to melt the stress away." },
  { name: "Waxing & Threading",       price: "Rs 1,800",   img: "https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=800&q=70", desc: "Gentle, hygienic hair removal by trained specialists." }
];

/* ---------- data: gallery ---------- */
const GALLERY = [
  { img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=70", cap: "Signature haircut & blow-dry" },
  { img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=70", cap: "Bridal makeup transformation" },
  { img: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=900&q=70", cap: "Rose-gold balayage colour" },
  { img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=70", cap: "Luxury manicure finish" },
  { img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=70", cap: "Hydra-glow facial treatment" },
  { img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=70", cap: "Aromatherapy spa session" },
  { img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=70", cap: "Elegant evening styling" },
  { img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=70", cap: "Soft glam party look" }
];

/* ---------- data: team ---------- */
const TEAM = [
  { name: "Ayesha Khan",    role: "Founder & Senior Stylist", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=70", bio: "15 years of experience in luxury hair artistry and salon leadership." },
  { name: "Maria Siddiqui", role: "Bridal Makeup Artist",     img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=70", bio: "Certified bridal specialist known for flawless, camera-ready looks." },
  { name: "Hina Malik",     role: "Skin & Spa Therapist",     img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=70", bio: "Expert in advanced facials, skincare routines and relaxation therapies." },
  { name: "Zara Ahmed",     role: "Nail Artist",              img: "https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?auto=format&fit=crop&w=600&q=70", bio: "Creative nail design, gel extensions and luxury manicure services." }
];

/* ---------- data: testimonials ---------- */
const TESTIMONIALS = [
  { name: "Fatima Raza",   stars: 5, text: "The best salon experience I have ever had. The bridal makeup was absolutely stunning and lasted all day." },
  { name: "Sana Iqbal",    stars: 5, text: "Beautiful ambience, professional staff and amazing results. My hair colour came out exactly as I wanted." },
  { name: "Areeba Noor",   stars: 4, text: "Very relaxing facial and spa session. My skin has never felt better. Highly recommended!" },
  { name: "Maham Ali",     stars: 5, text: "From booking to the final look, everything was premium. The team truly cares about every detail." }
];

/* ---------- renderers ---------- */
function renderServices() {
  const grid = $("#servicesGrid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map((s) => `
    <article class="service-card reveal">
      <div class="service-media">
        <img src="${s.img}" alt="${esc(s.name)}" loading="lazy" width="800" height="600">
        <span class="service-price">${esc(s.price)}</span>
      </div>
      <div class="service-body">
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.desc)}</p>
        <a class="service-link" href="#booking" data-service="${esc(s.name)}">Book this service</a>
      </div>
    </article>`).join("");
  observeReveals();
}

function renderGallery() {
  const grid = $("#galleryGrid");
  if (!grid) return;
  grid.innerHTML = GALLERY.map((g, i) => `
    <button type="button" class="gallery-item reveal" data-index="${i}" aria-label="View image: ${esc(g.cap)}">
      <img src="${g.img}" alt="${esc(g.cap)}" loading="lazy" width="900" height="700">
      <span class="gallery-cap">${esc(g.cap)}</span>
    </button>`).join("");
  $$(".gallery-item", grid).forEach((btn) =>
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.index)))
  );
  observeReveals();
}

function renderTeam() {
  const grid = $("#teamGrid");
  if (!grid) return;
  grid.innerHTML = TEAM.map((t) => `
    <article class="team-card reveal">
      <img src="${t.img}" alt="Portrait of ${esc(t.name)}" loading="lazy" width="600" height="700">
      <h3>${esc(t.name)}</h3>
      <p class="team-role">${esc(t.role)}</p>
      <p>${esc(t.bio)}</p>
    </article>`).join("");
  observeReveals();
}

function renderTestimonials() {
  const grid = $("#testiGrid");
  if (!grid) return;
  grid.innerHTML = TESTIMONIALS.map((t) => `
    <article class="testi-card reveal">
      <div class="stars" aria-label="${t.stars} out of 5 stars">${"★".repeat(t.stars)}${"☆".repeat(5 - t.stars)}</div>
      <p>“${esc(t.text)}”</p>
      <p class="testi-client">— ${esc(t.name)}</p>
    </article>`).join("");
  observeReveals();
}

/* ---------- lightbox ---------- */
let lightboxIndex = 0;

function openLightbox(i) {
  lightboxIndex = i;
  const box = $("#lightbox");
  if (!box) return;
  $("#lightboxImg").src = GALLERY[i].img;
  $("#lightboxImg").alt = GALLERY[i].cap;
  $("#lightboxCap").textContent = GALLERY[i].cap;
  box.classList.add("open");
  $("#lightboxClose").focus();
}

function closeLightbox() {
  const box = $("#lightbox");
  if (box) box.classList.remove("open");
}

function moveLightbox(step) {
  openLightbox((lightboxIndex + step + GALLERY.length) % GALLERY.length);
}

/* ---------- scroll reveal ---------- */
let revealObserver = null;

function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("in"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
  }
  $$(".reveal:not(.in)").forEach((el) => revealObserver.observe(el));
}

/* ---------- header / nav ---------- */
function onScroll() {
  const header = $("#header");
  if (header) header.classList.toggle("scrolled", window.scrollY > 40);
}

function initNav() {
  const toggle = $("#navToggle");
  const nav = $("#nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$("#nav a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- booking form ---------- */
function fail(msg) {
  const box = $("#formMsg");
  if (!box) return;
  box.textContent = msg;
  box.classList.add("invalid", "err");
  box.classList.remove("ok");
}

function initBooking() {
  const form = $("#bookingForm");
  if (!form) return;

  /* fill service dropdown */
  const sel = $("#bkService");
  if (sel) {
    SERVICES.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.name;
      opt.textContent = `${s.name} — ${s.price}`;
      sel.appendChild(opt);
    });
  }

  /* "Book this service" links pre-select the service */
  $$(".service-link").forEach((link) =>
    link.addEventListener("click", () => {
      if (sel) sel.value = link.dataset.service;
    })
  );

  /* min date = today */
  const dateInput = $("#bkDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#bkName").value.trim();
    const phone = $("#bkPhone").value.trim();
    const service = sel ? sel.value : "";
    const date = dateInput ? dateInput.value : "";
    const time = $("#bkTime").value;

    if (name.length < 3) return fail("Please enter your full name.");
    if (!/^[0-9+\-\s()]{7,15}$/.test(phone)) return fail("Please enter a valid phone number.");
    if (!service) return fail("Please choose a service.");
    if (!date) return fail("Please choose a date.");
    if (!time) return fail("Please choose a time.");

    /* demo save (browser only) */
    try {
      const bookings = JSON.parse(localStorage.getItem("gg_bookings") || "[]");
      bookings.push({ name, phone, service, date, time, at: new Date().toISOString() });
      localStorage.setItem("gg_bookings", JSON.stringify(bookings));
    } catch (err) { /* storage unavailable — booking still confirmed on screen */ }

    const box = $("#formMsg");
    box.textContent = `Thank you, ${name}! Your ${service} appointment is requested for ${date} at ${time}. We will call you to confirm.`;
    box.classList.add("ok");
    box.classList.remove("invalid", "err");
    form.reset();
  });
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initNav();
  renderServices();
  renderGallery();
  renderTeam();
  renderTestimonials();
  initBooking();

  /* lightbox controls */
  const lb = $("#lightbox");
  if (lb) {
    $("#lightboxClose").addEventListener("click", closeLightbox);
    $("#lightboxPrev").addEventListener("click", () => moveLightbox(-1));
    $("#lightboxNext").addEventListener("click", () => moveLightbox(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") moveLightbox(-1);
      if (e.key === "ArrowRight") moveLightbox(1);
    });
  }

  /* hide preloader once everything is rendered */
  const pre = $("#preloader");
  if (pre) {
    window.addEventListener("load", () => {
      pre.classList.add("done");
      setTimeout(() => pre.remove(), 600);
    });
  }
});