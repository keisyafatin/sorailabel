/* SORAI — script. Semua fitur membaca dari satu sumber data: `products`. */
'use strict';

/* ===== KONFIGURASI: ganti nomor WhatsApp toko di sini =====
   Format internasional, tanpa "+", spasi, atau 0 di depan. Contoh: 6281234567890 */
const WHATSAPP_NUMBER = "6285803422260";
const CART_KEY = "sorai_cart_v1";
const IMG = "assets/products/";

/* ===== DATA PRODUK (stock: per ukuran, 0 = habis) =====
   CARA MENAMBAH / MENGGANTI GAMBAR PRODUK
   1. Taruh file foto di folder  assets/products/
   2. Di produk yang diinginkan:
        image:  "nama-foto-utama.jpg"                      -> foto UTAMA (tampil di card, wajib)
        images: ["foto-2.jpg", "foto-3.jpg", "foto-4.jpg"]  -> foto TAMBAHAN (opsional, jumlah bebas)
   Kalau "images" ada isinya, card otomatis punya tombol ‹ › + titik penanda,
   dan popup detail punya deretan thumbnail. Kalau tidak ada, tampilannya sama seperti sebelumnya.
   Contoh:
     { id: 1, name: "Blue Star T-Shirt", ..., image: "blue-star-tshirt.jpg", images: ["blue-star-tshirt-back.jpg", "blue-star-tshirt-detail.jpg"], ... }
   Nama file harus persis sama (huruf besar/kecil & spasi dihitung). Disarankan tanpa spasi, mis. "kaos-biru-2.jpg". */
