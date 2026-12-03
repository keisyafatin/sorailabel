/* SORAI — script. Semua fitur membaca dari satu sumber data: `products`. */
'use strict';

/* ===== KONFIGURASI: ganti nomor WhatsApp toko di sini =====
   Format internasional, tanpa "+", spasi, atau 0 di depan. Contoh: 6281234567890 */
const WHATSAPP_NUMBER = "6285803422260";
const CART_KEY = "sorai_cart_v1";
const IMG = "assets/products/";

/* ===== DATA PRODUK (stock: per ukuran, 0 = habis) ===== */
const TOPS = ["S", "M", "L", "XL"];
const products = [
  { id: 1, name: "Blue Star T-Shirt", description: "Cute cartoon design tee with raglan sleeves.", price: 89000, category: "T-Shirts", collection: "Playful Y2K", image: "blue-star-tshirt.jpg", sizes: TOPS, badge: "New Arrival", stock: { S: 5, M: 8, L: 4, XL: 2 } },
  { id: 2, name: "Brown Graphic Long Sleeve", description: "Unique graphic print with sparkle dots.", price: 119000, category: "T-Shirts", collection: "Vintage Chic", image: "brown-graphic-longsleeve.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 3, M: 6, L: 6, XL: 0 } },
  { id: 3, name: "Grey Vintage T-Shirt", description: "Trendy casual tee with vintage graphic.", price: 85000, category: "T-Shirts", collection: "Playful Y2K", image: "grey-vintage-tshirt.jpg", sizes: TOPS, badge: "", stock: { S: 7, M: 7, L: 5, XL: 3 } },
  { id: 4, name: "Blue Ribbon Short Sleeve Shirt", description: "Striped shirt with ribbon detail.", price: 135000, category: "Shirts", collection: "Playful Y2K", image: "blue-ribbon-shirt.jpg", sizes: TOPS, badge: "New Arrival", stock: { S: 4, M: 5, L: 0, XL: 2 } },
  { id: 5, name: "Butter Cream Striped Shirt", description: "Striped shirt with a cute tie.", price: 149000, category: "Shirts", collection: "Vintage Chic", image: "butter-striped-shirt.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 5, M: 9, L: 6, XL: 3 } },
  { id: 6, name: "Navy Classic Polo", description: "Simple and classic style with contrast collar.", price: 110000, category: "Shirts", collection: "Urban Streetwear", image: "navy-classic-polo.jpg", sizes: TOPS, badge: "", stock: { S: 6, M: 6, L: 6, XL: 4 } },
  { id: 7, name: "Vintage Brown Coat", description: "Cozy and stylish coat with high collar.", price: 550000, category: "Coats", collection: "Vintage Chic", image: "vintage-brown-coat.jpg", sizes: ["S", "M", "L"], badge: "Limited", stock: { S: 2, M: 3, L: 1 } },
  { id: 8, name: "Olive Cropped Jacket", description: "Trendy cropped fit in soft olive.", price: 250000, category: "Jackets", collection: "Urban Streetwear", image: "olive-cropped-jacket.jpg", sizes: TOPS, badge: "New Arrival", stock: { S: 4, M: 4, L: 3, XL: 0 } },
  { id: 9, name: "Brown Leather Jacket", description: "Chic belted design with classic lapel.", price: 850000, category: "Jackets", collection: "Vintage Chic", image: "brown-leather-jacket.jpg", sizes: ["S", "M", "L"], badge: "Limited", stock: { S: 1, M: 2, L: 2 } },
  { id: 10, name: "Dark Brown Wide Pants", description: "Stylish wide-leg pants.", price: 199000, category: "Pants", collection: "Casual Minimalist", image: "dark-brown-wide-pants.jpg", sizes: TOPS, badge: "", stock: { S: 5, M: 5, L: 5, XL: 2 } },
  { id: 11, name: "Blue Denim Culottes", description: "Casual denim style with belt.", price: 180000, category: "Denim", collection: "Urban Streetwear", image: "blue-denim-culottes.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 5, L: 4, XL: 0 } },
  { id: 12, name: "Light Grey Wide Jeans", description: "Stylish wide-leg jeans in washed grey.", price: 185000, category: "Denim", collection: "Casual Minimalist", image: "light-grey-wide-jeans.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 6, M: 8, L: 5, XL: 3 } },
  { id: 13, name: "Grey Zip Hoodie", description: "Cozy zip-up style knit.", price: 200000, category: "Knitwear", collection: "Casual Minimalist", image: "grey-zip-hoodie.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 6, L: 4, XL: 2 } },
  { id: 14, name: "Green Plaid Dress", description: "Pretty plaid pattern with asymmetric hem.", price: 350000, category: "Dresses", collection: "Vintage Chic", image: "green-plaid-dress.jpg", sizes: ["S", "M", "L"], badge: "New Arrival", stock: { S: 2, M: 3, L: 2 } },
  { id: 15, name: "Blue Polka-Dot Cardigan", description: "Cute polka-dot design with contrast collar.", price: 180000, category: "Knitwear", collection: "Playful Y2K", image: "blue-polka-cardigan.jpg", sizes: TOPS, badge: "New Arrival", stock: { S: 5, M: 5, L: 3, XL: 2 } }
];

const collections = [
  { name: "Urban Streetwear", text: "Casual street style, relaxed silhouettes, effortless daily outfits.", image: "olive-cropped-jacket.jpg" },
  { name: "Playful Y2K", text: "Fun silhouettes, playful colors, nostalgic styling, and expressive fashion.", image: "blue-star-tshirt.jpg" },
  { name: "Vintage Chic", text: "Classic vintage-inspired pieces with timeless colors and elegant details.", image: "vintage-brown-coat.jpg" },
  { name: "Casual Minimalist", text: "Simple silhouettes, neutral colors, and comfortable everyday essentials.", image: "light-grey-wide-jeans.jpg" }
];
const CATEGORIES = ["All Products", "T-Shirts", "Shirts", "Knitwear", "Jackets", "Coats", "Denim", "Pants", "Skirts", "Dresses"];

/* ===== HELPER ===== */
const $ = (s, el = document) => el.querySelector(s);
const rp = n => "Rp" + n.toLocaleString("id-ID");
const byId = id => products.find(p => p.id === +id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const waLink = msg => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const openWA = msg => window.open(waLink(msg), "_blank", "noopener");
const inStock = (p, s) => (p.stock[s] || 0) > 0;
const available = p => p.sizes.filter(s => inStock(p, s));

/* ===== STATE ===== */
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
cart = cart.filter(i => byId(i.id)); // buang item yang produknya sudah tidak ada
let filter = { category: "All Products", collection: null, badge: null };
const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* storage penuh/diblokir */ } };

/* ===== PRODUK: kartu, filter, tab ===== */

/* ===== ANIMASI SCROLL: kartu & judul muncul saat masuk layar ===== */
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover)").matches;
const cardIO = "IntersectionObserver" in window
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); cardIO.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" })
  : null;
function watch() {
  document.querySelectorAll(".card:not(.in), .rv:not(.in), .sec:not(.in)").forEach(el => cardIO ? cardIO.observe(el) : el.classList.add("in"));
}
/* Efek gambar produk "terbang" ke ikon keranjang saat Add to Cart */
function flyToCart(id) {
  if (reduced) return;
  const src = document.querySelector("#modal:not([hidden]) .m-img img") || document.querySelector(`.card [data-detail="${id}"] img`);
  const dst = document.querySelector("#cartBtn");
  if (!src || !dst) return;
  const a = src.getBoundingClientRect(), b = dst.getBoundingClientRect();
  if (!a.width) return;
  const c = src.cloneNode();
  Object.assign(c.style, { position: "fixed", left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px", zIndex: 200, pointerEvents: "none", objectFit: "contain", background: "#fff", borderRadius: "12px", padding: 0 });
  document.body.appendChild(c);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  c.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(.08)`, opacity: .35 }],
    { duration: 750, easing: "cubic-bezier(.5,0,.8,.4)" }).onfinish = () => c.remove();
}

/* Wishlist: disimpan di localStorage */
let wish = []; try { wish = JSON.parse(localStorage.getItem("sorai_wish_v1")) || []; } catch (e) { wish = []; }
const wished = id => wish.includes(id);
function toggleWish(id, btn) {
  wish = wished(id) ? wish.filter(x => x !== id) : [...wish, id];
  try { localStorage.setItem("sorai_wish_v1", JSON.stringify(wish)); } catch (e) { /* storage diblokir */ }
  document.querySelectorAll(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle("on", wished(id)); b.setAttribute("aria-pressed", wished(id)); });
  toast(wished(id) ? "Disimpan ke wishlist ♥" : "Dihapus dari wishlist");
}
function cardHTML(p, i) {
  const sold = !available(p).length;
  return `<article class="card ${sold ? "sold" : ""}" style="--d:${((i % 4) * 0.09).toFixed(2)}s">
    ${p.badge ? `<span class="tag">${p.badge}</span>` : ""}
    <div class="pic" data-detail="${p.id}"><img src="${IMG + p.image}" alt="${esc(p.name)}" loading="lazy"><span class="peek" aria-hidden="true">Quick View</span></div>
    <button class="wish ${wished(p.id) ? "on" : ""}" data-wish="${p.id}" aria-pressed="${wished(p.id)}" aria-label="Simpan ${esc(p.name)} ke wishlist"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 20s-7-4.400-7-10a4 4 0 017-2.600A4 4 0 0119 10c0 5.600-7 10-7 10z"/></svg></button>
    <span class="cat">${p.category}</span><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
    <div class="price">${rp(p.price)}</div><div class="sizes">Size: ${p.sizes.join(" · ")}</div>
    <div class="actions"><button class="btn ghost" data-detail="${p.id}">Details</button>
    <button class="btn solid" data-quick="${p.id}" ${sold ? "disabled" : ""}>${sold ? "Sold Out" : "Add to Cart"}</button></div></article>`;
}

function renderTabs() {
  const used = CATEGORIES.filter(c => c === "All Products" || products.some(p => p.category === c)); // sembunyikan kategori kosong
  $("#tabs").innerHTML = used.map(c => `<button class="tab ${c === filter.category ? "active" : ""}" role="tab" data-cat="${c}">${c}</button>`).join("");
}

function renderGrid() {
  let list = products.filter(p =>
    (filter.category === "All Products" || p.category === filter.category) &&
    (!filter.collection || p.collection === filter.collection) &&
    (!filter.badge || p.badge === filter.badge));
  const note = [filter.collection && `Style: ${filter.collection}`, filter.badge].filter(Boolean).join(" · ");
  $("#filterNote").innerHTML = note ? `${note} <button data-clear>Reset</button>` : "";
  $("#grid").innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty" style="grid-column:1/-1">Belum ada produk di kategori ini.</p>`;
  watch(); // kartu baru muncul saat masuk layar (animasi berulang setiap filter berubah)
}

function applyFilter(f) { filter = { category: "All Products", collection: null, badge: null, ...f }; renderTabs(); renderGrid(); }

/* ===== MODAL DETAIL ===== */
let sel = { id: null, size: null, qty: 1 };
function openModal(id) {
  const p = byId(id); sel = { id: p.id, size: null, qty: 1 };
  $("#modal").innerHTML = `<button class="m-close" aria-label="Tutup" data-close>✕</button>
    <div class="m-img"><img src="${IMG + p.image}" alt="${esc(p.name)}"></div>
    <div class="m-info"><span class="label">${p.category}${p.badge ? " · " + p.badge : ""}</span>
    <h2 id="mName">${esc(p.name)}</h2><div class="price">${rp(p.price)}</div><p>${esc(p.description)} Koleksi ${p.collection}.</p>
    <h4>Size <a id="guideBtn">Size guide</a></h4>
    <div class="sz" id="sz">${p.sizes.map(s => `<button data-size="${s}" ${inStock(p, s) ? "" : "disabled"} aria-label="Ukuran ${s}">${s}</button>`).join("")}</div>
    <div class="guide" id="guide"><table><tr><th>Size</th><th>Lebar dada</th><th>Panjang</th></tr><tr><td>S</td><td>48 cm</td><td>64 cm</td></tr><tr><td>M</td><td>51 cm</td><td>66 cm</td></tr><tr><td>L</td><td>54 cm</td><td>68 cm</td></tr><tr><td>XL</td><td>57 cm</td><td>70 cm</td></tr></table></div>
    <h4>Quantity</h4><div class="qty"><button data-q="-1" aria-label="Kurangi">−</button><span id="qv">1</span><button data-q="1" aria-label="Tambah">+</button></div>
    <div class="err" id="err" role="alert"></div>
    <div class="m-btns"><button class="btn ghost" id="mAdd">Add to Cart</button><button class="btn solid" id="mBuy">Buy Now</button></div></div>`;
  $("#overlay").hidden = $("#modal").hidden = false;
  requestAnimationFrame(() => { $("#overlay").classList.add("show"); $("#modal").classList.add("show"); });
  document.body.style.overflow = "hidden";
}
function closeModal() {
  $("#overlay").classList.remove("show"); $("#modal").classList.remove("show");
  setTimeout(() => { $("#overlay").hidden = $("#modal").hidden = true; }, 300);
  document.body.style.overflow = "";
}
const needSize = () => { if (!sel.size) { $("#err").textContent = "Pilih ukuran terlebih dahulu."; return true; } return false; };

/* ===== CART ===== */
function addToCart(id, size, qty) {
  const p = byId(id), max = p.stock[size] || 0;
  const ex = cart.find(i => i.id === id && i.size === size);
  const total = Math.min(max, (ex ? ex.qty : 0) + qty); // jangan melebihi stok
  if (ex) ex.qty = total; else cart.push({ id, size, qty: total });
  saveCart(); renderCart(); flyToCart(id);
  toast(total < (ex ? ex.qty : 0) + qty ? `Stok terbatas: maksimal ${max}` : "Added to cart ✓");
}
function renderCart() {
  const count = cart.reduce((a, i) => a + i.qty, 0), total = cart.reduce((a, i) => a + i.qty * byId(i.id).price, 0);
  const b = $("#cartCount"); b.textContent = count; b.classList.add("pop"); setTimeout(() => b.classList.remove("pop"), 250);
  $("#cartTotal").textContent = rp(total); $("#checkout").disabled = !count;
  $("#cartItems").innerHTML = count ? cart.map((i, k) => { const p = byId(i.id); return `<div class="ci">
    <img src="${IMG + p.image}" alt="${esc(p.name)}"><div><h4>${esc(p.name)}</h4><small>Size ${i.size} · ${rp(p.price)}</small>
    <div class="qty"><button data-ci="${k}" data-d="-1" aria-label="Kurangi">−</button><span>${i.qty}</span><button data-ci="${k}" data-d="1" aria-label="Tambah">+</button></div></div>
    <div><b>${rp(p.price * i.qty)}</b><br><button class="rm" data-rm="${k}">Remove</button></div></div>`; }).join("") : `<p class="empty">Keranjangmu masih kosong.</p>`;
}
function toggleCart(open) { const d = $("#drawer"); d.classList.toggle("open", open); d.setAttribute("aria-hidden", !open); document.body.style.overflow = open ? "hidden" : ""; }

/* ===== WHATSAPP ===== */
function buyNowMessage(p, size, qty) {
  return `Halo SORAI! Saya ingin membeli produk berikut:\n\n- Produk: ${p.name}\n- Size: ${size}\n- Quantity: ${qty}\n- Harga: ${rp(p.price)}\n- Subtotal: ${rp(p.price * qty)}\n\nMohon informasi untuk proses pemesanan selanjutnya. Terima kasih!`;
}
function cartMessage() {
  const lines = cart.map((i, k) => { const p = byId(i.id); return `${k + 1}. ${p.name}\n   Size: ${i.size}\n   Qty: ${i.qty}\n   Subtotal: ${rp(p.price * i.qty)}`; }).join("\n\n");
  const total = cart.reduce((a, i) => a + i.qty * byId(i.id).price, 0);
  return `Halo SORAI! Saya ingin melakukan pemesanan:\n\n${lines}\n\nTotal pesanan: ${rp(total)}\n\nMohon konfirmasi ketersediaan produk dan informasi pembayaran serta pengiriman.\n\nTerima kasih!`;
}
const GENERAL_MSG = "Halo SORAI! Saya ingin bertanya tentang produk dan collection yang tersedia.";

/* ===== UI KECIL ===== */
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }
function revealInit() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ===== INIT ===== */
function init() {
  $("#styles").innerHTML = collections.map(c => `<article class="style reveal"><img src="${IMG + c.image}" alt="${c.name}" loading="lazy"><div><h3>${c.name}</h3><p>${c.text}</p><button class="btn ghost" data-col="${c.name}">Explore</button></div></article>`).join("");
  $("#newGrid").innerHTML = products.filter(p => p.badge === "New Arrival").slice(0, 4).map(cardHTML).join("");
  $("#insta").innerHTML = products.filter((_, i) => i % 2 === 0).slice(0, 6).map(p => `<img src="${IMG + p.image}" alt="Styling ${esc(p.name)}" loading="lazy">`).join("");
  document.querySelectorAll(".sec > .label, .sec > h2, .tabs").forEach(el => el.classList.add("rv"));
  renderTabs(); renderGrid(); renderCart(); revealInit(); watch();

  // Efek sorot cahaya yang mengikuti kursor pada kartu (hanya perangkat dengan mouse)
  if (canHover && !reduced) document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(0) + "%");
    c.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(0) + "%");
  }, { passive: true });

  // Progress scroll + tombol kembali ke atas
  const bar = $("#progress"), topBtn = $("#top");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    topBtn.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

  // Satu delegasi klik untuk seluruh halaman
  document.addEventListener("click", e => {
    const t = e.target.closest("button, a, [data-detail]"); if (!t) return;
    const d = t.dataset;
    if (d.wish) toggleWish(+d.wish, t);
    else if (d.cat) applyFilter({ category: d.cat });
    else if (d.col) { applyFilter({ collection: d.col }); $("#shop").scrollIntoView(); }
    else if ("clear" in d) applyFilter({});
    else if (d.filter) { e.preventDefault(); applyFilter({ badge: d.filter }); $("#shop").scrollIntoView(); }
    else if (d.detail) openModal(d.detail);
    else if (d.quick) { const p = byId(d.quick), av = available(p); av.length === 1 ? addToCart(p.id, av[0], 1) : openModal(p.id); if (av.length > 1) toast("Pilih ukuran dulu ya"); }
    else if ("close" in d || t.id === "closeCart") { t.id === "closeCart" ? toggleCart(false) : closeModal(); }
    else if (d.size) { sel.size = d.size; $("#err").textContent = ""; document.querySelectorAll("#sz button").forEach(b => b.classList.toggle("on", b.dataset.size === sel.size)); }
    else if (d.q) { const max = sel.size ? byId(sel.id).stock[sel.size] : 99; sel.qty = Math.min(max, Math.max(1, sel.qty + +d.q)); $("#qv").textContent = sel.qty; }
    else if (t.id === "guideBtn") $("#guide").classList.toggle("open");
    else if (t.id === "mAdd") { if (!needSize()) { addToCart(sel.id, sel.size, sel.qty); closeModal(); } }
    else if (t.id === "mBuy") { if (!needSize()) openWA(buyNowMessage(byId(sel.id), sel.size, sel.qty)); }
    else if (d.ci !== undefined) { const i = cart[d.ci], max = byId(i.id).stock[i.size]; i.qty = Math.min(max, Math.max(1, i.qty + +d.d)); saveCart(); renderCart(); }
    else if (d.rm !== undefined) { cart.splice(d.rm, 1); saveCart(); renderCart(); }
    else if (t.id === "checkout") { if (cart.length) openWA(cartMessage()); }
    else if (t.hasAttribute("data-wa")) { e.preventDefault(); openWA(GENERAL_MSG); }
    else if (t.id === "cartBtn") toggleCart(true);
  });
  $("#overlay").addEventListener("click", closeModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); toggleCart(false); } });
  document.addEventListener("click", e => { if ($("#drawer").classList.contains("open") && !e.target.closest("#drawer, #cartBtn, .toast")) toggleCart(false); }, true);

  // Navbar: bayangan saat scroll + menu mobile
  addEventListener("scroll", () => $("#nav").classList.toggle("shrink", scrollY > 20), { passive: true });
  $("#burger").addEventListener("click", e => { const o = $("#links").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); });
  $("#links").addEventListener("click", () => { $("#links").classList.remove("open"); $("#burger").setAttribute("aria-expanded", false); });
  $("#newsForm").addEventListener("submit", e => { e.preventDefault(); e.target.reset(); toast("Terima kasih sudah subscribe ✓"); });
}
init();

