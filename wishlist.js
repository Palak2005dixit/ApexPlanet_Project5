
 // wishlist.js

document.addEventListener("DOMContentLoaded", () => {
  const wishlistContainer = document.getElementById("wishlistItems");
  const wishlistItems = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (wishlistItems.length === 0) {
    wishlistContainer.textContent = "Your wishlist is empty.";
    return;
  }

  wishlistItems.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("wishlist-item");

    div.innerHTML = `
      <h4>${item.name}</h4>
      <p>Price: ₹${item.price}</p>
      <img src="${item.image}" alt="${item.name}" style="width:150px; height:auto; margin-top:10px;">
      <button onclick="removeFromWishlist(${item.id})">Remove</button>
    `;

    wishlistContainer.appendChild(div);
  });
});

function removeFromWishlist(id) {
  let wishlistItems = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlistItems = wishlistItems.filter(item => item.id !== id);
  localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  location.reload();
}
