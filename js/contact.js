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

/* ===== FORM: jenis pesan + opsi keluhan, validasi, lalu kirim lewat email / WhatsApp (tanpa backend) ===== */
const form = $("#form"), ok = $("#ok"), cmp = $("#cmp");
const rules = {
  name: v => v.trim().length >= 2 ? "" : "Mohon isi nama Anda.",
  email: v => !v.trim() ? "Mohon isi email Anda." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Format email belum valid, contoh: nama@email.com.",
  wa: v => !v.trim() || v.replace(/\D/g, "").length >= 9 ? "" : "Nomor WhatsApp belum valid (minimal 9 digit).",   // opsional
  message: v => v.trim().length >= 10 ? "" : "Pesan terlalu singkat (minimal 10 karakter)."
};
const radioVal = n => (form.querySelector(`input[name="${n}"]:checked`) || {}).value || "";

function check(id) {
  const el = $("#" + id), msg = rules[id](el.value), box = el.closest(".f");
  $("#e-" + id).textContent = msg;
  el.setAttribute("aria-invalid", !!msg);
  if (msg) { box.classList.remove("bad"); void box.offsetWidth; box.classList.add("bad"); } else box.classList.remove("bad");   // restart animasi error
  return !msg;
}
Object.keys(rules).forEach(id => {
  $("#" + id).addEventListener("blur", () => { if ($("#" + id).value) check(id); });
  $("#" + id).addEventListener("input", () => { if ($("#" + id).closest(".f").classList.contains("bad")) check(id); });
});

/* Daftar "Produk yang dikeluhkan": dibuat otomatis dari daftar di bawah (1 baris = 1 produk dijual).
   Tambah produk baru  -> tambahkan satu baris  ["Nama Produk", "nama-file.jpg"],  (file ada di assets/products/)
   Hapus produk        -> hapus barisnya. Jumlah pilihan di form selalu sama dengan isi daftar ini. */
