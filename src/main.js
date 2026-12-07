import "./style.css";
import { homeView } from "./view/homeview.js";
import { cartView } from "./view/cartView.js";
import { loginView } from "./view/loginView.js";
import { signupView } from "./view/signupview.js";

import { displayProducts } from "./controller/productController.js";
import { displayCart } from "./controller/cartController.js";
import {
  setupAuthForms,
  setupAccountLink,
  watchAuthState,
} from "./controller/authController.js";
import { getCart } from "./model/cartModel.js";

function showPage() {
  const app = document.querySelector("#app");
  const page = window.location.hash;

  if (page === "#cart") {
    app.innerHTML = cartView();
    displayCart();
  } else if (page === "#login") {
    app.innerHTML = loginView();
    setupAuthForms();
  } else if (page === "#signup") {
    app.innerHTML = signupView();
    setupAuthForms();
  } else {
    app.innerHTML = homeView();
    displayProducts();

    document.querySelector("#cart-count").textContent = getCart().length;
  }

  setupAccountLink();
}

window.addEventListener("hashchange", showPage);

watchAuthState();
showPage();
