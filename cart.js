 // cart.js
const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cartItems");

if (cartItems.length === 0) {
  cartContainer.textContent = "Your cart is empty.";
} else {
  cartItems.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <h4>${item.name}</h4>
      <p>Price: ₹${item.price}</p>
      <img src="${item.image}" alt="${item.name}" width="150">
    `;
    cartContainer.appendChild(div);
  });
}

function checkout() {
  window.location.href = "checkout.html";
}