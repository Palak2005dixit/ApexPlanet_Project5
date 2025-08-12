// script.js

// featured products (hardcoded for now)
const featuredProducts = [
  {
    name: "Co-ords Dress",
    price: 999,
    image: "images/dress.webp",
  },
  {
    name: "Smart Watch",
    price: 1499,
    image: "images/watch.png"
  },
  {
    name: "Sports Shoes",
    price: 2199,
    image: "images/shoe.jpg"
  },
  {
    name: "Smart Phone",
    price: 19999,
    image: "images/phone.webp"
  },
  {
    name: "Boat Earbuds",
    price: 1999,
    image: "images/boat.jpg"
  },{
    name: "Women Top",
    price: 499,
    image: "images/tops.webp"
  }

];

const productGrid = document.querySelector(".product-grid");

featuredProducts.forEach((p) => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${p.image}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>₹${p.price}</p>
    <a href="products.html" class="btn">View Products</a>
  `;
  productGrid.appendChild(card);
});
// script.js

const products = [
  {
    id: 1,
    name: "Co-ords Dress",
    price: 999,
    category: "clothing",
    image: "images/dress.webp"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 1499,
    category: "electronics",
    image: "images/watch.png"
  },
  {
    id: 3,
    name: "Sports Shoes",
    price: 2199,
    category: "shoes",
    image: "images/shoe.jpg"
  },
  {
    id: 4,
    name: "Smart Phone",
    price: 19999,
    category: "electronics",
    image: "images/phone.webp"
  },
  {
    id: 5,
    name: "Boat Earbuds",
    price: 1999,
    category: "electronics",
    image: "images/boat.jpg"
  },
{
    id:6,
    name: "Women Tops",
    price: 499,
    category: "clothing",
    image: "images/tops.webp"
  }
];

const product  = document.getElementById("productGrid");

// render all products initially
function renderProducts(list) {
  productGrid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productGrid.appendChild(card);
  });
}
renderProducts(products);

// filter
const categoryFilter = document.getElementById("categoryFilter");
categoryFilter.addEventListener("change", () => {
  const value = categoryFilter.value;
  if (value === "all") {
    renderProducts(products);
  } else {
    const filtered = products.filter((p) => p.category === value);
    renderProducts(filtered);
  }
});

// sort
const priceSort = document.getElementById("priceSort");
priceSort.addEventListener("change", () => {
  const value = priceSort.value;
  let sorted = [...products];
  if (value === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (value === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }
  renderProducts(sorted);
});

// dummy cart function
  products.forEach((p) => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${p.image}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>₹${p.price}</p>
    <a href="product-detail.html?id=${p.id}" class="btn">View Details</a>
  `;
  productGrid.appendChild(card);
});