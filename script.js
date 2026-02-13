const products = [
  { id: 1, name: "Men's Denim Jacket", price: 2499, image: "https://picsum.photos/300/400?random=1" },
  { id: 2, name: "Women's Summer Dress", price: 1899, image: "https://picsum.photos/300/400?random=2" },
  { id: 3, name: "Classic White Shirt", price: 1299, image: "https://picsum.photos/300/400?random=3" },
  { id: 4, name: "Black Hoodie", price: 1599, image: "https://picsum.photos/300/400?random=4" },
  { id: 5, name: "Cotton T-Shirt", price: 799, image: "https://picsum.photos/300/400?random=5" },
  { id: 6, name: "Slim Fit Jeans", price: 1799, image: "https://picsum.photos/300/400?random=6" }
];

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts() {
  productList.innerHTML = products.map(product => `
    <div class="product">
      <img src="${product.image}" alt="${product.name}" />
      <h4>${product.name}</h4>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  saveCart();
  renderCart();
}

function changeQty(index, amount) {
  cart[index].qty += amount;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <span>${item.name} ×${item.qty}<br>₹${item.price * item.qty}</span>
        <div>
          <button onclick="changeQty(${index}, 1)">+</button>
          <button onclick="changeQty(${index}, -1)">-</button>
        </div>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  cartTotal.textContent = total;
  cartCount.textContent = count;
}

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert("🎉 Order placed successfully!");
  cart = [];
  saveCart();
  renderCart();
});

renderProducts();
renderCart();
