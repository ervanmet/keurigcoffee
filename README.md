# Keurig Coffee Maker Store

A responsive, Keurig-inspired coffee maker storefront built as a final project. I made this site to practice Firebase Authentication and to demonstrate a small e-commerce experience with product listings, account pages, and a shopping cart.

## Features

- Browse 10 coffee makers loaded from local JSON data.
- Add products to the shopping cart, view the cart count and subtotal, and empty the cart.
- Create an account, log in, and log out with Firebase Authentication.
- Navigate between the home, login, signup, and cart views using URL hash routes.
- Responsive product grid, promotional banner, navigation, hero section, and storefront footer.

Product data lives in `src/data/items.json`. Cart contents are kept in memory and are cleared when the page is refreshed. Authentication is managed by Firebase.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal. To create a production build, run:

```bash
npm run build
```

## Firebase setup

1. Create a Firebase project and register a web app.
2. Enable **Email/Password** under **Authentication → Sign-in method** in the Firebase console.
3. Replace the Firebase web app configuration in `src/firebase.js` with the configuration for your project.
4. Add your local and deployed site domains to **Authentication → Settings → Authorized domains** as needed.

The app uses Firebase Authentication only; product and cart data are not stored in Firebase.

## Deployment

**Web 4 URL:**
https://in-info-web4.luddy.indianapolis.iu.edu/~ervanmet/dist/
