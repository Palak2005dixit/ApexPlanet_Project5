// product-detail.js

// simulate product data (normally you'd get from products.json)
const products = [
  {
    id: 1,
    name: "Co-ords Dress  ",
    price:999,
    category: "clothing",
    image: "images/dress.webp",
    description: "Trendy macthing set for a chic look."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 1499,
    category: "electronics",
    image: "images/watch.png",
    description: "Track fitness,stay connected and smart notifications ,on your wrist."
  },
  {
    id: 3,
    name: "Sports Shoes",
    price: 2199,
    category: "shoes",
    image: "images/shoe.jpg",
    description: "Comfortable running shoes with breathable material."
  },
    {
    id: 4,
    name: "Smart Phone",
    price: 19999,
    category: "electronics",
    image: "images/phone.webp",
    description: "Powerful smartphone with advanced features and long battery life."
  },
    {
    id:5,
    name: "Boat Earbuds",
    price: 1999,
    category: "electronics",
    image: "images/boat.jpg",
    description: "Noise-cancelling Boat EarBuds with 10hr battery."
  },
    {
    id:6,
    name: "Women Top",
    price:499,
    category: "clothing",
    image: "images/tops.webp",
    description: "Chic womens's top for everyday style."
  }
];

// get product id from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get("id"));

// find product
const product = products.find(p => p.id === productId);

// render product
if (product) {
  document.getElementById("productDetail").innerHTML = `
    <div class="product-detail-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-detail-info">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <h3>₹${product.price}</h3>
        <button>Add to Cart</button>
        
        <br/>
        <a href="products.html">← Back to Products</a>
      </div>
    </div>
  `;
} else {
  document.getElementById("productDetail").innerHTML = `
    <p>Product not found.</p>
    <a href="products.html">← Back to Products</a>
  `;
}