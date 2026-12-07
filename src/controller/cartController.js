import { getCart, emptyCart } from "../model/cartModel.js";

export function displayCart() {
  const cart = getCart();
  const cartItems = document.querySelector("#cart-items");
  const cartTotal = document.querySelector("#cart-total");
  const cartSubtotal = document.querySelector("#cart-subtotal");
  const cartCount = document.querySelector("#cart-count");

  if (cartCount) {
    cartCount.textContent = cart.length;
  }

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.textContent = "0.00";
    cartSubtotal.textContent = "0.00";
  } else {
    cartItems.innerHTML = cart
      .map(
        (product) => `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)}</p>
                </div>
            </div>
        `,
      )
      .join("");

    const total = cart.reduce((sum, product) => sum + product.price, 0);

    cartTotal.textContent = total.toFixed(2);
    cartSubtotal.textContent = total.toFixed(2);
  }

  document.querySelector("#empty-cart").addEventListener("click", () => {
    emptyCart();
    displayCart();
  });
}
