let cart = [];

export function getCart() {
  return cart;
}

export function addToCart(product) {
  cart.push(product);
}

export function emptyCart() {
  cart = [];
}
