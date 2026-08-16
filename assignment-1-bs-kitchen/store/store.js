let cart = [];

function formatNaira(amount) {
  return "₦" + amount.toLocaleString();
}

function addToCart(name, price) {
  cart.push({ name: name, price: price });
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function renderCart() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");

  if (cart.length === 0) {
    cartItemsEl.textContent = "No items added yet.";
    cartTotalEl.textContent = "";
    return;
  }

  cartItemsEl.textContent = cart
    .map(function (item) {
      return item.name + " - " + formatNaira(item.price);
    })
    .join("\n");

  const total = cart.reduce(function (sum, item) {
    return sum + item.price;
  }, 0);

  cartTotalEl.textContent = "Total: " + formatNaira(total);
}
