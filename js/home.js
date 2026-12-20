/* SORAI Home — script. Link, data koleksi/produk/review mudah diubah di bagian KONFIGURASI. */
'use strict';

/* ===== KONFIGURASI ===== */
const WHATSAPP_NUMBER = "6285803422260"; // format internasional tanpa + / 0 di depan
const SHOP_URL = "collection.html";            // halaman Shop; filter style lewat ?collection=
const IMG = "assets/";

const collections = [
  { name: "Urban Streetwear", text: "Everyday street style with relaxed silhouettes and effortless attitude.", image: "collections/urban-streetwear.jpg", link: `${SHOP_URL}?collection=urban-streetwear` },
  { name: "Playful Y2K", text: "Playful pieces inspired by nostalgia, expressive details, and fun styling.", image: "collections/playful-y2k.jpg", link: `${SHOP_URL}?collection=playful-y2k` },
  { name: "Vintage Chic", text: "Timeless silhouettes, vintage details, and a little touch of nostalgia.", image: "collections/vintage-chic.jpg", link: `${SHOP_URL}?collection=vintage-chic` },
  { name: "Casual Minimalist", text: "Simple essentials, versatile pieces, and comfort in every look.", image: "collections/casual-minimalist.jpg", link: `${SHOP_URL}?collection=casual-minimalist` }
];

// Gambar di assets/products/. Ukuran foto bebas: kotak gambar otomatis berasio 4:5.
// Opsional per produk:  fit: "contain" (seluruh produk terlihat, default) atau "cover" (penuh, bagian tepi bisa terpotong)
//                       pos: posisi fokus untuk "cover", contoh "center top"
const newArrivals = [
  { id: 77, name: "Blush Floral Ruffle Dress", category: "Dresses", price: 399000, image: "blush-floral-ruffle-dress.jpg", badge: "Best Seller" },
  { id: 78, name: "Lily Embroidered Wrap Blouse", category: "Shirts", price: 219000, image: "lily-embroidered-wrap-blouse.jpg", badge: "" },
  { id: 79, name: "Garden Pleated Sleeveless Top", category: "Shirts", price: 169000, image: "garden-pleated-sleeveless-top.jpg", badge: "" },
  { id: 80, name: "Khaki Picnic Wide Pants", category: "Pants", price: 239000, image: "khaki-picnic-wide-pants.jpg", badge: "" },
  { id: 81, name: "Cream Swing Embroidered Blouse", category: "Shirts", price: 189000, image: "cream-swing-embroidered-blouse.jpg", badge: "Best Seller" },
  { id: 82, name: "Olive Collared Cardigan", category: "Knitwear", price: 269000, image: "olive-collared-cardigan.jpg", badge: "" },
  { id: 83, name: "Cable Knit Denim Collar Sweater", category: "Knitwear", price: 289000, image: "cable-knit-denim-collar-sweater.jpg", badge: "Best Seller" },
  { id: 84, name: "Butterfly Wide-Leg Jeans", category: "Denim", price: 249000, image: "butterfly-wide-leg-jeans.jpg", badge: "" }
];

// Review contoh — ganti dengan ulasan pelanggan asli
const reviews = [
  { name: "Alya M.", item: "Vintage Brown Coat", text: "Love the fit and the color! It's even prettier in person. Definitely one of my favorite everyday pieces." },
  { name: "Naya", item: "Blue Ribbon Shirt", text: "Super comfy and easy to style. I can wear it for casual days or dress it up a little." },
  { name: "Clara P.", item: "Playful Y2K Collection", text: "Such a cute design! The details make the outfit feel unique without being too much." },
  { name: "Dinda", item: "Casual Minimalist Collection", text: "Love the quality and the overall vibe. The clothes feel very SORAI, simple but still have character." },
  { name: "Michelle", item: "Vintage Chic Collection", text: "Really love the vintage style. It looks even better when styled with jeans." },
  { name: "Rara", item: "Urban Streetwear Collection", text: "My new go-to outfit! Comfortable, cute, and easy to mix and match." },
  { name: "Kezia", item: "New Arrival", text: "The packaging was cute and the outfit is exactly what I was looking for." },
  { name: "Tasha", item: "SORAI Collection", text: "Love how the pieces can be styled in so many different ways. Definitely worth it!" },
  { name: "Putri A.", item: "Olive Cropped Jacket", text: "The cropped fit is perfect with high-waisted jeans. Got so many compliments already." },
  { name: "Bella", item: "Blue Polka-Dot Cardigan", text: "So soft and the polka dots are adorable. Matches almost everything in my closet." }
];