const PRODUCTS = [
  ["Blue Star T-Shirt", "blue-star-tshirt.jpg"],
  ["Brown Graphic Long Sleeve", "brown-graphic-longsleeve.jpg"],
  ["Grey Vintage T-Shirt", "grey-vintage-tshirt.jpg"],
  ["Blue Ribbon Short Sleeve Shirt", "blue-ribbon-shirt.jpg"],
  ["Butter Cream Striped Shirt", "butter-striped-shirt.jpg"],
  ["Navy Classic Polo", "navy-classic-polo.jpg"],
  ["Vintage Brown Coat", "vintage-brown-coat.jpg"],
  ["Olive Cropped Jacket", "olive-cropped-jacket.jpg"],
  ["Brown Leather Jacket", "brown-leather-jacket.jpg"],
  ["Dark Brown Wide Pants", "dark-brown-wide-pants.jpg"],
  ["Blue Denim Culottes", "blue-denim-culottes.jpg"],
  ["Light Grey Wide Jeans", "light-grey-wide-jeans.jpg"],
  ["Grey Zip Hoodie", "grey-zip-hoodie.jpg"],
  ["Green Plaid Dress", "green-plaid-dress.jpg"],
  ["Blue Polka-Dot Cardigan", "blue-polka-cardigan.jpg"],
  ["Angel Cat Washed Tee", "angel-cat-washed-tee.jpg"],
  ["Lime Striped Cat Tee", "lime-striped-cat-tee.jpg"],
  ["Cat Circle Washed Tee", "cat-circle-washed-tee.jpg"],
  ["Raspberry Layered Tee", "raspberry-layered-tee.jpg"],
  ["Apple Stripe Layered Tee", "apple-stripe-layered-tee.jpg"],
  ["Good Luck Puppy Layered Tee", "good-luck-puppy-layered-tee.jpg"],
  ["Birdhouse Embroidered Check Shirt", "birdhouse-embroidered-check-shirt.jpg"],
  ["Green Plaid Mandarin Shirt", "green-plaid-mandarin-shirt.jpg"],
  ["Navy Gingham Trim Shirt", "navy-gingham-trim-shirt.jpg"],
  ["Pink Gingham Kitty Shirt", "pink-gingham-kitty-shirt.jpg"],
  ["Navy Camp Collar Shirt", "navy-camp-collar-shirt.jpg"],
  ["Cat Frame Striped Shirt", "cat-frame-striped-shirt.jpg"],
  ["Navy Half-Zip Knit Sweater", "navy-half-zip-knit-sweater.jpg"],
  ["Pink Floral Cropped Cardigan", "pink-floral-cropped-cardigan.jpg"],
  ["Cocoa Half-Zip Sweater", "cocoa-half-zip-sweater.jpg"],
  ["Oatmeal Abstract Sleeve Sweater", "oatmeal-abstract-sleeve-sweater.jpg"],
  ["Butter Striped Polo Sweater", "butter-striped-polo-sweater.jpg"],
  ["Navy Fair Isle Cardigan", "navy-fair-isle-cardigan.jpg"],
  ["Ivory Textured Trucker Jacket", "ivory-textured-trucker-jacket.jpg"],
  ["Shearling Collar Leather Jacket", "shearling-collar-leather-jacket.jpg"],
  ["Brown Plaid Bomber Jacket", "brown-plaid-bomber-jacket.jpg"],
  ["Cocoa Rib-Collar Bomber", "cocoa-rib-collar-bomber.jpg"],
  ["Burgundy Leather Zip Jacket", "burgundy-leather-zip-jacket.jpg"],
  ["Camel Suede Button Jacket", "camel-suede-button-jacket.jpg"],
  ["Rose Suede Bomber Jacket", "rose-suede-bomber-jacket.jpg"],
  ["Olive Houndstooth Short Coat", "olive-houndstooth-short-coat.jpg"],
  ["Burgundy Toggle Shearling Coat", "burgundy-toggle-shearling-coat.jpg"],
  ["Red Plaid Funnel Coat", "red-plaid-funnel-coat.jpg"],
  ["Oatmeal Wool Funnel Coat", "oatmeal-wool-funnel-coat.jpg"],
  ["Brown Houndstooth Long Coat", "brown-houndstooth-long-coat.jpg"],
  ["Olive Belted Trench Coat", "olive-belted-trench-coat.jpg"],
  ["Blush Bouclé Pea Coat", "blush-boucle-pea-coat.jpg"],
  ["Charcoal Belted Coat", "charcoal-belted-coat.jpg"],
  ["Indigo Wrap Denim Skirt", "indigo-wrap-denim-skirt.jpg"],
  ["Patch Pocket Flare Jeans", "patch-pocket-flare-jeans.jpg"],
  ["Brown Button Mini Skirt", "brown-button-mini-skirt.jpg"],
  ["Paneled Flare Denim Skirt", "paneled-flare-denim-skirt.jpg"],
  ["Starry Night Wide Jeans", "starry-night-wide-jeans.jpg"],
  ["Espresso Wide-Leg Jeans", "espresso-wide-leg-jeans.jpg"],
  ["Seamed Wide-Leg Jeans", "seamed-wide-leg-jeans.jpg"],
  ["Pinstripe Pleated Wide Pants", "pinstripe-pleated-wide-pants.jpg"],
  ["Starry Parachute Pants", "starry-parachute-pants.jpg"],
  ["Watercolor Wide-Leg Pants", "watercolor-wide-leg-pants.jpg"],
  ["Polka Dot Wide Pants", "polka-dot-wide-pants.jpg"],
  ["Cream Panel Lounge Pants", "cream-panel-lounge-pants.jpg"],
  ["Charcoal Wrap Trousers", "charcoal-wrap-trousers.jpg"],
  ["Brown Cargo Plaid Cuff Pants", "brown-cargo-plaid-cuff-pants.jpg"],
  ["Doodle Patchwork Pants", "doodle-patchwork-pants.jpg"],
  ["Plaid Organza Drop-Waist Dress", "plaid-organza-drop-waist-dress.jpg"],
  ["Ivory Embroidered Bustier Dress", "ivory-embroidered-bustier-dress.jpg"],
  ["Rose Jacquard Midi Dress", "rose-jacquard-midi-dress.jpg"],
  ["Yellow Blossom Qipao Dress", "yellow-blossom-qipao-dress.jpg"],
  ["Cocoa Polka Bow Dress", "cocoa-polka-bow-dress.jpg"],
  ["Sky Floral Ruffle Dress", "sky-floral-ruffle-dress.jpg"],
  ["Cream Sash Chiffon Dress", "cream-sash-chiffon-dress.jpg"],
  ["Pink Floral Organza Dress", "pink-floral-organza-dress.jpg"],
  ["Quilted Tie-Front Jacket", "quilted-tie-front-jacket.jpg"],
  ["Blue Stripe Ruffle Blouse", "blue-stripe-ruffle-blouse.jpg"],
  ["Cocoa Scarf Collar Jacket", "cocoa-scarf-collar-jacket.jpg"],
  ["Gingham Patchwork Vest", "gingham-patchwork-vest.jpg"],
  ["Blush Floral Ruffle Dress", "blush-floral-ruffle-dress.jpg"],
  ["Lily Embroidered Wrap Blouse", "lily-embroidered-wrap-blouse.jpg"],
  ["Garden Pleated Sleeveless Top", "garden-pleated-sleeveless-top.jpg"],
  ["Khaki Picnic Wide Pants", "khaki-picnic-wide-pants.jpg"],
  ["Cream Swing Embroidered Blouse", "cream-swing-embroidered-blouse.jpg"],
  ["Olive Collared Cardigan", "olive-collared-cardigan.jpg"],
  ["Cable Knit Denim Collar Sweater", "cable-knit-denim-collar-sweater.jpg"],
  ["Butterfly Wide-Leg Jeans", "butterfly-wide-leg-jeans.jpg"],
];
const escA = t => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
$("#pick").innerHTML = PRODUCTS.map(([n, f]) => `<label class="pk"><input type="radio" name="product" value="${escA(n)}"><span class="pk-img"><img src="assets/products/${escA(f)}" alt="" loading="lazy"><i class="pk-ck" aria-hidden="true">✓</i></span><span class="pk-n">${escA(n)}</span></label>`).join("");

