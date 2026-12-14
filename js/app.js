/* Glow & Glam Beauty Studio — front-end logic */
"use strict";

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Data (edit here to change content/prices) ---------- */
const SERVICES = [
  { name: "Hair Styling & Haircuts", desc: "Precision cuts and blow-dry styling shaped to your face and lifestyle.", price: "Rs 2,500", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80" },
  { name: "Makeup & Bridal Makeup", desc: "Flawless day looks and complete bridal packages by makeup artists.", price: "Rs 15,000", img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80" },
  { name: "Facial & Skincare", desc: "Deep-cleansing, hydrating and anti-ageing facials for every skin type.", price: "Rs 4,000", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80" },
  { name: "Manicure & Pedicure", desc: "Luxury nail care, cuticle care and long-lasting polish finishes.", price: "Rs 3,000", img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80" },
  { name: "Hair Coloring", desc: "Balayage, highlights and rich global colour with ammonia-free dyes.", price: "Rs 6,500", img: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=800&q=80" },
  { name: "Spa & Massage", desc: "Relaxing body therapies and aroma massages to melt the stress away.", price: "Rs 5,500", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80" },
  { name: "Waxing & Threading", desc: "Gentle, hygienic hair removal for smooth, lasting results.", price: "Rs 1,800", img: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&q=80" },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=80", cap: "Signature blow-dry styling" },
  { src: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=900&q=80", cap: "Bridal makeup artistry" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80", cap: "In-studio hair care" },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&q=80", cap: "Soft glam evening look" },
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80", cap: "Luxury nail finish" },
  { src: "https://images.unsplash.com/photo-1519699047748-de8e457a39d8?w=900&q=80", cap: "Editorial hair transformation" },
  { src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80", cap: "Radiance facial ritual" },
  { src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80", cap: "Aroma spa therapy" },
];

const TEAM = [
  { name: "Ayesha Khan", role: "Founder & Master Stylist", desc: "18 years of craft in precision cutting and editorial styling.", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=700&q=80" },
  { name: "Mahnoor Ali", role: "Bridal Makeup Artist", desc: "Specialist in soft-glam and traditional bridal looks.", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700&q=80" },
  { name: "Zara Sheikh", role: "Skin Therapist", desc: "Certified in advanced facials and clinical skincare.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&q=80" },
  { name: "Hina Raza", role: "Nail & Spa Expert", desc: "Luxury manicure, pedicure and relaxation therapies.", img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=700&q=80" },
];

const TESTIMONIALS = [
  { text: "My bridal makeup was beyond perfect — it lasted the whole event and photographed beautifully. Truly the best in Lahore.", stars: 5, name: "Fatima S." },
  { text: "The studio feels calm and luxurious from the moment you walk in. My balayage came out exactly as I hoped.", stars: 5, name: "Areeba M." },
  { text: "Professional, hygienic and so welcoming. The facial packages have completely changed my skin.", stars: 5, name: "Sana K." },
  { text: "Booked a spa day for my sister's birthday — the team made it so special. We keep coming back every month.", stars: 4, name: "Hira J." },
];

/* ---------- Renderers ---------- */
function renderServices() {
  $("#servicesGrid").innerHTML = SERVICES.map((s) => `
    <article class="service-card reveal">
      <div class="service-media"><img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy" /></div>
      <div class="service-body">
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.desc)}</p>
        <p class="service-price">${esc(s.price)}</p>
        <a href="#booking" class="service-link" data-service="${esc(s.name)}">Book this service</a>
      </div>
    </article>`).join("");
}

function renderGallery() {
  $("#galleryGrid").innerHTML = GALLERY.map((g, i) => `
    <figure class="gallery-item reveal" data-index="${i}">
      <img src="${esc(g.src)}" alt="${esc(g.cap)}" loading="lazy" />
    </figure>`).join("");
  $$(".gallery-item").forEach((el) => el.addEventListener("click", () => openLightbox(Number(el.dataset.index))));
}

function renderTeam() {
  $("#teamGrid").innerHTML = TEAM.map((t) => `
    <article class="team-card reveal">
      <img src="${esc(t.img)}" alt="Portrait of ${esc(t.name)}" loading="lazy" />
      <h3>${esc(t.name)}</h3>
      <p class="team-role">${esc(t.role)}</p>
      <p>${esc(t.desc)}</p>
    </article>`).join("");
}

function renderTestimonials() {
  $("#testiGrid").innerHTML = TESTIMONIALS.map((t) => `
    <article class="testi-card reveal">
      <p class="stars" aria-label="${t.stars} out of 5 stars">${"★".repeat(t.stars)}${"☆".repeat(5 - t.stars)}</p>
      <blockquote>“${esc(t.text)}”</blockquote>
      <p class="testi-client">— ${esc(t.name)}</p>
    </article>`).join("");
}

/* ---------- Lightbox ---------- */
let lightboxIndex = 0;

function openLightbox(index) {
  lightboxIndex = index;
  const item = GALLERY[index];
  $("#lightboxImg").src = item.src;
  $("#lightboxImg").alt = item.cap;
  $("#lightboxCap").textContent = item.cap;
  $("#lightbox").classList.add("open");
}

function closeLightbox() {
  $("#lightbox").classList.remove("open");
}

function moveLightbox(step) {
  openLightbox((lightboxIndex + step + GALLERY.length) % GALLERY.length);
}

/* ---------- Scroll reveal ---------- */
function observeReveals() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------- Header scroll state ---------- */
function onScroll() {
  $("#header").classList.toggle("scrolled", window.scrollY > 40);
}

/* ---------- Mobile nav ---------- */
function initNav() {
  const toggle = $("#navToggle");
  const nav = $("#nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Booking form ---------- */
function fail(msg) {
  const el = $("#formMsg");
  el.textContent = msg;
  el.className = "invalid";
}

function initBooking() {
  const select = $("#bkService");
  select.innerHTML = '<option value="">Select a service…</option>' +
    SERVICES.map((s) => `<option value="${esc(s.name)}">${esc(s.name)} — ${esc(s.price)}</option>`).join("");

  const dateInput = $("#bkDate");
  dateInput.min = new Date().toISOString().split("T")[0];

  $("#bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $$(".invalid").forEach((el) => el.classList.remove("invalid"));

    const name = $("#bkName").value.trim();
    const phone = $("#bkPhone").value.trim();
    const service = select.value;
    const date = dateInput.value;
    const time = $("#bkTime").value;

    let bad = false;
    if (name.length < 3) { $("#bkName").classList.add("invalid"); bad = true; }
    if (!/^[+\d][\d\s-]{7,14}$/.test(phone)) { $("#bkPhone").classList.add("invalid"); bad = true; }
    if (!service) { select.classList.add("invalid"); bad = true; }
    if (!date) { dateInput.classList.add("invalid"); bad = true; }
    if (!time) { $("#bkTime").classList.add("invalid"); bad = true; }
    if (bad) { fail("Please fill in every field correctly (phone like +92 300 1234567)."); return; }

    // Demo only: saved in this browser's localStorage.
    try {
      const key = "gg_bookings";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      list.push({ name, phone, service, date, time, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(list));
    } catch (err) {
      // Storage unavailable — booking still confirmed in the UI.
    }

    const msg = $("#formMsg");
    msg.textContent = `Thank you, ${name}! Your ${service} appointment on ${date} at ${time} is requested — we will call to confirm.`;
    msg.className = "ok";
    e.target.reset();
  });
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderGallery();
  renderTeam();
  renderTestimonials();
  observeReveals();
  initNav();
  initBooking();

  $("#year").textContent = new Date().getFullYear();
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => moveLightbox(-1));
  $("#lightboxNext").addEventListener("click", () => moveLightbox(1));
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!$("#lightbox").classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") moveLightbox(-1);
    if (e.key === "ArrowRight") moveLightbox(1);
  });

  window.addEventListener("load", () => $("#preloader").classList.add("done"));
  // Safety: never trap the user behind the preloader.
  setTimeout(() => $("#preloader").classList.add("done"), 2500);
});