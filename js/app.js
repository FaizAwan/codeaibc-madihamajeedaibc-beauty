/* ============ Glow & Glam — App JS ============ */
'use strict';

/* ---------- Data (replace images with your own salon photos) ---------- */
const SERVICES = [
  { name: 'Hair Styling & Haircuts', price: 'from $45', desc: 'Precision cuts, blowouts and styling tailored to your face shape and lifestyle.', img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80' },
  { name: 'Makeup & Bridal Makeup', price: 'from $120', desc: 'Flawless day looks and complete bridal packages with long-wear luxury products.', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80' },
  { name: 'Facial & Skincare', price: 'from $65', desc: 'Deep-cleansing, hydrating and anti-ageing facials for a natural, lasting glow.', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80' },
  { name: 'Manicure & Pedicure', price: 'from $35', desc: 'Classic, gel and spa nail care with immaculate finishing and premium polish.', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80' },
  { name: 'Hair Coloring', price: 'from $80', desc: 'Balayage, highlights and rich glosses using ammonia-free professional colour.', img: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=80' },
  { name: 'Spa & Massage', price: 'from $90', desc: 'Relaxing aromatherapy rituals and therapeutic massage to melt away tension.', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80' },
  { name: 'Waxing & Threading', price: 'from $20', desc: 'Gentle, hygienic hair removal by specialists for silky, long-lasting results.', img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80' }
];

const GALLERY = [
  { src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80', cap: 'Salon suite' },
  { src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80', cap: 'Styling session' },
  { src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80', cap: 'Bridal glow' },
  { src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc4?auto=format&fit=crop&w=800&q=80', cap: 'Makeup artistry' },
  { src: 'https://images.unsplash.com/photo-1512290923902-a829c4bb34de?auto=format&fit=crop&w=800&q=80', cap: 'Elegant updo' },
  { src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1000&q=80', cap: 'Nail studio' }
];

const TEAM = [
  { name: 'Isabella Laurent', role: 'Creative Director', desc: '15 years shaping signature cuts and editorial styles for an international clientele.', img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80' },
  { name: 'Sofia Marchetti', role: 'Bridal Makeup Artist', desc: 'Award-trained artist known for radiant, camera-perfect bridal looks.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80' },
  { name: 'Amara Chen', role: 'Skin Specialist', desc: 'Licensed aesthetician crafting personalised facial and skincare rituals.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80' },
  { name: 'Mia Rodriguez', role: 'Nail & Spa Therapist', desc: 'Detail-obsessed nail artist and massage therapist for head-to-toe care.', img: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80' }
];

const TESTIMONIALS = [
  { text: 'From the moment I walked in, I felt like royalty. My bridal makeup was absolutely flawless — I have never felt more beautiful.', name: 'Charlotte Reyes', role: 'Bride', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80' },
  { text: 'The best haircut of my life, hands down. Isabella understood exactly what I wanted before I even finished explaining.', name: 'Priya Sharma', role: 'Regular Client', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80' },
  { text: 'Their spa facial transformed my skin. Calming atmosphere, spotless studio and genuinely caring staff. Highly recommended.', name: 'Emily Watson', role: 'Skincare Client', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' }
];

/* ---------- Helpers ---------- */
const $ = (s, c = document) => c.querySelector(s);
const esc = (t) => { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; };

/* ---------- Preloader ---------- */
window.addEventListener('load', () => {
  setTimeout(() => $('#preloader').classList.add('done'), 500);
});
// Fallback in case load already fired or hangs
setTimeout(() => $('#preloader')?.classList.add('done'), 2500);

/* ---------- Header scroll state ---------- */
const header = $('#header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Mobile nav ---------- */
const navToggle = $('#navToggle'), nav = $('#nav');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- Render sections ---------- */
$('#servicesGrid').innerHTML = SERVICES.map((s, i) => `
  <article class="service-card reveal" style="transition-delay:${(i % 3) * 90}ms">
    <div class="service-media">
      <img src="${s.img}" alt="${esc(s.name)}" loading="lazy" width="800" height="550">
      <span class="service-price">${s.price}</span>
    </div>
    <div class="service-body">
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.desc)}</p>
      <a class="service-link" href="#booking" data-service="${esc(s.name)}">Book this service <i class="fa-solid fa-arrow-right"></i></a>
    </div>
  </article>`).join('');

$('#galleryGrid').innerHTML = GALLERY.map((g, i) => `
  <button class="gallery-item reveal" data-index="${i}" style="transition-delay:${(i % 4) * 70}ms" aria-label="View photo: ${esc(g.cap)}">
    <img src="${g.src}" alt="${esc(g.cap)}" loading="lazy" width="800" height="800">
  </button>`).join('');

$('#teamGrid').innerHTML = TEAM.map((m, i) => `
  <article class="team-card reveal" style="transition-delay:${(i % 4) * 90}ms">
    <img src="${m.img}" alt="Portrait of ${esc(m.name)}" loading="lazy" width="600" height="600">
    <h3>${esc(m.name)}</h3>
    <p class="team-role">${esc(m.role)}</p>
    <p>${esc(m.desc)}</p>
  </article>`).join('');

$('#testiGrid').innerHTML = TESTIMONIALS.map((t, i) => `
  <article class="testi-card reveal" style="transition-delay:${(i % 3) * 90}ms">
    <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
    <blockquote>&ldquo;${esc(t.text)}&rdquo;</blockquote>
    <div class="testi-client">
      <img src="${t.img}" alt="Photo of ${esc(t.name)}" loading="lazy" width="48" height="48">
      <div><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></div>
    </div>
  </article>`).join('');

/* Populate booking service select */
const serviceSelect = $('#bkService');
SERVICES.forEach((s) => {
  const o = document.createElement('option');
  o.value = s.name; o.textContent = s.name;
  serviceSelect.appendChild(o);
});

/* "Book this service" links pre-select the service */
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-service]');
  if (link) serviceSelect.value = link.dataset.service;
});

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

/* ---------- Gallery lightbox ---------- */
const lightbox = $('#lightbox'), lbImg = $('#lightboxImg'), lbCap = $('#lightboxCap');
let lbIndex = 0;
function openLightbox(i) {
  lbIndex = (i + GALLERY.length) % GALLERY.length;
  lbImg.src = GALLERY[lbIndex].src;
  lbImg.alt = GALLERY[lbIndex].cap;
  lbCap.textContent = GALLERY[lbIndex].cap;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#lightboxClose').focus();
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}
$('#galleryGrid').addEventListener('click', (e) => {
  const item = e.target.closest('.gallery-item');
  if (item) openLightbox(Number(item.dataset.index));
});
$('#lightboxClose').addEventListener('click', closeLightbox);
$('#lightboxPrev').addEventListener('click', () => openLightbox(lbIndex - 1));
$('#lightboxNext').addEventListener('click', () => openLightbox(lbIndex + 1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
  if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
});

/* ---------- Booking form (demo: saves to localStorage) ---------- */
const form = $('#bookingForm'), formMsg = $('#formMsg');
const dateInput = $('#bkDate');
dateInput.min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formMsg.className = 'form-msg';
  const data = {
    name: $('#bkName').value.trim(),
    phone: $('#bkPhone').value.trim(),
    service: serviceSelect.value,
    date: dateInput.value,
    time: $('#bkTime').value
  };
  // Validation
  if (!data.name || data.name.length < 2) return fail('Please enter your full name.', $('#bkName'));
  if (!/^[+\d][\d\s\-()]{6,}$/.test(data.phone)) return fail('Please enter a valid phone number.', $('#bkPhone'));
  if (!data.service) return fail('Please choose a service.', serviceSelect);
  if (!data.date) return fail('Please pick a date.', dateInput);
  if (!data.time) return fail('Please pick a time.', $('#bkTime'));

  try {
    const key = 'gg_bookings';
    const all = JSON.parse(localStorage.getItem(key) || '[]');
    all.push({ ...data, createdAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(all));
  } catch { /* storage unavailable — booking still confirmed visually */ }

  formMsg.classList.add('ok');
  formMsg.textContent = `Thank you, ${data.name}! Your ${data.service} appointment is requested for ${data.date} at ${data.time}. We'll call you to confirm.`;
  form.reset();
  dateInput.min = new Date().toISOString().split('T')[0];
});

function fail(msg, field) {
  formMsg.classList.add('err');
  formMsg.textContent = msg;
  if (field) { field.classList.add('invalid'); field.focus(); }
}
form.addEventListener('input', (e) => {
  if (e.target.classList) e.target.classList.remove('invalid');
});

/* ---------- Footer year ---------- */
$('#year').textContent = new Date().getFullYear();