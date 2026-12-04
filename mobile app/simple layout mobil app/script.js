const products = [
  {
    id: 1,
    name: "Amber Oud Perfume Oil",
    category: "Perfume Oils",
    price: 12500,
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
    description: "A rich, long-lasting undiluted perfume oil with warm amber, oud and soft floral notes."
  },
  {
    id: 2,
    name: "Noir Eau de Parfum",
    category: "Designer Perfumes",
    price: 28500,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    description: "A bold designer-inspired fragrance with spicy pepper, vanilla and woody base notes."
  },
  {
    id: 3,
    name: "Fresh Bloom Body Spray",
    category: "Body Sprays",
    price: 6500,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
    description: "A light, refreshing everyday body spray with citrus, rose and clean musk."
  },
  {
    id: 4,
    name: "Gold Layered Necklace",
    category: "Jewellery",
    price: 18000,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    description: "Elegant layered gold-tone necklace suitable for daily wear and special occasions."
  },
  {
    id: 5,
    name: "Classic Steel Wristwatch",
    category: "Wristwatches",
    price: 42000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description: "A timeless stainless-steel wristwatch with a minimal dial and adjustable strap."
  },
  {
    id: 6,
    name: "Rose Musk Perfume Oil",
    category: "Perfume Oils",
    price: 9800,
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=800&q=80",
    description: "A soft feminine oil blending Turkish rose, white musk and vanilla."
  }
];

let cart = [];
let selectedProduct = null;

const naira = n => "₦" + n.toLocaleString("en-NG");

function showToast(message){
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function renderCategories(){
  const categories = ["All", ...new Set(products.map(p => p.category))];
  document.getElementById("categoryList").innerHTML = categories
    .map((c, i) => `<button class="category ${i === 0 ? "active" : ""}" onclick="filterCategory('${c}', this)">${c}</button>`)
    .join("");
}

function renderProducts(list = products){
  const grid = document.getElementById("productGrid");

  if(!list.length){
    grid.innerHTML = `<p style="color:#6b7280;font-size:13px">No products match your search.</p>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="product" onclick="openProduct(${p.id})">
      <img src="${p.image}" alt="${p.name}">
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-meta">${p.category}</div>
        <div class="price-row">
          <div class="price">${naira(p.price)}</div>
          <button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id})">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function filterCategory(category, button){
  document.querySelectorAll(".category").forEach(c => c.classList.remove("active"));
  button.classList.add("active");

  const filtered = category === "All"
    ? products
    : products.filter(p => p.category === category);

  renderProducts(filtered);
}

document.getElementById("searchInput").addEventListener("input", e => {
  const term = e.target.value.toLowerCase().trim();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(term) ||
    p.category.toLowerCase().includes(term) ||
    p.description.toLowerCase().includes(term)
  );
  renderProducts(filtered);
});

function openProduct(id){
  selectedProduct = products.find(p => p.id === id);
  document.getElementById("productSheet").innerHTML = `
    <img src="${selectedProduct.image}" alt="${selectedProduct.name}">
    <h3>${selectedProduct.name}</h3>
    <div class="product-meta">${selectedProduct.category}</div>
    <div class="desc">${selectedProduct.description}</div>
    <div class="price">${naira(selectedProduct.price)}</div>
    <button class="primary-btn" onclick="addToCart(${selectedProduct.id}); closeAll();">Add to Cart</button>
    <button class="ghost-btn" onclick="closeAll()">Back</button>
  `;
  document.getElementById("productModal").classList.add("open");
}

function addToCart(id){
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if(existing){
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showToast(`${product.name} added to cart`);
}

function updateCart(){
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = naira(total);
  document.getElementById("paymentAmount").textContent = naira(total);

  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div>
            <div class="product-name">${item.name}</div>
            <div class="product-meta">${naira(item.price)} each</div>
            <div class="qty-controls">
              <button onclick="changeQuantity(${item.id}, -1)">−</button>
              <span>${item.quantity}</span>
              <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      `).join("")
    : `<p class="desc">Your cart is empty.</p>`;
}

function changeQuantity(id, change){
  const item = cart.find(i => i.id === id);
  if(!item) return;

  item.quantity += change;

  if(item.quantity <= 0){
    cart = cart.filter(i => i.id !== id);
  }

  updateCart();
}

function removeFromCart(id){
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function openCart(){
  closeAll();
  document.getElementById("cartModal").classList.add("open");
}

function openAccount(){
  closeAll();
  document.getElementById("accountModal").classList.add("open");
}

function saveAccount(){
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();

  if(!name || !email){
    showToast("Please enter your name and email");
    return;
  }

  localStorage.setItem("prefloconsult_account", JSON.stringify({
    name,
    email,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value
  }));

  closeAll();
  showToast("Account details saved");
}

function startCheckout(){
  if(!cart.length){
    showToast("Your cart is empty");
    return;
  }
  closeAll();
  document.getElementById("paymentModal").classList.add("open");
}

function payNow(){
  showToast("Payment gateway integration ready");
  closeAll();
  cart = [];
  updateCart();
}

function closeAll(){
  document.querySelectorAll(".modal").forEach(m => m.classList.remove("open"));
}

document.getElementById("menuBtn").onclick = () => {
  closeAll();
  document.getElementById("menuModal").classList.add("open");
};

document.getElementById("cartBtn").onclick = openCart;

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", e => {
    if(e.target === modal) closeAll();
  });
});

renderCategories();
renderProducts();
updateCart();