const TOPS = ["S", "M", "L", "XL"];
const products = [
  { id: 1, name: "Blue Star T-Shirt", description: "Cute cartoon design tee with raglan sleeves.", price: 89000, category: "T-Shirts", collection: "Playful Y2K", image: "blue-star-tshirt.jpg", sizes: TOPS, badge: "", stock: { S: 5, M: 8, L: 4, XL: 2 } },
  { id: 2, name: "Brown Graphic Long Sleeve", description: "Unique graphic print with sparkle dots.", price: 119000, category: "T-Shirts", collection: "Vintage Chic", image: "brown-graphic-longsleeve.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 3, M: 6, L: 6, XL: 0 } },
  { id: 3, name: "Grey Vintage T-Shirt", description: "Trendy casual tee with vintage graphic.", price: 85000, category: "T-Shirts", collection: "Playful Y2K", image: "grey-vintage-tshirt.jpg", sizes: TOPS, badge: "", stock: { S: 7, M: 7, L: 5, XL: 3 } },
  { id: 4, name: "Blue Ribbon Short Sleeve Shirt", description: "Striped shirt with ribbon detail.", price: 135000, category: "Shirts", collection: "Playful Y2K", image: "blue-ribbon-shirt.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 5, L: 0, XL: 2 } },
  { id: 5, name: "Butter Cream Striped Shirt", description: "Striped shirt with a cute tie.", price: 149000, category: "Shirts", collection: "Vintage Chic", image: "butter-striped-shirt.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 5, M: 9, L: 6, XL: 3 } },
  { id: 6, name: "Navy Classic Polo", description: "Simple and classic style with contrast collar.", price: 110000, category: "Shirts", collection: "Urban Streetwear", image: "navy-classic-polo.jpg", sizes: TOPS, badge: "", stock: { S: 6, M: 6, L: 6, XL: 4 } },
  { id: 7, name: "Vintage Brown Coat", description: "Cozy and stylish coat with high collar.", price: 550000, category: "Coats", collection: "Vintage Chic", image: "vintage-brown-coat.jpg", sizes: ["S", "M", "L"], badge: "Limited", stock: { S: 2, M: 3, L: 1 } },
  { id: 8, name: "Olive Cropped Jacket", description: "Trendy cropped fit in soft olive.", price: 250000, category: "Jackets", collection: "Urban Streetwear", image: "olive-cropped-jacket.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 4, L: 3, XL: 0 } },
  { id: 9, name: "Brown Leather Jacket", description: "Chic belted design with classic lapel.", price: 850000, category: "Jackets", collection: "Vintage Chic", image: "brown-leather-jacket.jpg", sizes: ["S", "M", "L"], badge: "Limited", stock: { S: 1, M: 2, L: 2 } },
  { id: 10, name: "Dark Brown Wide Pants", description: "Stylish wide-leg pants.", price: 199000, category: "Pants", collection: "Casual Minimalist", image: "dark-brown-wide-pants.jpg", sizes: TOPS, badge: "", stock: { S: 5, M: 5, L: 5, XL: 2 } },
  { id: 11, name: "Blue Denim Culottes", description: "Casual denim style with belt.", price: 180000, category: "Denim", collection: "Urban Streetwear", image: "blue-denim-culottes.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 5, L: 4, XL: 0 } },
  { id: 12, name: "Light Grey Wide Jeans", description: "Stylish wide-leg jeans in washed grey.", price: 185000, category: "Denim", collection: "Casual Minimalist", image: "light-grey-wide-jeans.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 6, M: 8, L: 5, XL: 3 } },
  { id: 13, name: "Grey Zip Hoodie", description: "Cozy zip-up style knit.", price: 200000, category: "Knitwear", collection: "Casual Minimalist", image: "grey-zip-hoodie.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 6, L: 4, XL: 2 } },
  { id: 14, name: "Green Plaid Dress", description: "Pretty plaid pattern with asymmetric hem.", price: 350000, category: "Dresses", collection: "Vintage Chic", image: "green-plaid-dress.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 2, M: 3, L: 2 } },
  { id: 15, name: "Blue Polka-Dot Cardigan", description: "Cute polka-dot design with contrast collar.", price: 180000, category: "Knitwear", collection: "Playful Y2K", image: "blue-polka-cardigan.jpg", sizes: TOPS, badge: "", stock: { S: 5, M: 5, L: 3, XL: 2 } },
  { id: 16, name: "Angel Cat Washed Tee", description: "Oversized washed tee with a sweet halo cat illustration.", price: 109000, category: "T-Shirts", collection: "Playful Y2K", image: "angel-cat-washed-tee.jpg", sizes: TOPS, badge: "", stock: { S: 7, M: 4, L: 8, XL: 2 } },
  { id: 17, name: "Lime Striped Cat Tee", description: "Fresh lime stripes with navy collar and a tiny cat print.", price: 99000, category: "T-Shirts", collection: "Casual Minimalist", image: "lime-striped-cat-tee.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 3, L: 7, XL: 2 } },
  { id: 18, name: "Cat Circle Washed Tee", description: "Denim-blue washed tee with dancing cats and golden stars.", price: 115000, category: "T-Shirts", collection: "Playful Y2K", image: "cat-circle-washed-tee.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 5, M: 2, L: 3, XL: 8 } },
  { id: 19, name: "Raspberry Layered Tee", description: "Faded black tee with plaid layered sleeves and raspberry print.", price: 139000, category: "T-Shirts", collection: "Urban Streetwear", image: "raspberry-layered-tee.jpg", sizes: TOPS, badge: "", stock: { S: 8, M: 3, L: 5, XL: 0 } },
  { id: 20, name: "Apple Stripe Layered Tee", description: "Retro striped tee with apple graphic and cream layered sleeves.", price: 145000, category: "T-Shirts", collection: "Vintage Chic", image: "apple-stripe-layered-tee.jpg", sizes: TOPS, badge: "", stock: { S: 8, M: 2, L: 3, XL: 5 } },
  { id: 21, name: "Good Luck Puppy Layered Tee", description: "Butter-yellow tee with puppy graphic and striped layered sleeves.", price: 135000, category: "T-Shirts", collection: "Playful Y2K", image: "good-luck-puppy-layered-tee.jpg", sizes: TOPS, badge: "", stock: { S: 2, M: 8, L: 2, XL: 5 } },
  { id: 22, name: "Birdhouse Embroidered Check Shirt", description: "Butter check shirt with denim collar and birdhouse embroidery.", price: 159000, category: "Shirts", collection: "Vintage Chic", image: "birdhouse-embroidered-check-shirt.jpg", sizes: TOPS, badge: "", stock: { S: 2, M: 4, L: 6, XL: 8 } },
  { id: 23, name: "Green Plaid Mandarin Shirt", description: "Crisp green plaid with a stand collar and red buttons.", price: 149000, category: "Shirts", collection: "Vintage Chic", image: "green-plaid-mandarin-shirt.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 3, L: 6, XL: 4 } },
  { id: 24, name: "Navy Gingham Trim Shirt", description: "Navy short-sleeve shirt with gingham collar and cuffs.", price: 129000, category: "Shirts", collection: "Casual Minimalist", image: "navy-gingham-trim-shirt.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 3, M: 5, L: 7, XL: 3 } },
  { id: 25, name: "Pink Gingham Kitty Shirt", description: "Soft pink gingham shirt with cat embroidery at the hem.", price: 155000, category: "Shirts", collection: "Playful Y2K", image: "pink-gingham-kitty-shirt.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 2, L: 5, XL: 0 } },
  { id: 26, name: "Navy Camp Collar Shirt", description: "Relaxed navy camp shirt with a contrast cream collar.", price: 119000, category: "Shirts", collection: "Urban Streetwear", image: "navy-camp-collar-shirt.jpg", sizes: TOPS, badge: "", stock: { S: 8, M: 7, L: 9, XL: 9 } },
  { id: 27, name: "Cat Frame Striped Shirt", description: "Cream striped shirt with black collar and cat frame patches.", price: 165000, category: "Shirts", collection: "Playful Y2K", image: "cat-frame-striped-shirt.jpg", sizes: TOPS, badge: "", stock: { S: 7, M: 6, L: 5, XL: 4 } },
  { id: 28, name: "Navy Half-Zip Knit Sweater", description: "Cozy navy knit with a high half-zip collar.", price: 229000, category: "Knitwear", collection: "Casual Minimalist", image: "navy-half-zip-knit-sweater.jpg", sizes: TOPS, badge: "", stock: { S: 5, M: 3, L: 6, XL: 9 } },
  { id: 29, name: "Pink Floral Cropped Cardigan", description: "Cropped cardigan in a painterly pink floral knit.", price: 215000, category: "Knitwear", collection: "Playful Y2K", image: "pink-floral-cropped-cardigan.jpg", sizes: TOPS, badge: "", stock: { S: 7, M: 9, L: 6, XL: 3 } },
  { id: 30, name: "Cocoa Half-Zip Sweater", description: "Chocolate knit with a red-striped zip collar.", price: 235000, category: "Knitwear", collection: "Vintage Chic", image: "cocoa-half-zip-sweater.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 3, M: 8, L: 4, XL: 7 } },
  { id: 31, name: "Oatmeal Abstract Sleeve Sweater", description: "Soft oatmeal sweater with brown abstract-print sleeves.", price: 245000, category: "Knitwear", collection: "Casual Minimalist", image: "oatmeal-abstract-sleeve-sweater.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 9, L: 8, XL: 0 } },
  { id: 32, name: "Butter Striped Polo Sweater", description: "Butter-yellow polo knit with soft blue and olive stripes.", price: 199000, category: "Knitwear", collection: "Playful Y2K", image: "butter-striped-polo-sweater.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 7, L: 7, XL: 7 } },
  { id: 33, name: "Navy Fair Isle Cardigan", description: "Navy cardigan with a Fair Isle yoke and gold buttons.", price: 259000, category: "Knitwear", collection: "Vintage Chic", image: "navy-fair-isle-cardigan.jpg", sizes: TOPS, badge: "", stock: { S: 9, M: 9, L: 3, XL: 3 } },
  { id: 35, name: "Ivory Textured Trucker Jacket", description: "Textured ivory trucker with snap buttons and flap pockets.", price: 289000, category: "Jackets", collection: "Casual Minimalist", image: "ivory-textured-trucker-jacket.jpg", sizes: TOPS, badge: "", stock: { S: 6, M: 9, L: 6, XL: 8 } },
  { id: 36, name: "Shearling Collar Leather Jacket", description: "Faux-leather bomber with a fluffy cream collar.", price: 549000, category: "Jackets", collection: "Vintage Chic", image: "shearling-collar-leather-jacket.jpg", sizes: TOPS, badge: "Limited", stock: { S: 7, M: 2, L: 9, XL: 7 } },
  { id: 37, name: "Brown Plaid Bomber Jacket", description: "Vintage plaid bomber with a contrast check collar.", price: 329000, category: "Jackets", collection: "Vintage Chic", image: "brown-plaid-bomber-jacket.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 4, M: 3, L: 9, XL: 2 } },
  { id: 38, name: "Cocoa Rib-Collar Bomber", description: "Washed cocoa bomber with a pink knit collar and cuffs.", price: 349000, category: "Jackets", collection: "Playful Y2K", image: "cocoa-rib-collar-bomber.jpg", sizes: TOPS, badge: "", stock: { S: 5, M: 6, L: 4, XL: 0 } },
  { id: 39, name: "Burgundy Leather Zip Jacket", description: "Cropped burgundy faux-leather jacket with a sharp collar.", price: 399000, category: "Jackets", collection: "Urban Streetwear", image: "burgundy-leather-zip-jacket.jpg", sizes: ["S", "M", "L"], badge: "Limited", stock: { S: 8, M: 8, L: 9 } },
  { id: 40, name: "Camel Suede Button Jacket", description: "Camel faux-suede jacket with big flap pockets.", price: 369000, category: "Jackets", collection: "Casual Minimalist", image: "camel-suede-button-jacket.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 3, M: 4, L: 9 } },
  { id: 41, name: "Rose Suede Bomber Jacket", description: "Rose faux-suede bomber with a leather-look collar.", price: 359000, category: "Jackets", collection: "Playful Y2K", image: "rose-suede-bomber-jacket.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 8, M: 6, L: 4 } },
  { id: 42, name: "Olive Houndstooth Short Coat", description: "Warm houndstooth coat with a high collar and cuff tabs.", price: 489000, category: "Coats", collection: "Vintage Chic", image: "olive-houndstooth-short-coat.jpg", sizes: ["S", "M", "L"], badge: "Limited", stock: { S: 8, M: 6, L: 8 } },
  { id: 43, name: "Burgundy Toggle Shearling Coat", description: "Burgundy faux-shearling coat with leather toggle closures.", price: 649000, category: "Coats", collection: "Vintage Chic", image: "burgundy-toggle-shearling-coat.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 7, M: 8, L: 5 } },
  { id: 44, name: "Red Plaid Funnel Coat", description: "Cozy red plaid coat with an asymmetric funnel collar.", price: 459000, category: "Coats", collection: "Playful Y2K", image: "red-plaid-funnel-coat.jpg", sizes: ["S", "M", "L"], badge: "Best Seller", stock: { S: 4, M: 3, L: 4 } },
  { id: 45, name: "Oatmeal Wool Funnel Coat", description: "Soft oatmeal wool coat with wide cuffs and a high collar.", price: 479000, category: "Coats", collection: "Casual Minimalist", image: "oatmeal-wool-funnel-coat.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 4, M: 5, L: 0 } },
  { id: 46, name: "Brown Houndstooth Long Coat", description: "Oversized double-breasted long coat in bold houndstooth.", price: 699000, category: "Coats", collection: "Vintage Chic", image: "brown-houndstooth-long-coat.jpg", sizes: ["S", "M", "L"], badge: "Limited", stock: { S: 2, M: 9, L: 4 } },
  { id: 47, name: "Olive Belted Trench Coat", description: "Classic belted trench in a muted olive wool blend.", price: 649000, category: "Coats", collection: "Vintage Chic", image: "olive-belted-trench-coat.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 6, M: 6, L: 2 } },
  { id: 48, name: "Blush Bouclé Pea Coat", description: "Blush bouclé double-breasted coat with roomy pockets.", price: 529000, category: "Coats", collection: "Playful Y2K", image: "blush-boucle-pea-coat.jpg", sizes: ["S", "M", "L"], badge: "Limited", stock: { S: 4, M: 8, L: 7 } },
  { id: 49, name: "Charcoal Belted Coat", description: "Charcoal wool-blend coat with a tie belt and clean collar.", price: 579000, category: "Coats", collection: "Casual Minimalist", image: "charcoal-belted-coat.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 7, M: 4, L: 2 } },
  { id: 50, name: "Indigo Wrap Denim Skirt", description: "Deep indigo wrap midi skirt with button detail.", price: 199000, category: "Denim", collection: "Casual Minimalist", image: "indigo-wrap-denim-skirt.jpg", sizes: TOPS, badge: "", stock: { S: 9, M: 8, L: 8, XL: 8 } },
  { id: 51, name: "Patch Pocket Flare Jeans", description: "Faded mid-blue flares with front patch pockets.", price: 229000, category: "Denim", collection: "Vintage Chic", image: "patch-pocket-flare-jeans.jpg", sizes: TOPS, badge: "", stock: { S: 8, M: 3, L: 9, XL: 8 } },
  { id: 52, name: "Brown Button Mini Skirt", description: "Brown denim mini skirt with snap buttons and patch pockets.", price: 159000, category: "Denim", collection: "Playful Y2K", image: "brown-button-mini-skirt.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 2, M: 5, L: 3, XL: 5 } },
  { id: 53, name: "Paneled Flare Denim Skirt", description: "Washed paneled denim skirt with a flowy flared hem.", price: 219000, category: "Denim", collection: "Vintage Chic", image: "paneled-flare-denim-skirt.jpg", sizes: TOPS, badge: "", stock: { S: 9, M: 4, L: 3, XL: 0 } },
  { id: 54, name: "Starry Night Wide Jeans", description: "Dark wide-leg jeans with tiny embroidered stars.", price: 239000, category: "Denim", collection: "Playful Y2K", image: "starry-night-wide-jeans.jpg", sizes: TOPS, badge: "", stock: { S: 2, M: 3, L: 2, XL: 4 } },
  { id: 55, name: "Espresso Wide-Leg Jeans", description: "Espresso brown wide-leg jeans with a high waist.", price: 209000, category: "Denim", collection: "Casual Minimalist", image: "espresso-wide-leg-jeans.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 7, L: 2, XL: 3 } },
  { id: 56, name: "Seamed Wide-Leg Jeans", description: "Dark wash wide-leg jeans with front seam detail.", price: 225000, category: "Denim", collection: "Urban Streetwear", image: "seamed-wide-leg-jeans.jpg", sizes: TOPS, badge: "", stock: { S: 5, M: 8, L: 4, XL: 6 } },
  { id: 57, name: "Pinstripe Pleated Wide Pants", description: "Blue pinstripe wide pants with front pleats.", price: 219000, category: "Pants", collection: "Casual Minimalist", image: "pinstripe-pleated-wide-pants.jpg", sizes: TOPS, badge: "", stock: { S: 7, M: 7, L: 9, XL: 3 } },
  { id: 58, name: "Starry Parachute Pants", description: "Cream parachute pants with drawstring hem and star embroidery.", price: 229000, category: "Pants", collection: "Playful Y2K", image: "starry-parachute-pants.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 9, L: 9, XL: 9 } },
  { id: 59, name: "Watercolor Wide-Leg Pants", description: "Cream wide pants with a dreamy pastel watercolor print.", price: 239000, category: "Pants", collection: "Playful Y2K", image: "watercolor-wide-leg-pants.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 9, M: 6, L: 3, XL: 4 } },
  { id: 60, name: "Polka Dot Wide Pants", description: "Cream wide-leg pants with brown polka dots.", price: 199000, category: "Pants", collection: "Vintage Chic", image: "polka-dot-wide-pants.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 7, L: 6, XL: 0 } },
  { id: 61, name: "Cream Panel Lounge Pants", description: "Soft speckled lounge pants with baby-blue side panels.", price: 189000, category: "Pants", collection: "Casual Minimalist", image: "cream-panel-lounge-pants.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 2, L: 5, XL: 7 } },
  { id: 62, name: "Charcoal Wrap Trousers", description: "Charcoal wide trousers with a layered wrap front.", price: 249000, category: "Pants", collection: "Urban Streetwear", image: "charcoal-wrap-trousers.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 2, L: 6, XL: 3 } },
  { id: 63, name: "Brown Cargo Plaid Cuff Pants", description: "Brown corduroy cargo pants with plaid cuffs and embroidery.", price: 259000, category: "Pants", collection: "Vintage Chic", image: "brown-cargo-plaid-cuff-pants.jpg", sizes: TOPS, badge: "", stock: { S: 6, M: 7, L: 4, XL: 7 } },
  { id: 64, name: "Doodle Patchwork Pants", description: "Cream wide pants with a colorful doodle patchwork print.", price: 249000, category: "Pants", collection: "Playful Y2K", image: "doodle-patchwork-pants.jpg", sizes: TOPS, badge: "", stock: { S: 5, M: 7, L: 5, XL: 5 } },
  { id: 65, name: "Plaid Organza Drop-Waist Dress", description: "Sheer plaid organza mini with a ruffled drop waist.", price: 379000, category: "Dresses", collection: "Vintage Chic", image: "plaid-organza-drop-waist-dress.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 5, M: 8, L: 5 } },
  { id: 66, name: "Ivory Embroidered Bustier Dress", description: "Strapless ivory dress with a floral embroidered hem.", price: 399000, category: "Dresses", collection: "Vintage Chic", image: "ivory-embroidered-bustier-dress.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 5, M: 9, L: 7 } },
  { id: 67, name: "Rose Jacquard Midi Dress", description: "Floral jacquard midi with a square neckline and back bows.", price: 389000, category: "Dresses", collection: "Vintage Chic", image: "rose-jacquard-midi-dress.jpg", sizes: ["S", "M", "L"], badge: "Best Seller", stock: { S: 2, M: 2, L: 6 } },
  { id: 68, name: "Yellow Blossom Qipao Dress", description: "Buttery floral mini dress with a keyhole stand collar.", price: 369000, category: "Dresses", collection: "Vintage Chic", image: "yellow-blossom-qipao-dress.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 9, M: 6, L: 0 } },
  { id: 69, name: "Cocoa Polka Bow Dress", description: "Polka-dot button dress with a tie-neck bow.", price: 349000, category: "Dresses", collection: "Playful Y2K", image: "cocoa-polka-bow-dress.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 7, M: 9, L: 7 } },
  { id: 70, name: "Sky Floral Ruffle Dress", description: "Dreamy blue floral chiffon with billowy sleeves.", price: 429000, category: "Dresses", collection: "Playful Y2K", image: "sky-floral-ruffle-dress.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 7, M: 3, L: 5 } },
  { id: 71, name: "Cream Sash Chiffon Dress", description: "Airy cream chiffon dress with a tie neck and long sash.", price: 359000, category: "Dresses", collection: "Casual Minimalist", image: "cream-sash-chiffon-dress.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 3, M: 5, L: 9 } },
  { id: 72, name: "Pink Floral Organza Dress", description: "Pink floral organza dress with flutter sleeves and a bow sash.", price: 419000, category: "Dresses", collection: "Vintage Chic", image: "pink-floral-organza-dress.jpg", sizes: ["S", "M", "L"], badge: "", stock: { S: 5, M: 7, L: 5 } },
  { id: 73, name: "Quilted Tie-Front Jacket", description: "Olive quilted jacket with ribbon tie fastenings.", price: 319000, category: "Jackets", collection: "Vintage Chic", image: "quilted-tie-front-jacket.jpg", sizes: TOPS, badge: "New Arrival", stock: { S: 5, M: 6, L: 4, XL: 3 } },
  { id: 74, name: "Blue Stripe Ruffle Blouse", description: "Eyelet striped blouse with a cream ruffled hem.", price: 179000, category: "Shirts", collection: "Playful Y2K", image: "blue-stripe-ruffle-blouse.jpg", sizes: TOPS, badge: "New Arrival", stock: { S: 3, M: 5, L: 6, XL: 2 } },
  { id: 75, name: "Cocoa Scarf Collar Jacket", description: "Cocoa jacket with a tie scarf collar and striped cuffs.", price: 379000, category: "Jackets", collection: "Vintage Chic", image: "cocoa-scarf-collar-jacket.jpg", sizes: TOPS, badge: "New Arrival", stock: { S: 4, M: 4, L: 5, XL: 6 } },
  { id: 76, name: "Gingham Patchwork Vest", description: "Quilted vest in red gingham and floral patchwork.", price: 229000, category: "Jackets", collection: "Playful Y2K", image: "gingham-patchwork-vest.jpg", sizes: TOPS, badge: "New Arrival", stock: { S: 6, M: 3, L: 2, XL: 4 } },
  { id: 77, name: "Blush Floral Ruffle Dress", description: "Watercolor floral dress with flutter ruffles and an asymmetric hem.", price: 399000, category: "Dresses", collection: "Vintage Chic", image: "blush-floral-ruffle-dress.jpg", sizes: ["S", "M", "L"], badge: "Best Seller", stock: { S: 5, M: 6, L: 4 } },
  { id: 78, name: "Lily Embroidered Wrap Blouse", description: "Lime wrap blouse with a hand-embroidered lily and scalloped hem.", price: 219000, category: "Shirts", collection: "Vintage Chic", image: "lily-embroidered-wrap-blouse.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 5, L: 6, XL: 2 } },
  { id: 79, name: "Garden Pleated Sleeveless Top", description: "Pleated ruffle-neck top in a fresh floral print.", price: 169000, category: "Shirts", collection: "Playful Y2K", image: "garden-pleated-sleeveless-top.jpg", sizes: TOPS, badge: "", stock: { S: 4, M: 4, L: 5, XL: 6 } },
  { id: 80, name: "Khaki Picnic Wide Pants", description: "Khaki wide-leg pants with sweet embroidery and gingham hems.", price: 239000, category: "Pants", collection: "Casual Minimalist", image: "khaki-picnic-wide-pants.jpg", sizes: TOPS, badge: "", stock: { S: 6, M: 3, L: 2, XL: 4 } },
  { id: 81, name: "Cream Swing Embroidered Blouse", description: "Cream eyelet blouse with a lace collar and swing-girl embroidery.", price: 189000, category: "Shirts", collection: "Playful Y2K", image: "cream-swing-embroidered-blouse.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 5, M: 6, L: 4, XL: 3 } },
  { id: 82, name: "Olive Collared Cardigan", description: "Olive knit cardigan with a white collar and flower buttons.", price: 269000, category: "Knitwear", collection: "Playful Y2K", image: "olive-collared-cardigan.jpg", sizes: TOPS, badge: "", stock: { S: 3, M: 5, L: 6, XL: 2 } },
  { id: 83, name: "Cable Knit Denim Collar Sweater", description: "Chunky cocoa cable knit with a denim collar.", price: 289000, category: "Knitwear", collection: "Vintage Chic", image: "cable-knit-denim-collar-sweater.jpg", sizes: TOPS, badge: "Best Seller", stock: { S: 4, M: 4, L: 5, XL: 6 } },
  { id: 84, name: "Butterfly Wide-Leg Jeans", description: "Light-wash wide jeans with soft butterfly details.", price: 249000, category: "Denim", collection: "Playful Y2K", image: "butterfly-wide-leg-jeans.jpg", sizes: TOPS, badge: "", stock: { S: 6, M: 3, L: 2, XL: 4 } }
];

const collections = [
  { name: "Urban Streetwear", text: "Casual street style, relaxed silhouettes, effortless daily outfits.", image: "olive-cropped-jacket.jpg" },
  { name: "Playful Y2K", text: "Fun silhouettes, playful colors, nostalgic styling, and expressive fashion.", image: "blue-star-tshirt.jpg" },
  { name: "Vintage Chic", text: "Classic vintage-inspired pieces with timeless colors and elegant details.", image: "vintage-brown-coat.jpg" },
  { name: "Casual Minimalist", text: "Simple silhouettes, neutral colors, and comfortable everyday essentials.", image: "light-grey-wide-jeans.jpg" }
];
/* Tab "All Products" menampilkan 24 produk pilihan (3 per kategori); tiap kategori punya 9 produk */
const ALL_IDS = [1, 4, 13, 8, 7, 11, 10, 14, 2, 5, 15, 9, 42, 12, 57, 65, 3, 6, 28, 35, 43, 50, 58, 66];
const CATEGORIES = ["All Products", "T-Shirts", "Shirts", "Knitwear", "Jackets", "Coats", "Denim", "Pants", "Skirts", "Dresses"];

/* ===== HELPER ===== */
const $ = (s, el = document) => el.querySelector(s);
const rp = n => "Rp" + n.toLocaleString("id-ID");
const byId = id => products.find(p => p.id === +id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const waLink = msg => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const openWA = msg => window.open(waLink(msg), "_blank", "noopener");
/* Semua foto sebuah produk: foto utama (image) + foto tambahan (images), tanpa duplikat */
const imgs = p => [...new Set([p.image, ...(p.images || [])].filter(Boolean))];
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
  const src = document.querySelector("#modal:not([hidden]) .m-img img") || document.querySelector(`.card [data-detail="${id}"] img.on`) || document.querySelector(`.card [data-detail="${id}"] img`);
  const dst = document.querySelector("#cartBtn");
  if (!src || !dst) return;
  const a = src.getBoundingClientRect(), b = dst.getBoundingClientRect();
  if (!a.width) return;
  const c = src.cloneNode(); c.className = "";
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
function picHTML(p) {
  const list = imgs(p), multi = list.length > 1;
  const imgTags = list.map((f, k) => `<img class="${multi ? "s" : ""}${k === 0 ? " on" : ""}" src="${IMG + f}" alt="${esc(p.name)}${multi ? " — foto " + (k + 1) : ""}" ${k === 0 ? "" : 'loading="lazy"'} decoding="async" onerror="this.classList.add('bad');this.parentNode.setAttribute('data-miss',decodeURI(this.getAttribute('src')))">`).join("");
  const nav = multi ? `<button class="arr prev" data-slide="-1" aria-label="Foto sebelumnya" type="button">‹</button><button class="arr next" data-slide="1" aria-label="Foto berikutnya" type="button">›</button>
    <span class="dots" aria-hidden="true">${list.map((_, k) => `<i class="${k === 0 ? "on" : ""}"></i>`).join("")}</span>` : "";
  return `<div class="pic${multi ? " multi" : ""}" data-detail="${p.id}">${imgTags}${nav}<span class="peek" aria-hidden="true">Quick View</span></div>`;
}
function cardHTML(p, i, fast) {
  const sold = !available(p).length;
  return `<article class="card ${sold ? "sold" : ""}${fast ? " in fast" : ""}" style="--d:${((i % 4) * 0.09).toFixed(2)}s">
    ${p.badge ? `<span class="tag">${p.badge}</span>` : ""}
    ${picHTML(p)}
    <button class="wish ${wished(p.id) ? "on" : ""}" data-wish="${p.id}" aria-pressed="${wished(p.id)}" aria-label="Simpan ${esc(p.name)} ke wishlist"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 20s-7-4.400-7-10a4 4 0 017-2.600A4 4 0 0119 10c0 5.600-7 10-7 10z"/></svg></button>
    <span class="cat">${p.category}</span><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
    <div class="price">${rp(p.price)}</div><div class="sizes">Size: ${p.sizes.join(" · ")}</div>
    <div class="actions"><button class="btn ghost" data-detail="${p.id}">Details</button>
    <button class="btn solid" data-quick="${p.id}" ${sold ? "disabled" : ""}>${sold ? "Sold Out" : "Add to Cart"}</button></div></article>`;
}

/* Geser foto pada card (tombol ‹ › atau titik) */
function goSlide(pic, to) {
  const list = pic.querySelectorAll("img.s"), dots = pic.querySelectorAll(".dots i");
  if (list.length < 2) return;
  const cur = [...list].findIndex(im => im.classList.contains("on"));
  const n = (to + list.length) % list.length;
  list[cur].classList.remove("on"); list[n].classList.add("on");
  dots.forEach((d, k) => d.classList.toggle("on", k === n));
}

function renderTabs() {
  const used = CATEGORIES.filter(c => c === "All Products" || products.some(p => p.category === c)); // sembunyikan kategori kosong
  $("#tabs").innerHTML = used.map(c => `<button class="tab ${c === filter.category ? "active" : ""}" role="tab" data-cat="${c}">${c}</button>`).join("");
}

/* ===== SHOW MORE: tampilkan produk bertahap ===== */
const PAGE_SIZE = 6;            // jumlah produk per tahap (ubah sesuai selera)
let shown = PAGE_SIZE, curList = [];

function updateMore() {
  const wrap = $("#moreWrap"), btn = $("#more"), left = curList.length - shown;
  wrap.hidden = curList.length <= PAGE_SIZE;
  $("#moreInfo").textContent = `Menampilkan ${Math.min(shown, curList.length)} dari ${curList.length} produk`;
  $("#moreBar").style.width = (curList.length ? Math.min(shown, curList.length) / curList.length * 100 : 0) + "%";
  btn.dataset.mode = left > 0 ? "more" : "less";
  btn.innerHTML = left > 0 ? `<span>Show More <small>(${left})</small></span><i>↓</i>` : `<span>Show Less</span><i>↑</i>`;
}
function moreClick() {
  const btn = $("#more");
  if (btn.dataset.mode === "less") {                       // kembali ke tampilan awal
    shown = PAGE_SIZE; renderGrid(); $("#shop").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }); return;
  }
  const prev = shown; shown = Math.min(curList.length, shown + PAGE_SIZE);   // langsung tampil, tanpa jeda buatan
  $("#grid").insertAdjacentHTML("beforeend", curList.slice(prev, shown).map(p => cardHTML(p, 0, true)).join(""));
  updateMore();
  const first = document.querySelectorAll("#grid .card")[prev];
  if (first) first.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  preloadNext();
}
function preloadNext() {                                   // gambar tahap berikutnya dimuat di latar belakang
  const go = () => curList.slice(shown, shown + PAGE_SIZE * 2).forEach(p => { imgs(p).forEach(f => { const i = new Image(); i.src = IMG + f; }); });
  "requestIdleCallback" in window ? requestIdleCallback(go) : setTimeout(go, 200);
}
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function renderGrid() {
  const plainAll = filter.category === "All Products" && !filter.collection && !filter.badge;
  let list = plainAll ? ALL_IDS.map(byId) : products.filter(p =>
    (filter.category === "All Products" || p.category === filter.category) &&
    (!filter.collection || p.collection === filter.collection) &&
    (!filter.badge || p.badge === filter.badge));
  const note = [filter.collection && `Style: ${filter.collection}`, filter.badge].filter(Boolean).join(" · ");
  $("#filterNote").innerHTML = note ? `${note} <button data-clear>Reset</button>` : "";
  curList = list;
  $("#grid").innerHTML = list.length ? list.slice(0, shown).map((p, i) => cardHTML(p, i)).join("") : `<p class="empty" style="grid-column:1/-1">Belum ada produk di kategori ini.</p>`;
  watch(); // kartu baru muncul saat masuk layar (animasi berulang setiap filter berubah)
  updateMore(); preloadNext();
}

function applyFilter(f) { shown = PAGE_SIZE; filter = { category: "All Products", collection: null, badge: null, ...f }; renderTabs(); renderGrid(); }

/* ===== MODAL DETAIL ===== */
let sel = { id: null, size: null, qty: 1 };
function openModal(id) {
  const p = byId(id); sel = { id: p.id, size: null, qty: 1 };
  $("#modal").innerHTML = `<button class="m-close" aria-label="Tutup" data-close>✕</button>
    <div class="m-img"><img id="mMain" src="${IMG + imgs(p)[0]}" alt="${esc(p.name)}" onerror="this.classList.add('bad')">${imgs(p).length > 1 ? `<div class="thumbs" role="group" aria-label="Foto produk">${imgs(p).map((f, k) => `<button type="button" class="${k === 0 ? "on" : ""}" data-thumb="${IMG + f}" aria-label="Lihat foto ${k + 1}"><img src="${IMG + f}" alt="" loading="lazy" onerror="this.classList.add('bad')"></button>`).join("")}</div>` : ""}</div>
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
    <img src="${IMG + imgs(p)[0]}" alt="${esc(p.name)}"><div><h4>${esc(p.name)}</h4><small>Size ${i.size} · ${rp(p.price)}</small>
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
  $("#newGrid").innerHTML = products.filter(p => p.badge === "New Arrival").slice(0, 4).map((p, i) => cardHTML(p, i)).join("");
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
    if (t.id === "more") moreClick();
    else if (d.slide) { e.stopPropagation(); goSlide(t.closest(".pic"), [...t.closest(".pic").querySelectorAll("img.s")].findIndex(im => im.classList.contains("on")) + +d.slide); }
    else if (d.thumb) { $("#mMain").src = d.thumb; document.querySelectorAll(".thumbs button").forEach(b => b.classList.toggle("on", b === t)); }
    else if (d.wish) toggleWish(+d.wish, t);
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
  const cat = q.get("category");
  if (cat && CATEGORIES.includes(cat)) { applyFilter({ category: cat }); $("#shop").scrollIntoView(); }
  const pid = q.get("product");
  if (pid && byId(pid)) openModal(pid);
})();

/* ===== Video banner: tombol jeda, hormati reduced-motion, hemat baterai saat di luar layar ===== */
(() => {
  const v = document.getElementById("vheroVideo"), btn = document.getElementById("vtoggle");
  if (!v || !btn) return;
  let userPaused = matchMedia("(prefers-reduced-motion: reduce)").matches;   // pengguna yang mengurangi animasi: tidak autoplay
  const sync = () => { btn.setAttribute("aria-pressed", v.paused); btn.setAttribute("aria-label", v.paused ? "Putar video banner" : "Jeda video banner"); };
  if (userPaused) v.pause();
  btn.addEventListener("click", () => { if (v.paused) { userPaused = false; v.play().catch(() => {}); } else { userPaused = true; v.pause(); } sync(); });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { if (!userPaused) v.play().catch(() => {}); } else v.pause(); sync(); }), { threshold: .1 }).observe(v);
  v.addEventListener("error", () => v.remove());       // jika video gagal dimuat, tampil poster sebagai latar
  sync();
})();