/* ===== HELPER ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rp = n => "Rp" + n.toLocaleString("id-ID");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== RENDER ===== */
function render() {
  $("#collGrid").innerHTML = collections.map((c, i) => `
    <a class="cc reveal" style="--d:${i * .12}s" href="${c.link}" aria-label="Explore ${esc(c.name)}">
      <img src="${IMG + c.image}" alt="${esc(c.name)}" loading="lazy"><span class="n">0${i + 1}</span>
      <div class="in"><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p><span class="go">Explore <i>→</i></span></div></a>`).join("");

  $("#arrTrack").innerHTML = newArrivals.map(p => `
    <a class="pc" href="${SHOP_URL}?product=${p.id}" draggable="false" aria-label="${esc(p.name)}, ${rp(p.price)}">
      ${p.badge ? `<span class="tag">${p.badge}</span>` : ""}
      <div class="pic"><img src="${IMG}products/${p.image}" alt="${esc(p.name)}" loading="lazy" draggable="false" style="--fit:${p.fit || 'contain'};--pos:${p.pos || 'center'}"></div>
      <small>${p.category}</small><h3>${esc(p.name)}</h3>
      <div class="row"><b>${rp(p.price)}</b><span class="more">Details →</span></div></a>`).join("");

  $("#rTrack").innerHTML = reviews.map((r, i) => `
    <article class="rc" role="group" aria-roledescription="slide" aria-label="Review ${i + 1} dari ${reviews.length}"><div>
      <span class="q" aria-hidden="true">“</span><div class="stars" aria-label="Rating 5 dari 5">★★★★★</div>
      <p>“${esc(r.text)}”</p>
      <div class="who"><span class="av" aria-hidden="true">${esc(r.name[0])}</span><div><b>${esc(r.name)}</b><span>Purchased: ${esc(r.item)}</span></div></div></div></article>`).join("");
}

/* ===== REVIEW CAROUSEL: arrows, dots, swipe, auto-slide ===== */
function reviewCarousel() {
  const view = $("#rView"), track = $("#rTrack"), cards = $$(".rc", track), dots = $("#rDots");
  let idx = 0, timer = null, paused = false, startX = 0, dx = 0, dragging = false;
  const perView = () => innerWidth > 1000 ? 3 : innerWidth > 820 ? 2 : 1;
  const maxIdx = () => cards.length - perView();

  function buildDots() {
    dots.innerHTML = Array.from({ length: maxIdx() + 1 }, (_, i) => `<button role="tab" aria-label="Slide ${i + 1}" data-i="${i}"></button>`).join("");
  }
  function go(i, instant) {
    idx = i > maxIdx() ? 0 : i < 0 ? maxIdx() : i; // berputar
    track.style.transition = instant ? "none" : "";
    track.style.transform = `translateX(${-idx * cards[0].offsetWidth}px)`;
    cards.forEach((c, k) => c.classList.toggle("on", k >= idx && k < idx + perView()));
    $$("button", dots).forEach((d, k) => { d.classList.toggle("on", k === idx); d.setAttribute("aria-selected", k === idx); });
  }
  const stop = () => clearInterval(timer);
  const play = () => { stop(); if (!reduced && !paused) timer = setInterval(() => go(idx + 1), 6000); };
  const restart = () => { stop(); setTimeout(() => play(), 4000); }; // jeda setelah interaksi manual

  $("#rPrev").onclick = () => { go(idx - 1); restart(); };
  $("#rNext").onclick = () => { go(idx + 1); restart(); };
  dots.onclick = e => { const b = e.target.closest("button"); if (b) { go(+b.dataset.i); restart(); } };
  $("#reviews").addEventListener("mouseenter", () => { paused = true; stop(); });
  $("#reviews").addEventListener("mouseleave", () => { paused = false; play(); });
  $("#reviews").addEventListener("focusin", () => { paused = true; stop(); });
  $("#reviews").addEventListener("focusout", () => { paused = false; play(); });
  $("#reviews").addEventListener("keydown", e => { if (e.key === "ArrowRight") $("#rNext").click(); if (e.key === "ArrowLeft") $("#rPrev").click(); });

  // Swipe/drag (touch + mouse) lewat pointer events; touch-action:pan-y menjaga scroll halaman
  view.addEventListener("pointerdown", e => { dragging = true; startX = e.clientX; dx = 0; stop(); track.style.transition = "none"; });
  view.addEventListener("pointermove", e => {
    if (!dragging) return; dx = e.clientX - startX;
    track.style.transform = `translateX(${-idx * cards[0].offsetWidth + dx}px)`;
  });
  const end = () => { if (!dragging) return; dragging = false; const th = 50; go(dx < -th ? idx + 1 : dx > th ? idx - 1 : idx); restart(); };
  view.addEventListener("pointerup", end); view.addEventListener("pointercancel", end); view.addEventListener("pointerleave", end);

  let pv = perView();
  addEventListener("resize", () => { if (perView() !== pv) { pv = perView(); buildDots(); } go(Math.min(idx, maxIdx()), true); });
  buildDots(); go(0, true); play();
}