/* Tautan dari halaman lain: ?collection=urban-streetwear (filter style) dan ?product=ID (buka detail) */
(() => {
  const q = new URLSearchParams(location.search);
  const slug = q.get("collection");
  const col = slug && collections.find(c => c.name.toLowerCase().replace(/\s+/g, "-") === slug);
  if (col) { applyFilter({ collection: col.name }); $("#shop").scrollIntoView(); }
  const pid = q.get("product");
  if (pid && byId(pid)) openModal(pid);
})();

/* ===== Video banner: tombol jeda, hormati reduced-motion, hemat baterai saat di luar layar ===== */
(() => {
  const v = document.getElementById("vheroVideo"), btn = document.getElementById("vtoggle");
  if (!v || !btn) return;
  let userPaused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sync = () => {
    btn.setAttribute("aria-pressed", v.paused);
    btn.setAttribute("aria-label", v.paused ? "Putar video banner" : "Jeda video banner");
  };
  if (userPaused) v.pause();
  btn.addEventListener("click", () => {
    if (v.paused) { userPaused = false; v.play().catch(() => {}); }
    else { userPaused = true; v.pause(); }
    sync();
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { if (!userPaused) v.play().catch(() => {}); }
      else v.pause();
      sync();
    }), { threshold: .1 }).observe(v);
  v.addEventListener("error", () => v.remove());   // jika video gagal dimuat, poster jadi latar
  sync();
})();