import {
  createAccount,
  loginUser,
  logoutUser,
  checkAuth,
} from "../model/authModel.js";

let currentUser = null;

export function setupAuthForms() {
  const signupForm = document.querySelector("#signup-form");
  const loginForm = document.querySelector("#login-form");

  if (signupForm) {
    signupForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = document.querySelector("#signup-email").value;
      const password = document.querySelector("#signup-password").value;

      try {
        await createAccount(email, password);
        alert("Your account was created successfully!");
        window.location.hash = "";
      } catch (error) {
        alert(error.message);
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = document.querySelector("#login-email").value;
      const password = document.querySelector("#login-password").value;

      try {
        await loginUser(email, password);
        alert("You are now logged in!");
        window.location.hash = "";
      } catch (error) {
        alert(error.message);
      }
    });
  }
}

export function setupAccountLink() {
  const accountLink = document.querySelector("#account-link");

  if (!accountLink) return;

  accountLink.textContent = currentUser ? "Logout" : "Account";
  accountLink.href = currentUser ? "#" : "#login";

  accountLink.onclick = async (event) => {
    if (currentUser) {
      event.preventDefault();

      try {
        await logoutUser();
        alert("You have been logged out!");
        window.location.hash = "";
      } catch (error) {
        alert(error.message);
      }
    }
  };
}

export function watchAuthState() {
  checkAuth((user) => {
    currentUser = user;
    setupAccountLink();
  });
}
