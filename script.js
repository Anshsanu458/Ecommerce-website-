const API = "https://dummyjson.com/products?limit=194";

if (document.getElementById("product-list")) {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const products = data.products;
      const container = document.getElementById("product-list");

      products.forEach(product => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
          <img src="${product.thumbnail}">
          <h3>${product.title}</h3>
          <p>₹${product.price}</p>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        div.onclick = () => {
          localStorage.setItem("productId", product.id);
          window.location.href = "product.html";
        };

        container.appendChild(div);
      });
    });
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to Cart");
}