import { getProducts } from "../model/productModel.js";
import { addToCart, getCart } from "../model/cartModel.js";

export function displayProducts() {
  const products = getProducts();

  document.querySelector("#product-list").innerHTML = products
    .map(
      (product) => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>$${product.price.toFixed(2)}</p>
                <button class="buy-button" data-id="${product.id}">
                    Buy Now
                </button>
            </div>
        `,
    )
    .join("");

  document.querySelectorAll(".buy-button").forEach((button) => {
    button.addEventListener("click", () => {
      const product = products.find(
        (item) => item.id === Number(button.dataset.id),
      );

      addToCart(product);

      document.querySelector("#cart-count").textContent = getCart().length;

      alert(`${product.name} added to your cart!`);
    });
  });
}
