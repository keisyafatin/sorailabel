/* SORAI About — script */
'use strict';

const WHATSAPP_NUMBER = "6285803422260"; // format internasional tanpa + / 0 di depan
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const nav = $("#nav"), topBtn = $("#top"), links = $("#links"), burger = $("#burger");
const parallax = $$("[data-speed]");   // gambar dengan efek parallax ringan
let ticking = false;

/* Update saat scroll: navbar mengecil, tombol back-to-top, parallax */
function onScroll() {
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle("shrink", y > 30);
  topBtn.classList.toggle("show", y > 600);
  if (reduced) return;
  parallax.forEach(img => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return; // di luar layar, lewati
    const offset = (r.top + r.height / 2 - vh / 2) * +img.dataset.speed;
    img.style.transform = `translateY(${offset.toFixed(1)}px)`;
  });
}
addEventListener("scroll", () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { onScroll(); ticking = false; });
}, { passive: true });
addEventListener("resize", onScroll);
onScroll();

topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

/* Menu mobile */
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
});
links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
addEventListener("keydown", e => { if (e.key === "Escape") links.classList.remove("open"); });

/* WhatsApp */
const wa = $("#wa");
wa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo SORAI! Saya ingin bertanya tentang produk dan collection yang tersedia.")}`;
wa.target = "_blank"; wa.rel = "noopener";

/* Scroll reveal (Intersection Observer) */
const items = $$(".reveal");
if (!("IntersectionObserver" in window)) items.forEach(el => el.classList.add("in"));
else {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .15 });
  items.forEach(el => io.observe(el));
}

/* ===== Video autoplay (banner campaign & tur toko): tanpa suara, berulang, jeda saat keluar layar ===== */
(() => {
  const vids = $$(".camp-banner video, .vid video");
  if (!vids.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  vids.forEach(v => {
    v.muted = true; v.loop = true; v.playsInline = true;
    if (still) { v.controls = true; v.pause(); return; }       // hormati preferensi kurangi gerakan
    const go = () => v.play().catch(() => {});
    go();
    if ("IntersectionObserver" in window)
      new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? go() : v.pause()), { threshold: .15 }).observe(v);
  });
  /* Keterangan bab: mengikuti waktu putar film campaign */
  const cv = $(".camp-banner video"), ct = $("#cbChapText");
  if (cv && ct) {
    const chapters = [[0, "01 — Golden Hour"], [4.3, "02 — Soft Light"], [8.4, "03 — The Pieces"], [12.5, "04 — Comfort in Every Look"], [16.6, "05 — Everyday, Together"], [20.7, "SORAI — Trend. Comfort. Identity."]];
    let cur = -1;
    cv.addEventListener("timeupdate", () => {
      let k = 0; chapters.forEach((c, i) => { if (cv.currentTime >= c[0]) k = i; });
      if (k === cur) return; cur = k;
      ct.classList.add("sw"); setTimeout(() => { ct.textContent = chapters[k][1]; ct.classList.remove("sw"); }, reduced ? 0 : 250);
    });
  }
  const wa = $("#storeWA");
  if (wa) { wa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo SORAI! Saya ingin bertanya tentang kunjungan ke toko.")}`; }
})();
