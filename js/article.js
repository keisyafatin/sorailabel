/* SORAI Journal — script halaman artikel */
'use strict';
const WHATSAPP_NUMBER = "6285803422260"; // format internasional tanpa + / 0 di depan
const $ = (s, el = document) => el.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const nav = $("#nav"), topBtn = $("#top"), links = $("#links"), burger = $("#burger"), bar = $("#rp");
let ticking = false;

/* Scroll: navbar mengecil, tombol ke atas, progres baca */
function onScroll() {
  nav.classList.toggle("shrink", scrollY > 30);
  topBtn.classList.toggle("show", scrollY > 600);
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
}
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

/* Bagikan artikel */
const shareWA = $("#shareWA"), copyBtn = $("#copyLink");
if (shareWA) shareWA.href = `https://wa.me/?text=${encodeURIComponent(document.title + " — " + location.href)}`;
if (copyBtn) copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(location.href); copyBtn.textContent = "Tersalin ✓"; }
  catch (e) { copyBtn.textContent = "Salin manual dari address bar"; }
  setTimeout(() => (copyBtn.textContent = "Salin tautan"), 2200);
});
