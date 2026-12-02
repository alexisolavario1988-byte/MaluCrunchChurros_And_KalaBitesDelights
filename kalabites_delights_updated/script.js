const cart = [];
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutModal = document.getElementById("checkoutModal");

function money(value) {
  return "₱" + value.toLocaleString("en-PH");
}
function addToCart(card) {
  const name = card.dataset.name;
  const price = Number(card.dataset.price);
  const found = cart.find(item => item.name === name);
  if (found) found.quantity++;
  else cart.push({ name, price, quantity: 1 });
  renderCart();
  openCart();
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add a treat to get started!</p>';
    return;
  }
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-row">
      <div>
        <h4>${item.name}</h4>
        <small>${money(item.price)} each</small>
        <div class="quantity-controls">
          <button data-action="minus" data-index="${index}" aria-label="Decrease quantity">−</button>
          <strong>${item.quantity}</strong>
          <button data-action="plus" data-index="${index}" aria-label="Increase quantity">+</button>
          <button class="remove-item" data-action="remove" data-index="${index}">Remove</button>
        </div>
      </div>
      <strong>${money(item.price * item.quantity)}</strong>
    </div>`).join("");
}
function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
}
function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
}
document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => addToCart(button.closest(".product-card")));
});
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

cartItems.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const index = Number(button.dataset.index);
  const action = button.dataset.action;
  if (action === "plus") cart[index].quantity++;
  if (action === "minus") cart[index].quantity--;
  if (action === "remove" || cart[index].quantity <= 0) cart.splice(index, 1);
  renderCart();
});

document.getElementById("checkoutOpen").addEventListener("click", () => {
  if (!cart.length) {
    alert("Your cart is empty. Please add a product first.");
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("checkoutSummary").innerHTML =
    cart.map(item => `${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`).join("<br>") +
    `<hr><strong>Total: ${money(total)}</strong>`;
  closeCart();
  checkoutModal.classList.add("show");
});
document.getElementById("checkoutClose").addEventListener("click", () => checkoutModal.classList.remove("show"));

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!cart.length) return;
  const name = document.getElementById("buyerName").value.trim();
  document.getElementById("checkoutMessage").textContent =
    `Thank you, ${name}! Your demo order summary is complete. No order has been sent and no payment was collected.`;
  cart.length = 0;
  renderCart();
  event.currentTarget.reset();
});

document.getElementById("searchInput").addEventListener("input", event => {
  const query = event.target.value.toLowerCase().trim();
  document.querySelectorAll(".product-card").forEach(card => {
    const matches = card.dataset.name.toLowerCase().includes(query) ||
      card.textContent.toLowerCase().includes(query);
    card.style.display = matches ? "" : "none";
  });
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
