/* SORAI Blog — script. Artikel ditulis di blog.html (salin blok <article class="post">). */
'use strict';

const WHATSAPP_NUMBER = "6285803422260"; // format internasional tanpa + / 0 di depan
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const nav = $("#nav"), topBtn = $("#top"), links = $("#links"), burger = $("#burger");
let ticking = false;

/* Scroll: navbar mengecil + back-to-top */
function onScroll() { nav.classList.toggle("shrink", scrollY > 30); topBtn.classList.toggle("show", scrollY > 600); }
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });
onScroll();
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

/* Menu mobile */
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
});
links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
addEventListener("keydown", e => { if (e.key === "Escape") links.classList.remove("open"); });

/* WhatsApp melayang */
const wa = $("#wa");
wa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo SORAI! Saya ingin bertanya mengenai brand dan produk yang tersedia.")}`;
wa.target = "_blank"; wa.rel = "noopener";

/* ===== Filter kategori + pencarian ===== */
const posts = $$(".post"), status = $("#status"), empty = $("#empty");
let group = "all", query = "";
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function apply() {
  let shown = 0;
  posts.forEach(p => {
    const text = norm($(".pbody", p).textContent);
    const match = (group === "all" || p.dataset.group === group) && (!query || text.includes(norm(query)));
    if (match) shown++;
    if (match === !p.classList.contains("hide")) return;     // tidak berubah
    if (match) { p.classList.remove("hide"); p.classList.add("fade"); requestAnimationFrame(() => requestAnimationFrame(() => p.classList.remove("fade"))); }
    else p.classList.add("hide");
  });
  empty.hidden = shown > 0;
  status.textContent = (group !== "all" || query) ? `${shown} artikel ditemukan` : "";
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  group = b.dataset.f;
  $$(".chip").forEach(c => { const on = c === b; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); });
  apply();
});
let t; $("#q").addEventListener("input", e => { clearTimeout(t); t = setTimeout(() => { query = e.target.value.trim(); apply(); }, 150); });

/* Scroll reveal */
const items = $$(".reveal");
if (!("IntersectionObserver" in window)) items.forEach(el => el.classList.add("in"));
else {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  items.forEach(el => io.observe(el));
}
