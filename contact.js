/* SORAI Contact — script */
'use strict';

/* ===== KONFIGURASI: ubah kontak di sini (dan di contact.html) ===== */
const CONTACT = {
  email: "hello.sorai@gmail.com",
  whatsapp: "6285803422260",           // format internasional tanpa + / 0 di depan
  instagram: "https://instagram.com/soraiofficial"
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const waURL = text => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

const nav = $("#nav"), topBtn = $("#top"), links = $("#links"), burger = $("#burger");
const parallax = $$("[data-speed]");
let ticking = false;

/* Scroll: navbar mengecil, back-to-top, parallax ringan */
function onScroll() {
  nav.classList.toggle("shrink", scrollY > 30);
  topBtn.classList.toggle("show", scrollY > 600);
  if (reduced) return;
  parallax.forEach(img => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    img.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) * +img.dataset.speed).toFixed(1)}px)`;
  });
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

/* Link kontak & tombol WhatsApp melayang */
$("#emailLink").href = `mailto:${CONTACT.email}`;
$("#waLink").href = `https://wa.me/${CONTACT.whatsapp}`;
$("#igLink").href = CONTACT.instagram;
const wa = $("#wa");
wa.href = waURL("Halo SORAI! Saya ingin bertanya mengenai brand dan produk yang tersedia.");
wa.target = "_blank"; wa.rel = "noopener";

/* Sorot baris jam operasional untuk hari ini (0 = Minggu) */
const today = new Date().getDay();
$$("#hours div").forEach(d => d.classList.toggle("today", d.dataset.d.split(",").includes(String(today))));

/* ===== FORM: validasi, lalu kirim lewat email / WhatsApp (tanpa backend) ===== */
const form = $("#form"), ok = $("#ok");
const rules = {
  name: v => v.trim().length >= 2 ? "" : "Mohon isi nama Anda.",
  email: v => !v.trim() ? "Mohon isi email Anda." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Format email belum valid, contoh: nama@email.com.",
  message: v => v.trim().length >= 10 ? "" : "Pesan terlalu singkat (minimal 10 karakter)."
};
function check(id) {
  const el = $("#" + id), msg = rules[id](el.value), box = el.closest(".f");
  $("#e-" + id).textContent = msg;
  el.setAttribute("aria-invalid", !!msg);
  if (msg) { box.classList.remove("bad"); void box.offsetWidth; box.classList.add("bad"); } else box.classList.remove("bad"); // restart animasi error
  return !msg;
}
Object.keys(rules).forEach(id => {
  $("#" + id).addEventListener("blur", () => { if ($("#" + id).value) check(id); });
  $("#" + id).addEventListener("input", () => { if ($("#" + id).closest(".f").classList.contains("bad")) check(id); });
});
function valid() {
  const results = Object.keys(rules).map(check);          // cek semua agar semua error tampil
  const firstBad = Object.keys(rules).find(id => $("#" + id).closest(".f").classList.contains("bad"));
  if (firstBad) $("#" + firstBad).focus();
  return results.every(Boolean);
}
const data = () => ({ name: $("#name").value.trim(), email: $("#email").value.trim(), subject: $("#subject").value.trim() || "General inquiry", message: $("#message").value.trim() });
function success(text) {
  ok.hidden = false; ok.textContent = text;
  form.reset(); $$(".f").forEach(f => f.classList.remove("bad"));
}

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!valid()) return;
  const d = data();
  const body = `Nama: ${d.name}\r\nEmail: ${d.email}\r\nSubject: ${d.subject}\r\n\r\n${d.message}`;
  location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("[SORAI] " + d.subject)}&body=${encodeURIComponent(body)}`;
  success("Aplikasi email Anda seharusnya terbuka dengan pesan yang sudah terisi. Tekan kirim di sana untuk menyelesaikan. Jika tidak terbuka, tulis langsung ke " + CONTACT.email + ".");
});
$("#viaWA").addEventListener("click", () => {
  if (!valid()) return;
  const d = data();
  window.open(waURL(`Halo SORAI!\n\nNama: ${d.name}\nEmail: ${d.email}\nSubject: ${d.subject}\nMessage: ${d.message}`), "_blank", "noopener");
  success("WhatsApp dibuka dengan pesan yang sudah terisi. Tekan kirim di WhatsApp untuk menyelesaikan.");
});

/* Scroll reveal */
const items = $$(".reveal");
if (!("IntersectionObserver" in window)) items.forEach(el => el.classList.add("in"));
else {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  items.forEach(el => io.observe(el));
}
