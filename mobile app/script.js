const WHATSAPP_NUMBER = "2348119814070"; // 08119814070 in international format

const categories = [
  { id: "oils", name: "Undiluted Perfume Oils", icon: "🧴" },
  { id: "designer", name: "Designer Perfumes", icon: "✨" },
  { id: "pocket", name: "Pocket Perfumes", icon: "👝" },
  { id: "deo", name: "Deodorants & Roll-ons", icon: "💨" },
  { id: "bodyspray", name: "Bodysprays & Mini Perfumes", icon: "🌸" },
  { id: "accessories",name: "Perfume Oil Accessories", icon: "🎀" },
  { id: "clothing", name: "Ready-to-wear Clothing", icon: "👗" },
  { id: "materials", name: "All Kinds of Materials", icon: "🧵" },
  { id: "jewelry", name: "Jewelries & Wristwatches", icon: "⌚" }
];

// Replace with real stock, images and prices from the backend/API
const products = [
  { id: 1, cat: "oils", name: "Undiluted Perfume Oil", desc: "Pure, long-lasting concentrated oil", featured: true },
  { id: 2, cat: "designer", name: "Designer Perfume", desc: "Popular designer fragrances", featured: true },
  { id: 3, cat: "pocket", name: "Pocket Perfume", desc: "Compact fragrance for on-the-go" },
  { id: 4, cat: "deo", name: "Deodorant Spray", desc: "All-day freshness" },
  { id: 5, cat: "deo", name: "Roll-on Deodorant", desc: "Easy, mess-free application" },
  { id: 6, cat: "bodyspray", name: "Body Spray", desc: "Light everyday scent" },
  { id: 7, cat: "bodyspray", name: "Mini Perfume", desc: "Travel-size favourites" },
  { id: 8, cat: "accessories", name: "Perfume Oil Accessories", desc: "Bottles, rollers and packaging" },
  { id: 9, cat: "clothing", name: "Ready-to-wear Outfit", desc: "Stylish ready-made clothing", featured: true },
  { id: 10, cat: "materials", name: "Ankara & Fabric Materials", desc: "Colourful fabrics by the yard" },
  { id: 11, cat: "jewelry", name: "Jewellery Set", desc: "Necklace and bracelet sets", featured: true },
  { id: 12, cat: "jewelry", name: "Wristwatch", desc: "Elegant wristwatches" }
];

const $ = (id) => document.getElementById(id);
const iconFor = (catId) => categories.find(c => c.id === catId)?.icon || "🛍️";

let cart = JSON.parse(localStorage.getItem("prefloCart") || "[]");
let activeCat = "all";

function saveCart() {
  localStorage.setItem("prefloCart", JSON.stringify(cart));
  $("cartCount").textContent = cart.reduce((n, i) => n + i.qty, 0);
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
}

function go(screen) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === screen));
  document.querySelectorAll(".nav").forEach(n => n.classList.toggle("active", n.dataset.goto === screen));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (screen === "cart") renderCart();
}

function productCard(p) {
  return `
    <article class="product">
      <div class="thumb">${iconFor(p.cat)}</div>
      <div class="info"><h4>${p.name}</h4><p>${p.desc}</p></div>
      <button class="btn gold small" data-add="${p.id}">Add</button>
    </article>`;
}

function renderCategories() {
  $("categoryGrid").innerHTML = categories.map(c =>
    `<button class="cat" data-cat="${c.id}"><span class="ico">${c.icon}</span>${c.name}</button>`
  ).join("");
  $("chips").innerHTML =
    `<button class="chip active" data-chip="all">All</button>` +
    categories.map(c => `<button class="chip" data-chip="${c.id}">${c.name}</button>`).join("");
}

function renderFeatured() {
  $("featuredList").innerHTML = products.filter(p => p.featured).map(productCard).join("");
}

function renderProducts() {
  const q = $("search").value.trim().toLowerCase();
  const list = products.filter(p =>
    (activeCat === "all" || p.cat === activeCat) &&
    (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
  );
  $("productList").innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty">No products found.</p>`;
  document.querySelectorAll(".chip").forEach(c =>
    c.classList.toggle("active", c.dataset.chip === activeCat));
}

function renderCart() {
  if (!cart.length) {
    $("cartItems").innerHTML = `<p class="empty">Your enquiry list is empty.<br>Add items from the shop.</p>`;
    $("orderForm").classList.add("hidden");
    return;
  }
  $("cartItems").innerHTML = `<div class="card">` + cart.map(i => `
    <div class="cart-row">
      <div><strong>${i.name}</strong></div>
      <div class="qty">
        <button data-dec="${i.id}">−</button>
        <span>${i.qty}</span>
        <button data-inc="${i.id}">+</button>
      </div>
    </div>`).join("") + `</div>`;
  $("orderForm").classList.remove("hidden");
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;

  if (t.dataset.goto) return go(t.dataset.goto);

  if (t.dataset.cat) {
    activeCat = t.dataset.cat;
    renderProducts();
    return go("shop");
  }
  if (t.dataset.chip) {
    activeCat = t.dataset.chip;
    return renderProducts();
  }
  if (t.dataset.add) {
    const p = products.find(x => x.id === +t.dataset.add);
    const existing = cart.find(i => i.id === p.id);
    existing ? existing.qty++ : cart.push({ id: p.id, name: p.name, qty: 1 });
    saveCart();
    return toast(`${p.name} added`);
  }
  if (t.dataset.inc) return changeQty(+t.dataset.inc, 1);
  if (t.dataset.dec) return changeQty(+t.dataset.dec, -1);
  if (t.id === "cartBtn") go("cart");
});

$("search").addEventListener("input", renderProducts);

$("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const lines = cart.map(i => `• ${i.name} x${i.qty}`).join("\n");
  const msg =
`Hello Preflo Consult, I'd like to enquire about:
${lines}

Name: ${$("custName").value}
Location: ${$("custLocation").value}
Note: ${$("custNote").value || "-"}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

renderCategories();
renderFeatured();
renderProducts();
saveCart();