/* Pilihan produk bergambar: tekan lagi untuk membatalkan pilihan */
let prevProduct = "";
form.addEventListener("pointerdown", e => { if (e.target.closest(".pk")) prevProduct = radioVal("product"); });
form.addEventListener("click", e => {
  const pk = e.target.closest(".pk"); if (!pk) return;
  const input = pk.querySelector("input");
  if (prevProduct && prevProduct === input.value) { prevProduct = ""; setTimeout(() => { input.checked = false; }, 0); }   // setelah klik selesai diproses browser
});

/* Kelompok pilihan (chip) dan centang */
function groupErr(id, msg) {
  const g = $("#g-" + id); if (!g) return true;
  $("#e-" + id).textContent = msg; g.classList.toggle("bad", !!msg);
  if (msg) { g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake"); }
  return !msg;
}
function toggleCmp() {                                   // panel keluhan hanya terbuka jika jenis pesan = Keluhan
  const open = radioVal("type") === "Keluhan";
  cmp.classList.toggle("open", open); cmp.toggleAttribute("inert", !open); cmp.setAttribute("aria-hidden", !open);
}
form.addEventListener("change", e => {
  const n = e.target.name;
  if (n === "type") { toggleCmp(); groupErr("type", ""); if (radioVal("type") !== "Keluhan") groupErr("category", ""); }
  if (n === "category") groupErr("category", "");
  if (n === "agree") groupErr("agree", "");
});

function valid() {
  const res = Object.keys(rules).map(check);              // cek semua agar semua error tampil
  const t = groupErr("type", radioVal("type") ? "" : "Pilih jenis pesan Anda.");
  const c = radioVal("type") === "Keluhan" ? groupErr("category", radioVal("category") ? "" : "Pilih jenis keluhan Anda.") : true;
  const a = groupErr("agree", $("#agree").checked ? "" : "Centang persetujuan untuk melanjutkan.");
  const all = [...res, t, c, a].every(Boolean);
  if (!all) { const first = form.querySelector(".bad"); if (first) (first.querySelector("input,textarea,select") || first).focus(); }
  return all;
}

const data = () => {
  const d = { name: $("#name").value.trim(), email: $("#email").value.trim(), wa: $("#wa").value.trim(), order: $("#order").value.trim(),
    type: radioVal("type"), via: radioVal("via") || "Email", subject: $("#subject").value.trim(), message: $("#message").value.trim(),
    cat: "", product: "", date: "", hope: "" };
  if (d.type === "Keluhan") { d.cat = radioVal("category"); d.product = radioVal("product"); d.date = $("#date").value.split("-").reverse().join("/"); d.hope = radioVal("hope"); }
  d.subject = d.subject || (d.type === "Keluhan" ? `Keluhan: ${d.cat}` : d.type);
  return d;
};
const summary = (d, sep) => [["Nama", d.name], ["Email", d.email], ["WhatsApp", d.wa], ["Jenis pesan", d.type], ["Jenis keluhan", d.cat], ["Produk", d.product],
  ["Nomor pesanan", d.order], ["Tanggal pembelian", d.date], ["Harapan penyelesaian", d.hope], ["Dihubungi lewat", d.via], ["Subject", d.subject]]
  .filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join(sep);

/* ===== KIRIM: email / WhatsApp ===== */
function success(text) {
  ok.hidden = false; ok.textContent = text;
  form.reset(); toggleCmp(); $$(".f,.grp").forEach(f => f.classList.remove("bad")); $$("#form .err").forEach(e => e.textContent = "");
}
async function deliver(kind) {                            // kind: "email" | "wa"
  if (!valid()) return;
  const d = data();
  const sepMail = "\r\n", sepWA = "\n", sep = kind === "email" ? sepMail : sepWA;
  let text = summary(d, sep) + sep + sep + "Pesan:" + sep + d.message;

  if (kind === "email") {
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("[SORAI] " + d.subject)}&body=${encodeURIComponent(text)}`;
    success("Aplikasi email Anda seharusnya terbuka dengan pesan yang sudah terisi. Tekan kirim di sana untuk menyelesaikan. Jika tidak terbuka, tulis langsung ke " + CONTACT.email + ".");
  } else {
    window.open(waURL("Halo SORAI!\n\n" + text), "_blank", "noopener");
    success("WhatsApp dibuka dengan pesan yang sudah terisi. Tekan kirim di WhatsApp untuk menyelesaikan.");
  }
}
form.addEventListener("submit", e => { e.preventDefault(); deliver("email"); });
$("#viaWA").addEventListener("click", () => deliver("wa"));

/* Scroll reveal */
const items = $$(".reveal");
if (!("IntersectionObserver" in window)) items.forEach(el => el.classList.add("in"));
else {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  items.forEach(el => io.observe(el));
}