/* ===== NEW ARRIVALS: arrows + drag scroll ===== */
function arrivals() {
  const t = $("#arrTrack");
  $$(".ar").forEach(b => b.addEventListener("click", () => {
    const step = $(".pc", t).offsetWidth + 19;
    t.scrollBy({ left: +b.dataset.dir * step, behavior: reduced ? "auto" : "smooth" });
  }));
  let down = false, sx = 0, sl = 0, moved = false;
  t.addEventListener("mousedown", e => { down = true; moved = false; sx = e.pageX; sl = t.scrollLeft; });
  addEventListener("mouseup", () => { down = false; t.classList.remove("drag"); });
  t.addEventListener("mousemove", e => { if (!down) return; const d = e.pageX - sx; if (Math.abs(d) > 5) { moved = true; t.classList.add("drag"); } t.scrollLeft = sl - d; });
  t.addEventListener("click", e => { if (moved) { e.preventDefault(); moved = false; } }, true); // cegah klik setelah drag
}

/* ===== NAV, PARALLAX, REVEAL, BACK-TO-TOP ===== */
function ui() {
  const nav = $("#nav"), bg = $("#heroBg"), top = $("#top"), links = $("#links"), burger = $("#burger");
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      nav.classList.toggle("shrink", y > 30); top.classList.toggle("show", y > 600);
      if (!reduced && y < innerHeight) bg.style.transform = `translateY(${y * .18}px)`; // parallax ringan
      tick = false;
    });
  }, { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });

  burger.onclick = () => { const o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Tutup menu" : "Buka menu"); };
  links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
  addEventListener("keydown", e => { if (e.key === "Escape") links.classList.remove("open"); });

  const hw = $("#homeWA"); if (hw) hw.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo SORAI! Saya ingin bertanya tentang kunjungan ke toko dan produk yang tersedia.")}`;
  $("#wa").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo SORAI! Saya ingin bertanya tentang produk dan collection yang tersedia.")}`;
  $("#wa").target = "_blank"; $("#wa").rel = "noopener";

  // Scroll reveal (dengan fallback jika IntersectionObserver tidak ada)
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) return items.forEach(e => e.classList.add("in"));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  items.forEach(e => io.observe(e));
}

/* ===== Strip keunggulan (Timeless Style dst.): tab interaktif + auto-rotate ===== */
function traits() {
  const box = $(".traits"), tabs = $$(".tr"), text = $("#trText");
  const copy = ["Pieces that never go out of season.", "Fabrics and finishes chosen to last.", "Soft, easy fits for all-day moments.", "Designed and crafted with local pride."];
  const DUR = 3600; let i = 0, timer = null;
  box.style.setProperty("--dur", DUR + "ms");
  function set(n, first) {
    i = n;
    tabs.forEach((t, k) => { const on = k === n; t.classList.remove("on"); void t.offsetWidth; t.classList.toggle("on", on); t.setAttribute("aria-selected", on); });
    const r = tabs[n].getBoundingClientRect(), b = box.getBoundingClientRect();
    box.style.setProperty("--gx", (r.left - b.left + r.width / 2 - 210) + "px");   // cahaya mengikuti tab aktif
    if (first) { text.textContent = copy[n]; return; }
    text.classList.add("swap"); setTimeout(() => { text.textContent = copy[n]; text.classList.remove("swap"); }, 300);
  }
  const play = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => set((i + 1) % tabs.length), DUR); };
  tabs.forEach((t, k) => { t.addEventListener("click", () => { set(k); play(); }); t.addEventListener("mouseenter", () => { set(k); clearInterval(timer); box.classList.add("paused"); }); });
  box.addEventListener("mouseleave", () => { box.classList.remove("paused"); play(); });
  set(0, true); play();
  addEventListener("resize", () => set(i, true));
}

/* ===== Efek tambahan: progress scroll, pergerakan foto koleksi, progress carousel ===== */
function extras() {
  const bar = $("#progress");
  const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
  addEventListener("scroll", upd, { passive: true }); upd();

  if (matchMedia("(hover:hover)").matches && !reduced)
    $$(".cc").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--tx", ((e.clientX - r.left) / r.width - .5) * -16 + "px");
        card.style.setProperty("--ty", ((e.clientY - r.top) / r.height - .5) * -16 + "px");
      });
      card.addEventListener("mouseleave", () => { card.style.setProperty("--tx", "0px"); card.style.setProperty("--ty", "0px"); });
    });

  const t = $("#arrTrack"), p = $("#arProg");
  const prog = () => { p.style.width = Math.min(100, (t.scrollLeft + t.clientWidth) / t.scrollWidth * 100) + "%"; };
  t.addEventListener("scroll", prog, { passive: true }); addEventListener("resize", prog); prog();
}

render(); ui(); arrivals(); reviewCarousel(); traits(); extras();
